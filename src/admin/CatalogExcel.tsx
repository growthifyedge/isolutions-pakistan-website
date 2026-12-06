import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Download, FileSpreadsheet, History, ShieldCheck, Undo2, Upload } from "lucide-react";
import { supabase, supabaseEnvironmentLabel } from "../lib/supabase";
import { loadExcelJs } from "../lib/catalogWorkbook";
import { editEnvironmentBlocker } from "../lib/variantEditor";
import { readIsOwner } from "../lib/variantEditorDb";
import { createSubmitLatch } from "../lib/bulkImageUpload";
import { installUnloadGuard } from "../lib/unloadGuard";
import {
  buildApplyPlan,
  buildCatalogueWorkbook,
  buildExportRows,
  CATALOG_EXCEL_VERSION,
  CHANGE_GROUPS,
  catalogueFileName,
  compareCatalogue,
  defaultSelection,
  planUndoStep,
  readCatalogueWorkbook,
  runApplyPlan,
  runUndo,
  toggleChange,
  undoableChanges,
  type Change,
  type Comparison,
  type LiveCatalog,
  type RunResult,
  type StepOutcome,
  type UndoStep,
  type RunProgress,
} from "../lib/catalogExcel";
import { catalogExcelDeps, loadBatchChanges, loadBatches, loadLiveCatalog, readLiveProduct, type AuditChangeView, type BatchRow } from "../lib/catalogExcelDb";

