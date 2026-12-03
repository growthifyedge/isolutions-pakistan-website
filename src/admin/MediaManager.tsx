import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  ImagePlus,
  RefreshCw,
  Star,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import {
  ProductMedia,
  containsBinaryMediaData,
  validateSourceImage,
} from "../lib/cloudinary";
import {
  requestProductUploadSignature,
  uploadToCloudinary,
} from "../lib/productMediaUpload";
import {
  BatchItem,
  altTextFromFileName,
  batchSummary,
  planMediaBatch,
  runMediaBatch,
  sha256Hex,
} from "../lib/productMediaBatch";

const cloudinaryConfigured = Boolean(
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
);

export function MediaManager({ productId }: { productId: string | null }) {
  const [media, setMedia] = useState<ProductMedia[]>([]);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [pendingReplacementId, setReplacementId] = useState<string | null>(null);
  const [variants, setVariants] = useState<{ id: string; sku: string; color_finish: string | null }[]>([]);
  const [colorAssignments, setColorAssignments] = useState<Record<string, string[]>>({});
  const input = useRef<HTMLInputElement>(null);
  const multiInput = useRef<HTMLInputElement>(null);
  const [batch, setBatch] = useState<BatchItem[]>([]);
  /** Hide/Show waiting for Cancel/Confirm. */
  const [visibilityTarget, setVisibilityTarget] = useState<{ id: string; hide: boolean } | null>(null);
  const visibilityRunning = useRef(false);
  // Content hashes uploaded to this product in this session (batch duplicate guard).
  const uploadedHashes = useRef<Set<string>>(new Set());
  useEffect(() => {
    uploadedHashes.current = new Set();
    setBatch([]);
  }, [productId]);

  const loadMedia = useCallback(async () => {
    if (!supabase || !productId) return;
    const { data, error } = await supabase
      .from("product_media")
      .select("*")
      .eq("product_id", productId)
      .order("sort_order");
    if (error) setMessage(error.message);
    else setMedia((data ?? []) as ProductMedia[]);
    const { data: variantData } = await supabase
      .from("product_variants")
      .select("id,sku,color_finish")
      .eq("product_id", productId)
      .order("sort_order");
    setVariants(variantData ?? []);
    const mediaIds = (data ?? []).map((item) => item.id);
    if (mediaIds.length === 0) {
      setColorAssignments({});
      return;
    }
    const { data: assignmentData, error: assignmentError } = await supabase
      .from("product_media_variant_assignments")
      .select("media_id,variant_id")
      .in("media_id", mediaIds);
    if (assignmentError) setMessage(assignmentError.message);
    else {
      setColorAssignments((assignmentData ?? []).reduce<Record<string, string[]>>((current, assignment) => {
        current[assignment.media_id] = [...(current[assignment.media_id] ?? []), assignment.variant_id];
        return current;
      }, {}));
    }
  }, [productId]);
  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  /** `addOnly` (multiple-upload button) ignores a pending Replace click. */
  async function upload(file: File, addOnly = false) {
    const replacementId = addOnly ? null : pendingReplacementId;
    const validation = await validateSourceImage(file);
    if (validation) {
      setMessage(validation);
      return;
    }
    if (!supabase || !productId || !cloudinaryConfigured) {
      setMessage(
        "Cloudinary connection and a saved development product are required before upload.",
      );
      return;
    }
    setBusy(true);
    setProgress(0);
    setMessage("Requesting secure upload authorization…");
    try {
      const data = await requestProductUploadSignature(supabase, productId);
      const result = await uploadToCloudinary(data, file, {
        onProgress: setProgress,
      });
      const metadata = {
        product_id: productId,
        variant_id: null,
        cloudinary_public_id: result.public_id,
        cloudinary_asset_id: result.asset_id,
        cloudinary_version: result.version,
        secure_url: result.secure_url,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
        format: result.format,
        alt_text: altTextFromFileName(file.name),
        sort_order: media.length,
        is_primary: media.length === 0,
        // Replacing a hidden image keeps the new image hidden (never shown on the storefront by a Replace).
        ...(replacementId && media.find((item) => item.id === replacementId)?.is_hidden ? { is_hidden: true } : {}),
      };
      if (containsBinaryMediaData(metadata))
        throw new Error("Binary image data cannot be stored as metadata.");
      const { data: inserted, error: insertError } = await supabase
        .from("product_media")
        .insert(metadata)
        .select()
        .single();
      if (insertError) throw insertError;
      if (replacementId) {
        const replaced = media.find((item) => item.id === replacementId);
        if (replaced?.is_primary)
          await supabase.rpc("set_product_media_primary", {
            p_media_id: inserted.id,
          });
        const { error: deleteError } = await supabase.functions.invoke(
          "cloudinary-delete-media",
          { body: { mediaId: replacementId } },
        );
        if (deleteError)
          throw new Error(
            "Replacement uploaded, but the previous asset still requires deletion.",
          );
      }
      setReplacementId(null);
      setMessage("Optimized master uploaded and metadata saved.");
      await loadMedia();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setBusy(false);
      setProgress(0);
      if (input.current) input.current.value = "";
    }
  }

  async function update(id: string, values: Partial<ProductMedia>) {
    if (!supabase) return;
    const { error } = await supabase
      .from("product_media")
      .update(values)
      .eq("id", id);
    setMessage(error ? error.message : "Media metadata updated.");
    if (!error) await loadMedia();
  }
  async function makePrimary(id: string) {
    if (!supabase) return;
    const { error } = await supabase.rpc("set_product_media_primary", {
      p_media_id: id,
    });
    setMessage(error ? error.message : "Primary image updated.");
    if (!error) await loadMedia();
  }
  async function assignColor(mediaId: string, color: string) {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.rpc("set_product_media_color_assignment", {
      p_media_id: mediaId,
      p_color: color || null,
    });
    setBusy(false);
    setMessage(error ? error.message : color ? `Image associated with ${color}.` : "Color association removed.");
    if (!error) await loadMedia();
  }
  async function reorder(index: number, direction: -1 | 1) {
    if (!supabase || !productId) return;
    const next = [...media];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    const { error } = await supabase.rpc("reorder_product_media", {
      p_product_id: productId,
      p_media_ids: next.map((item) => item.id),
    });
    setMessage(error ? error.message : "Image order updated.");
    if (!error) await loadMedia();
  }
  async function remove(id: string) {
    if (!supabase) return;
    // Checked BEFORE the irreversible Cloudinary delete: the last visible image of a published product must stay.
    const { data: blocker, error: checkError } = await supabase.rpc("product_media_delete_blocker", { p_media_id: id });
    if (checkError) {
      setMessage(`Could not check this delete: ${checkError.message}. Nothing was deleted.`);
      return;
    }
    if (blocker === "last_visible_media_of_published_product") {
      setMessage("This is the last visible image of a published product. Upload or show another image first. Nothing was deleted.");
      return;
    }
    if (!confirm("Delete this optimized master and its metadata?")) return;
    setBusy(true);
    const { error } = await supabase.functions.invoke(
      "cloudinary-delete-media",
      { body: { mediaId: id } },
    );
    setBusy(false);
    setMessage(error ? error.message : "Image deleted safely.");
    if (!error) await loadMedia();
  }
  /** Hide/Show only changes is_hidden: the image stays in Admin and Cloudinary, colour associations are kept. */
  async function applyVisibility() {
    if (!supabase || !visibilityTarget || visibilityRunning.current) return;
    const { id, hide } = visibilityTarget;
    if (hide && media.find((item) => item.id === id)?.is_primary) {
      setMessage("Set another visible image as primary before hiding this one.");
      setVisibilityTarget(null);
      return;
    }
    visibilityRunning.current = true;
    setBusy(true);
    try {
      const { error } = await supabase.from("product_media").update({ is_hidden: hide }).eq("id", id);
      setMessage(
        error
          ? error.message.includes("product_media_primary_visible")
            ? "Set another visible image as primary before hiding this one."
            : error.message
          : hide
            ? "Image hidden from the storefront. It stays here and in Cloudinary."
            : "Image visible on the storefront again.",
      );
      if (!error) await loadMedia();
    } finally {
      visibilityRunning.current = false;
      setBusy(false);
      setVisibilityTarget(null);
    }
  }
  function choose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void upload(file);
  }

  /**
   * "Upload images" never replaces: a pending Replace click is cleared first.
   * One file keeps the existing single-upload path; several files run as a batch.
   */
  async function chooseMultiple(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    if (multiInput.current) multiInput.current.value = "";
    setReplacementId(null);
    if (files.length === 0) return;
    if (files.length === 1) {
      void upload(files[0], true);
      return;
    }
    const hashed = await Promise.all(
      files.map(async (file) => ({ file, hash: await sha256Hex(file) })),
    );
    const planned = planMediaBatch(
      hashed,
      media.map((item) => item.alt_text),
      uploadedHashes.current,
    );
    setBatch(planned);
    await startBatch(planned);
  }

  function patchBatch(key: string, patch: Partial<BatchItem>) {
    setBatch((current) =>
      current.map((item) => (item.key === key ? { ...item, ...patch } : item)),
    );
  }

  /** Uploads queued/failed items one at a time; successes are kept on failure. */
  async function startBatch(items: BatchItem[]) {
    if (!supabase || !productId || !cloudinaryConfigured) {
      setMessage(
        "Cloudinary connection and a saved development product are required before upload.",
      );
      return;
    }
    const client = supabase;
    const targetProduct = productId;
    let count = media.length;
    setBusy(true);
    setMessage("");
    const result = await runMediaBatch(
      items,
      async (item, onProgress) => {
        const validation = await validateSourceImage(item.file);
        if (validation) return validation;
        const data = await requestProductUploadSignature(client, targetProduct);
        const uploaded = await uploadToCloudinary(data, item.file, { onProgress });
        const metadata = {
          product_id: targetProduct,
          variant_id: null,
          cloudinary_public_id: uploaded.public_id,
          cloudinary_asset_id: uploaded.asset_id,
          cloudinary_version: uploaded.version,
          secure_url: uploaded.secure_url,
          width: uploaded.width,
          height: uploaded.height,
          bytes: uploaded.bytes,
          format: uploaded.format,
          alt_text: altTextFromFileName(item.file.name),
          sort_order: count,
          is_primary: count === 0,
        };
        if (containsBinaryMediaData(metadata))
          return "Binary image data cannot be stored as metadata.";
        const { error: insertError } = await client
          .from("product_media")
          .insert(metadata);
        if (insertError)
          return `Uploaded to Cloudinary, but metadata was not saved: ${insertError.message}`;
        count += 1;
        uploadedHashes.current.add(item.hash);
        return null;
      },
      patchBatch,
    );
    setBusy(false);
    setMessage(
      result.failed
        ? `${result.done} image(s) uploaded, ${result.failed} failed. Successful uploads were kept; retry the failed images.`
        : `${result.done} image(s) uploaded and metadata saved.`,
    );
    await loadMedia();
  }

  const ready = cloudinaryConfigured && Boolean(productId);
  const colors = [...new Set(variants.map((variant) => variant.color_finish).filter(Boolean))] as string[];
  const colorForMedia = (mediaId: string) => {
    const assignedIds = colorAssignments[mediaId] ?? [];
    const assignedColors = [...new Set(variants
      .filter((variant) => assignedIds.includes(variant.id))
      .map((variant) => variant.color_finish)
      .filter(Boolean))] as string[];
    return assignedColors.length === 1 ? assignedColors[0] : "";
  };
  return (
    <div className="media-manager">
      <div className="editor-section-title media-title">
        <div>
          <span className="admin-kicker">CLOUDINARY PRODUCT MEDIA</span>
          <h2>Media</h2>
          <p>
            One optimized high-quality master with responsive delivery generated
            on demand.
          </p>
        </div>
        <button
          className="admin-primary"
          disabled={!ready || busy}
          onClick={() => multiInput.current?.click()}
        >
          <UploadCloud /> Upload images
        </button>
        <input
          ref={input}
          hidden
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={choose}
        />
        <input
          ref={multiInput}
          hidden
          multiple
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(event) => void chooseMultiple(event)}
          data-testid="media-multi-input"
        />
      </div>
      {!ready && (
        <div className="media-preconnection">
          <ImagePlus />
          <div>
            <strong>Safe pre-connection state</strong>
            <p>
              {!cloudinaryConfigured
                ? "Cloudinary browser-safe configuration is not present. Upload remains disabled until Edge Function secrets and the public cloud name are configured."
                : "Save this development product to Supabase before assigning media."}
            </p>
            <small>
              JPEG, PNG, WebP or AVIF · maximum source size 25 MB · optimized
              master limited to 3000 × 3000 without upscaling
            </small>
          </div>
        </div>
      )}
      {batch.length > 0 && (
        <BatchList
          items={batch}
          busy={busy}
          onRetry={() => void startBatch(batch)}
          onClear={() => setBatch([])}
        />
      )}
      {busy && batch.length === 0 && (
        <div className="media-progress">
          <span style={{ width: `${Math.max(progress, 8)}%` }} />
          <p>{progress ? `Uploading ${progress}%` : message}</p>
        </div>
      )}
      {message && !busy && (
        <p className="media-message" role="status">
          {message}
        </p>
      )}
      {media.length === 0 ? (
        <div className="media-empty">
          <div className="media-placeholder">
            <ImagePlus />
          </div>
          <h3>No product images yet</h3>
          <p>The publication guard requires one complete primary image.</p>
        </div>
      ) : (
        <div className="media-grid">
          {media.map((item, index) => (
            <article key={item.id} className={[item.is_primary ? "primary" : "", item.is_hidden ? "media-hidden" : ""].filter(Boolean).join(" ")}>
              <img src={item.secure_url} alt={item.alt_text} />
              <div className="media-card-body">
                <div className="media-badges">
                  {item.is_primary && (
                    <span>
                      <Star /> Primary
                    </span>
                  )}
                  {item.is_hidden && (
                    <span className="media-hidden-badge">
                      <EyeOff /> Hidden
                    </span>
                  )}
                  <small>
                    {item.width} × {item.height} · {item.format.toUpperCase()}
                  </small>
                </div>
                <label>
                  Alt text
                  <input
                    value={item.alt_text}
                    onChange={(event) =>
                      setMedia((current) =>
                        current.map((entry) =>
                          entry.id === item.id
                            ? { ...entry, alt_text: event.target.value }
                            : entry,
                        ),
                      )
                    }
                    onBlur={() =>
                      void update(item.id, { alt_text: item.alt_text })
                    }
                  />
                </label>
                <label>
                  Color association
                  <select
                    value={colorForMedia(item.id)}
                    onChange={(event) =>
                      void assignColor(item.id, event.target.value)
                    }
                  >
                    <option value="">No color association</option>
                    {colors.map((color) => (
                      <option value={color} key={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                  <small>
                    {(colorAssignments[item.id] ?? []).length} associated variant{(colorAssignments[item.id] ?? []).length === 1 ? "" : "s"}
                  </small>
                </label>
                <div className="media-actions">
                  <button
                    disabled={index === 0}
                    onClick={() => void reorder(index, -1)}
                    aria-label="Move image earlier"
                  >
                    <ChevronUp />
                  </button>
                  <button
                    disabled={index === media.length - 1}
                    onClick={() => void reorder(index, 1)}
                    aria-label="Move image later"
                  >
                    <ChevronDown />
                  </button>
                  {!item.is_primary && (
                    <button
                      disabled={Boolean(item.is_hidden)}
                      title={item.is_hidden ? "Show this image before making it primary" : undefined}
                      onClick={() => void makePrimary(item.id)}
                    >
                      <Star /> Make primary
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setReplacementId(item.id);
                      input.current?.click();
                    }}
                  >
                    <RefreshCw /> Replace
                  </button>
                  <button
                    disabled={busy || (item.is_primary && !item.is_hidden)}
                    title={item.is_primary && !item.is_hidden ? "Set another visible image as primary before hiding this one" : undefined}
                    onClick={() => setVisibilityTarget({ id: item.id, hide: !item.is_hidden })}
                  >
                    {item.is_hidden ? <><Eye /> Show</> : <><EyeOff /> Hide</>}
                  </button>
                  <button
                    className="danger"
                    onClick={() => void remove(item.id)}
                  >
                    <Trash2 /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {visibilityTarget && (
        <div className="bulk-images-dialog-backdrop">
          <div className="bulk-images-dialog" role="dialog" aria-modal="true" aria-labelledby="media-visibility-confirm-title">
            <h3 id="media-visibility-confirm-title">{visibilityTarget.hide ? "Hide this image?" : "Show this image?"}</h3>
            <p>
              {visibilityTarget.hide
                ? "The image is removed from the storefront gallery, thumbnails and colour images. It stays here, in Cloudinary and keeps its colour association. Nothing is deleted."
                : "The image appears on the storefront again with its saved colour association."}
            </p>
            <div className="bulk-images-dialog-actions">
              <button type="button" className="admin-secondary" disabled={busy} onClick={() => setVisibilityTarget(null)}>Cancel</button>
              <button type="button" className="admin-primary" disabled={busy} onClick={() => void applyVisibility()}>
                {busy ? "Saving…" : visibilityTarget.hide ? "Confirm & Hide" : "Confirm & Show"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BatchList({
  items,
  busy,
  onRetry,
  onClear,
}: {
  items: BatchItem[];
  busy: boolean;
  onRetry: () => void;
  onClear: () => void;
}) {
  const summary = batchSummary(items);
  return (
    <div className="media-batch" aria-live="polite">
      <div className="media-batch-head">
        <strong>
          {summary.done}/{summary.total - summary.skipped} uploaded
          {summary.failed ? ` · ${summary.failed} failed` : ""}
          {summary.skipped ? ` · ${summary.skipped} skipped` : ""}
        </strong>
        <div>
          {summary.failed > 0 && (
            <button disabled={busy} onClick={onRetry}>
              <RefreshCw /> Retry failed ({summary.failed})
            </button>
          )}
          <button disabled={busy} onClick={onClear}>
            Clear list
          </button>
        </div>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.key} className={`batch-${item.status}`}>
            <span className="batch-name" title={item.name}>
              {item.name}
            </span>
            <span className="batch-bar">
              <span
                style={{
                  width: `${item.status === "done" ? 100 : item.progress}%`,
                }}
              />
            </span>
            <span className="batch-msg">
              {item.status === "uploading" && item.progress
                ? `Uploading ${item.progress}%`
                : item.message}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