const BUILD_MODE: string = import.meta.env.MODE;
const SUPABASE_URL: string | undefined = import.meta.env.VITE_SUPABASE_URL;
const XLSX_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function download(name: string, data: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const message = (problem: unknown) => (problem instanceof Error ? problem.message : String(problem));
const OUTCOME_LABEL: Record<StepOutcome, string> = { applied: "Saved", failed: "Failed", skipped: "Not attempted", unknown: "No answer" };
const STATUS_LABEL: Record<string, string> = { completed: "Completed", partial: "Partly completed", failed: "Failed", running: "Not finished" };

type UndoPreview = { batch: BatchRow; changes: AuditChangeView[]; steps: UndoStep[] };
type Pending = { kind: "apply" } | { kind: "undo" };

/**
 * Products & Inventory → Catalogue Excel (Owner): Download Catalogue Excel → edit → Upload → automatic comparison →
 * preview → tick → Confirm → apply → results, with an audited history and Undo. Every write is one Owner-only,
 * all-or-nothing server call per product (see src/lib/catalogExcel.ts); rows missing from the file are never hidden.
 */
export function CatalogExcel() {
  const [owner, setOwner] = useState<boolean | null>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [catalog, setCatalog] = useState<LiveCatalog | null>(null);
  const [comparison, setComparison] = useState<Comparison | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [tab, setTab] = useState(CHANGE_GROUPS[0].key);
  const [pending, setPending] = useState<Pending | null>(null);
  const [progress, setProgress] = useState<RunProgress | null>(null);
  // One Apply / Undo at a time, even on a double click; the page asks before closing while a run is in progress.
  const runLatch = useRef(createSubmitLatch());
  const running = progress !== null;
  useEffect(() => (running ? installUnloadGuard(window) : undefined), [running]);
  const [run, setRun] = useState<RunResult | null>(null);
  const [batches, setBatches] = useState<BatchRow[]>([]);
  const [undo, setUndo] = useState<UndoPreview | null>(null);
  const environmentBlocker = editEnvironmentBlocker(SUPABASE_URL, BUILD_MODE);
  const writeBlocker = environmentBlocker ?? (owner === false ? "Only the Owner can use Catalogue Excel." : owner === null ? "Checking your access…" : null);

  const refreshHistory = useCallback(async () => {
    if (!supabase) return;
    try {
      setBatches(await loadBatches(supabase));
    } catch (problem) {
      setError(message(problem));
    }
  }, []);
  useEffect(() => {
    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }
    void readIsOwner(supabase).then((isOwner) => {
      setOwner(isOwner);
      if (isOwner) void refreshHistory();
    });
  }, [refreshHistory]);

  const downloadCatalogue = async () => {
    if (!supabase) return;
    setBusy("Reading the catalogue…");
    setError("");
    try {
      const live = await loadLiveCatalog(supabase);
      const ExcelJS = await loadExcelJs();
      const workbook = buildCatalogueWorkbook(ExcelJS, buildExportRows(live), { version: CATALOG_EXCEL_VERSION, environment: supabaseEnvironmentLabel, exportedAt: new Date().toISOString() });
      download(catalogueFileName(supabaseEnvironmentLabel, new Date()), await workbook.xlsx.writeBuffer(), XLSX_TYPE);
    } catch (problem) {
      setError(`Download failed: ${message(problem)}`);
    } finally {
      setBusy("");
    }
  };

  const upload = async (file: File | undefined) => {
    if (!supabase || !file) return;
    setBusy("Reading the file and comparing it with the website…");
    setError("");
    setRun(null);
    setComparison(null);
    setUndo(null);
    try {
      const ExcelJS = await loadExcelJs();
      const read = await readCatalogueWorkbook(ExcelJS, await file.arrayBuffer());
      const live = await loadLiveCatalog(supabase);
      const result = compareCatalogue(read, live, { environment: supabaseEnvironmentLabel });
      setFileName(file.name);
      setCatalog(live);
      setComparison(result);
      setSelected(defaultSelection(result));
      setTab(CHANGE_GROUPS.find((group) => result.changes.some((change) => group.kinds.includes(change.kind)))?.key ?? CHANGE_GROUPS[0].key);
    } catch (problem) {
      setError(`The file could not be compared: ${message(problem)}`);
    } finally {
      setBusy("");
    }
  };

  const plan = useMemo(() => (comparison && catalog ? buildApplyPlan(comparison, selected, catalog) : null), [comparison, catalog, selected]);
  const applyBlocker = writeBlocker ?? (!plan ? "Upload a file first." : plan.changeCount === 0 ? "Nothing is ticked." : null);

  const apply = async () => {
    if (!supabase || !plan || applyBlocker || !runLatch.current.tryAcquire()) return;
    setPending(null);
    setRun(null);
    setBusy("Applying the ticked changes…");
    setProgress({ kind: "apply", total: 0, processed: 0, succeeded: 0, failed: 0, remaining: 0, current: null, changesTotal: plan.changeCount, changesDone: 0 });
    try {
      const result = await runApplyPlan(plan, catalogExcelDeps(supabase), fileName, setProgress);
      setRun(result);
      setComparison(null);
      setSelected(new Set());
    } catch (problem) {
      setError(`The run could not start: ${message(problem)}. Nothing was saved.`);
    } finally {
      setBusy("");
      setProgress(null);
      runLatch.current.release();
      void refreshHistory();
    }
  };

  const prepareUndo = async (batch: BatchRow) => {
    if (!supabase) return;
    setBusy("Preparing the undo…");
    setError("");
    setRun(null);
    try {
      const changes = await loadBatchChanges(supabase, batch.id);
      const steps: UndoStep[] = [];
      for (const change of undoableChanges(changes)) steps.push(planUndoStep(change, change.productId ? await readLiveProduct(supabase, change.productId) : { product: null, mobilePhone: false }));
      setUndo({ batch, changes, steps });
    } catch (problem) {
      setError(`Undo could not be prepared: ${message(problem)}`);
    } finally {
      setBusy("");
    }
  };
  const runUndoNow = async () => {
    if (!supabase || !undo || writeBlocker || !runLatch.current.tryAcquire()) return;
    setPending(null);
    setRun(null);
    setBusy("Undoing…");
    setProgress({ kind: "undo", total: 0, processed: 0, succeeded: 0, failed: 0, remaining: 0, current: null, changesTotal: null, changesDone: null });
    try {
      setRun(await runUndo(undo.batch.id, undo.changes, catalogExcelDeps(supabase), setProgress));
      setUndo(null);
    } catch (problem) {
      setError(`Undo could not start: ${message(problem)}. Nothing was changed.`);
    } finally {
      setBusy("");
      setProgress(null);
      runLatch.current.release();
      void refreshHistory();
    }
  };

  const groupChanges = (key: string) => comparison?.changes.filter((change) => CHANGE_GROUPS.find((group) => group.key === key)?.kinds.includes(change.kind)) ?? [];
  const shown = groupChanges(tab);
  const setAll = (changes: readonly Change[], on: boolean) => {
    let next = new Set(selected);
    for (const change of changes) next = toggleChange(next, comparison ?? { changes: [] }, change.id, on);
    setSelected(next);
  };
  const undoSteps = undo?.steps.filter((step) => step.kind !== "skip").length ?? 0;

  return (
    <section className="catalog-excel" aria-label="Catalogue Excel">
      <div className="validation-callout">
        <ShieldCheck />
        <div>
          <strong>Catalogue Excel — bulk changes from a spreadsheet</strong>
          <p>
            Download the catalogue, change prices, stock, warranty, visibility or product status, add new colours, RAM/storage, products or brands,
            then upload it. You see every change before anything is saved, tick what to apply and confirm. Rows you delete are never hidden or
            unpublished; new products are always created as Drafts. Every run is recorded and can be undone.
          </p>
          {owner === false && <p className="live-variant-error">You are signed in as Admin: only the Owner can use Catalogue Excel.</p>}
          {environmentBlocker && <p className="live-variant-error">{environmentBlocker}</p>}
        </div>
      </div>

      <div className="catalog-excel-steps">
        <div className="catalog-excel-step">
          <span>1</span>
          <div>
            <strong>Download</strong>
            <p>The {supabaseEnvironmentLabel} catalogue: one row per variant with SKU, brand, model, RAM, storage, colour, price, stock, warranty and visibility.</p>
            <button type="button" className="admin-secondary" disabled={Boolean(busy) || Boolean(writeBlocker)} onClick={() => void downloadCatalogue()}>
              <Download /> Download Catalogue Excel
            </button>
          </div>
        </div>
        <div className="catalog-excel-step">
          <span>2</span>
          <div>
            <strong>Upload the edited file</strong>
            <p>It is compared with the website straight away. Nothing is saved yet.</p>
            <label className={`admin-secondary catalog-excel-upload${busy || writeBlocker ? " is-disabled" : ""}`}>
              <Upload /> Choose .xlsx file
              <input
                type="file"
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                disabled={Boolean(busy) || Boolean(writeBlocker)}
                onChange={(event) => {
                  void upload(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
      </div>

      {busy && !progress && (
        <p className="catalog-excel-busy" role="status">
          {busy}
        </p>
      )}
      {progress && <RunProgressPanel progress={progress} />}
      {error && <p className="live-variant-error" role="alert">{error}</p>}

      {comparison && (
        <section className="catalog-excel-preview" aria-label="Preview changes">
          <div className="admin-heading compact">
            <div>
              <span className="admin-kicker">PREVIEW · {fileName}</span>
              <h2>
                {comparison.changes.length} change{comparison.changes.length === 1 ? "" : "s"} found
              </h2>
              <p>
                {comparison.counts.rows} rows read · {comparison.counts.unchanged} unchanged (skipped) · {comparison.counts.errors} blocked by problems ·{" "}
                {comparison.counts.warnings} warning{comparison.counts.warnings === 1 ? "" : "s"}
              </p>
            </div>
          </div>
          {comparison.fileErrors.map((text) => (
            <p className="live-variant-error" key={text}>{text}</p>
          ))}
          {comparison.flags.length > 0 && (
            <details className="catalog-excel-flags" open={comparison.flags.some((flag) => flag.level === "error")}>
              <summary>
                <AlertTriangle /> {comparison.flags.filter((flag) => flag.level === "error").length} problem(s) and {comparison.flags.filter((flag) => flag.level === "warning").length} note(s) — rows with a problem are not applied
              </summary>
              <ul>
                {comparison.flags.map((flag, index) => (
                  <li key={index} className={flag.level === "error" ? "is-error" : "is-warning"}>
                    {flag.rowNumbers.length > 0 && <b>Row {flag.rowNumbers.slice(0, 6).join(", ")}{flag.rowNumbers.length > 6 ? "…" : ""}: </b>}
                    {flag.message}
                  </li>
                ))}
              </ul>
            </details>
          )}

          {comparison.changes.length > 0 && (
            <>
              <nav className="catalog-excel-tabs" aria-label="Change groups">
                {CHANGE_GROUPS.map((group) => {
                  const all = groupChanges(group.key);
                  if (!all.length) return null;
                  const ticked = all.filter((change) => selected.has(change.id)).length;
                  return (
                    <button type="button" key={group.key} className={tab === group.key ? "active" : ""} onClick={() => setTab(group.key)}>
                      {group.label} <small>{ticked}/{all.length}</small>
                    </button>
                  );
                })}
              </nav>
              <div className="catalog-excel-table-tools">
                <button type="button" className="admin-secondary" onClick={() => setAll(shown, true)}>Tick all</button>
                <button type="button" className="admin-secondary" onClick={() => setAll(shown, false)}>Untick all</button>
              </div>
              <div className="catalog-excel-table-wrap">
                <table className="catalog-excel-table">
                  <thead>
                    <tr>
                      <th aria-label="Apply" />
                      <th>Brand</th>
                      <th>Product</th>
                      <th>Variant</th>
                      <th>SKU</th>
                      <th>Now</th>
                      <th>New</th>
                      <th>Row</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((change) => (
                      <tr key={change.id} className={change.warning ? "has-warning" : undefined}>
                        <td>
                          <input
                            type="checkbox"
                            aria-label={`Apply ${change.productTitle} ${change.variant}`}
                            checked={selected.has(change.id)}
                            onChange={(event) => setSelected(toggleChange(selected, comparison, change.id, event.target.checked))}
                          />
                        </td>
                        <td>{change.brand}</td>
                        <td>{change.productTitle}</td>
                        <td>
                          {change.variant}
                          {change.warning && <small className="catalog-excel-warning">{change.warning}</small>}
                          {change.needsBrand && <small>Needs the new brand “{change.brand}”.</small>}
                        </td>
                        <td>{change.sku ?? "new"}</td>
                        <td>{change.from}</td>
                        <td className="catalog-excel-new">{change.to}</td>
                        <td>{change.rowNumbers.slice(0, 4).join(", ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {plan && plan.problems.length > 0 && (
            <ul className="catalog-excel-plan-problems">
              {plan.problems.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )}
          <div className="catalog-excel-actions">
            <button type="button" className="admin-secondary" disabled={Boolean(busy)} onClick={() => { setComparison(null); setSelected(new Set()); }}>
              Discard
            </button>
            <button type="button" className="admin-primary" disabled={Boolean(busy) || Boolean(applyBlocker)} title={applyBlocker ?? undefined} onClick={() => setPending({ kind: "apply" })}>
              <FileSpreadsheet /> Apply {plan?.changeCount ?? 0} ticked change{plan?.changeCount === 1 ? "" : "s"}
            </button>
          </div>
          {applyBlocker && plan && <p className="catalog-excel-hint">{applyBlocker}</p>}
        </section>
      )}

      {undo && (
        <section className="catalog-excel-preview" aria-label="Undo preview">
          <div className="admin-heading compact">
            <div>
              <span className="admin-kicker">UNDO · {new Date(undo.batch.created_at).toLocaleString()}</span>
              <h2>{undoSteps} change{undoSteps === 1 ? "" : "s"} can be undone</h2>
              <p>New variants and products are hidden (never deleted); new brands are deactivated. Anything changed again since that run is left alone.</p>
            </div>
          </div>
          <ul className="catalog-excel-results">
            {undo.steps.map((step) => (
              <li key={step.changeId} className={step.kind === "skip" ? "is-skipped" : "is-ok"}>
                <b>{step.label}</b> — {step.kind === "skip" ? `not undone: ${step.reason}` : step.kind === "publication" ? `back to ${step.to}` : step.kind === "deactivate_brand" ? "deactivate the brand" : `${step.plan.changeCount} change(s) back`}
              </li>
            ))}
          </ul>
          <div className="catalog-excel-actions">
            <button type="button" className="admin-secondary" onClick={() => setUndo(null)}>Close</button>
            <button type="button" className="admin-primary" disabled={Boolean(busy) || Boolean(writeBlocker) || undoSteps === 0} onClick={() => setPending({ kind: "undo" })}>
              <Undo2 /> Undo {undoSteps} change{undoSteps === 1 ? "" : "s"}
            </button>
          </div>
        </section>
      )}

      {run && (
        <section className="catalog-excel-preview" aria-label="Results">
          <div className="admin-heading compact">
            <div>
              <span className="admin-kicker">RESULTS</span>
              <h2>
                {run.status === "completed" ? <CheckCircle2 /> : <AlertTriangle />} {STATUS_LABEL[run.status] ?? run.status}
              </h2>
              <p>
                {run.results.filter((r) => r.outcome === "applied").length} saved · {run.results.filter((r) => r.outcome === "failed").length} failed ·{" "}
                {run.results.filter((r) => r.outcome === "skipped").length} not attempted · {run.results.filter((r) => r.outcome === "unknown").length} no answer
                {run.status !== "completed" && " — this run only partly succeeded; the lines marked Failed / Not attempted were NOT saved."}
              </p>
            </div>
          </div>
          <ul className="catalog-excel-results">
            {run.results.map((result, index) => (
              <li key={index} className={`is-${result.outcome}`}>
                <b>{OUTCOME_LABEL[result.outcome]}</b> · {result.title} · {result.what} — {result.message}
              </li>
            ))}
          </ul>
        </section>
      )}

      {owner && (
        <section className="catalog-excel-history" aria-label="History">
          <h2>
            <History /> History
          </h2>
          {batches.length === 0 ? (
            <p>No Catalogue Excel runs yet.</p>
          ) : (
            <table className="catalog-excel-table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>Type</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Saved / failed</th>
                  <th aria-label="Undo" />
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => (
                  <tr key={batch.id}>
                    <td>{new Date(batch.created_at).toLocaleString()}</td>
                    <td>{batch.kind === "undo" ? "Undo" : "Apply"}</td>
                    <td>{batch.file_name ?? "—"}</td>
                    <td>{STATUS_LABEL[batch.status] ?? batch.status}</td>
                    <td>
                      {String(batch.summary.applied ?? "—")} / {String(batch.summary.failed ?? "—")}
                    </td>
                    <td>
                      {batch.kind === "apply" && batch.status !== "running" && Number(batch.summary.applied ?? 0) > 0 && (
                        <button type="button" className="admin-secondary" disabled={Boolean(busy) || Boolean(writeBlocker)} onClick={() => void prepareUndo(batch)}>
                          <Undo2 /> Undo…
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {pending && (
        <div
          className="admin-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPending(null);
          }}
        >
          <section className="admin-confirm-dialog catalog-excel-confirm" role="dialog" aria-modal="true" aria-labelledby="catalog-excel-confirm-title" aria-describedby="catalog-excel-confirm-text">
            <div className="admin-confirm-icon">{pending.kind === "apply" ? <FileSpreadsheet /> : <Undo2 />}</div>
            <h2 id="catalog-excel-confirm-title">{pending.kind === "apply" ? `Apply ${plan?.changeCount ?? 0} change${plan?.changeCount === 1 ? "" : "s"}?` : `Undo ${undoSteps} change${undoSteps === 1 ? "" : "s"}?`}</h2>
            <p id="catalog-excel-confirm-text">
              {pending.kind === "apply"
                ? "Each product is saved on its own, all or nothing, with the server's checks. A product that was changed on the website since the comparison is not touched. New products are created as Drafts."
                : "Each change is reversed on its own; anything changed again since that run is left alone. Nothing is deleted."}
            </p>
            <strong>{supabaseEnvironmentLabel} website</strong>
            <div>
              <button type="button" className="admin-secondary" onClick={() => setPending(null)}>Cancel</button>
              <button type="button" className="admin-primary" onClick={() => void (pending.kind === "apply" ? apply() : runUndoNow())}>Confirm</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

/** Live Apply / Undo progress, updated after every server answer (never a timer). */
function RunProgressPanel({ progress }: { progress: RunProgress }) {
  const percent = progress.total > 0 ? Math.round((progress.processed / progress.total) * 100) : 0;
  const what = progress.kind === "apply" ? "Applying" : "Undoing";
  return (
    <section className="stock-progress catalog-excel-progress" role="status" aria-live="polite" aria-label={`${what} progress`}>
      <strong>Processing changes. Please keep this page open.</strong>
      <div className="stock-progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={`${what}: ${percent}%`}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="catalog-excel-progress-counts">
        <span>
          <b>{percent}%</b> · {progress.total > 0 ? `${progress.processed} / ${progress.total}` : "Starting…"} product-level operations
        </span>
        {progress.changesTotal !== null && (
          <span>
            {progress.changesDone ?? 0} / {progress.changesTotal} catalogue changes
          </span>
        )}
        <span className="is-ok">Successful {progress.succeeded}</span>
        <span className={progress.failed ? "is-bad" : undefined}>Failed {progress.failed}</span>
        <span>Remaining {progress.remaining}</span>
      </div>
      <span className="catalog-excel-progress-current">
        {progress.current ? <>Now processing: <b>{progress.current}</b></> : progress.processed === 0 ? "Starting the run…" : "Waiting for the next step…"}
      </span>
      <small>
        {progress.kind === "apply"
          ? "One operation is one all-or-nothing server call for a brand or product; it can carry several catalogue changes (price, stock, warranty, visibility, new variants)."
          : "Each operation reverses one recorded operation of that run."}
      </small>
    </section>
  );
}
