# iSolutions Pakistan Website — Project Brief for ChatGPT (Analyzer)

**Latest: 2026-12-10 T1 IMPLEMENTATION CHECKPOINT (Pakistan time) — LATEST AUTHORITATIVE CHECKPOINT. GTM + GA4 Phase T1 application integration (page views only, contract `t1.v2`) implemented locally and committed as `28f4668` (3 files) and pushed with the docs commit (not deployed); GTM workspace 2 verified by the Owner via screenshots (Version 1 still live; 12 additions / 0 modifications / 0 deletions; tags, consent, trigger and 9 user variables match); catalogue confirmation gate added (only confirmed public, published products and resolved collections — empty allowed — are tracked; nonexistent / unpublished / failed lookups send nothing); tests 24/24, GTM validator cross-check 168/0, intercepted browser QA PASS; Privacy Policy T1 wording switches with the flag (must be live before activation); checkout / order-success stay excluded; `GOOGLE_TAGS_ACTIVE=false`; PROD `6f01ecfd` / DEV `0c6383b0` unchanged; migrations 86/86; GTM import JSON unchanged and unpublished. Next: Owner decision 8 (push / deploy / activation / GTM publish).**

**Previous: 2026-12-10 CHECKPOINT (Pakistan time) — LATEST AUTHORITATIVE CHECKPOINT. GTM + GA4 Phase T1 (page views only): plan delivered; GA4 dashboard configuration complete (browser-history page views OFF, Enhanced Measurement page views only, retention 14 months, Google Signals OFF, user-provided data OFF, ads personalisation 0/307 regions, granular location/device OFF, device-based identity, 0 Google Ads links, email + 15 URL-key redaction — OWNER-REPORTED); GTM T1 container `GTM_Phase_T1_Import.json` (contract `t1.v2`, 139/139 privacy checks passed) imported into workspace 2 by the Owner, NOT published (live = Version 1 Empty Container); app-side contract `t1.v2` defined, NOT implemented; `GOOGLE_TAGS_ACTIVE` = false; tracking INACTIVE** — no code, deploy, migration, GTM publish or Git change; baseline unchanged: PROD Worker `6f01ecfd` (rollback `378117b8`), DEV Worker `0c6383b0` (rollback `95856208`), code `45782f2`, HEAD `15a0cef`, DEV = PROD = 86, baseline `E:iso-export-consentmode-1207-src`. 40 protected uncommitted entries (+ these 4 handover docs + untracked `GTM_Phase_T1_Import.json` = 45). **Next task: implement app-side contract `t1.v2` (loader, auth gate, route allowlist, Privacy Policy text, tests) — plan + Owner approval first; no GTM publish or deploy.** See the ★★★★★★★★★★★★★★★★★★ section below.

**Previous: 2026-12-09 CHECKPOINT (Pakistan time) — Cloudflare Web Analytics CLOSED (Owner disabled RUM; PROD `/` + `/shop` and DEV `/` PASS, 0 beacon refs); Google Search Console set up (Domain property, DNS TXT verified — preserve the TXT record); GTM `GTM-59XZD4R2` account verified; GA4 property `564129071` / `G-C3Z346B0ND` dashboard configured; tracking still INACTIVE** — no code, deploy, migration or Git change; baseline unchanged: PROD Worker `6f01ecfd` (rollback `378117b8`), DEV Worker `0c6383b0` (rollback `95856208`), code `45782f2`, HEAD `15a0cef`, DEV = PROD = 86, baseline `E:\iso-export-consentmode-1207-src`. 40 protected uncommitted entries (+ these 4 handover docs, uncommitted). **Next task: GTM + GA4 integration, Phase T1 page views only — plan first, Owner approval before any code/tag/deploy.** See the ★★★★★★★★★★★★★★★★★ section below.

**Previous: 2026-12-07 CONSOLIDATED CHECKPOINT — Google Consent Mode v2 (Basic) foundation LIVE on DEV + PROD; GTM/GA4 INACTIVE** — PROD Worker `6f01ecfd` (rollback `378117b8`); DEV Worker `0c6383b0` (rollback `95856208`); no migration (DEV = PROD = 86); code commit `45782f2` = PROD (pushed); release baseline `E:\iso-export-consentmode-1207-src`. 40 protected uncommitted entries. **Next task: Google Search Console.** See the ★★★★★★★★★★★★★★★★ section below — it is the complete current status and supersedes the earlier sections wherever they differ.

**Previous: 2026-12-06 RELEASE 2 — Catalog Product Status filter + Catalogue Excel live progress LIVE on DEV + PROD; PROD Android catalogue batch COMPLETE (319/319 reconciled)** — PROD Worker `378117b8` (rollback `c5843b18`); DEV Worker `95856208` (rollback `47313207`); no migration (DEV = PROD = 86); code commit `c8a499e` = PROD (pushed); release baseline `E:\iso-export-statusprogress-1206-src`. 40 protected uncommitted entries. See the ★★★★★★★★★★★★★★★ section below — it supersedes the earlier sections wherever they differ.

**Previous: 2026-12-06 RELEASE — Catalogue Excel (Bulk Catalogue Management via Excel) LIVE on DEV + PROD** — PROD Worker `c5843b18` (rollback `5ee06aca`); DEV Worker `47313207` (rollback `aee89bdc`); migration `202612060001_catalog_excel_audit` applied DEV + PROD (**86 each**); code commit `57d6c5a` = PROD (pushed); release baseline `E:\iso-export-catalogexcel-1206-src`; Edge `cloudinary-delete-media` unchanged (DEV v8 / PROD v5). 40 protected uncommitted entries. See the ★★★★★★★★★★★★★★ section below — it supersedes the 2026-12-04 section wherever they differ.

**Previous: 2026-12-04 CONSOLIDATED STATUS — Privacy Policy update LIVE on DEV + PROD** — PROD Worker `5ee06aca` (rollback `0e32e3a4`); DEV Worker `aee89bdc` (rollback `4cda9b3b`); code commit `c27099a` = PROD (pushed); release baseline `E:\iso-export-privacy-1204-src`; migrations DEV = PROD = 85; Edge `cloudinary-delete-media` DEV v8 / PROD v5. 40 protected uncommitted entries. Owner QA CLOSED by Owner: Cookie Consent, Promotional Popup, Product Image Hide/Show. **Next task: Google Consent Mode v2** (needs Owner approval). See the ★★★★★★★★★★★★★ section below — it is the complete current status for a fresh session.

**Previous: 2026-12-03 CHECKPOINT — Cookie Settings dialog layout fix LIVE on DEV + PROD** — PROD Worker `0e32e3a4` (rollback `3c42ba71`); DEV Worker `4cda9b3b` (rollback `0d50d46e`); code commit `38f29a0` = PROD (pushed); release baseline `E:\iso-export-cookiefix-1203-src`; no migration (DEV = PROD = 85); Edge `cloudinary-delete-media` unchanged (DEV v8 / PROD v5). 40 protected uncommitted entries. Next task: 3) Digital Marketing. See the ★★★★★★★★★★★★ section below.

**Previous: 2026-12-03 CHECKPOINT — Task 02 Product Image Hide/Show LIVE on DEV + PROD** — PROD Worker `3c42ba71` (rollback `968e1073`); DEV Worker `0d50d46e` (rollback `465363bc`); Edge `cloudinary-delete-media` PROD v5 (was v4), DEV v8 (was v7); migration `202612030001` applied DEV + PROD (**85 each**); code commit `5c41875` = PROD (pushed); release baseline `E:\iso-export-imagehide-1203-src`. 40 protected uncommitted entries. Next task: 3) Digital Marketing (Privacy Policy → Consent Mode v2 → GTM/GA4). See the ★★★★★★★★★★★ section below.

**Previous: 2026-12-03 CHECKPOINT — Task 01 Promotional Popup Cancel/Confirm dialog LIVE on DEV + PROD** — PROD Worker `968e1073` (rollback `b3e6b78d`); DEV Worker `465363bc` (rollback `c627edd9`); code commit `8b40c00` = PROD (pushed); release baseline `E:\iso-export-popupconfirm-1203-src`; no migration (DEV = PROD = 84 applied). 40 protected uncommitted entries. Next tasks (in order): 2) Product Images Hide/Show, 3) Digital Marketing (Privacy Policy → Consent Mode v2 → GTM/GA4). See the ★★★★★★★★★★ section below; the ★★★★★★★★★ 2026-12-03 consolidated section stays authoritative for everything it does not supersede.

**Previous: 2026-12-03 CONSOLIDATED STATUS — Cookie Consent Banner LIVE on DEV + PROD** — PROD Worker `b3e6b78d` (rollback `c9bce5db`); DEV Worker `c627edd9` (rollback `4e9d937d`); code commit `14542a3` = PROD (pushed); release baseline `E:\iso-export-cookieconsent-1203-src`; no migration (DEV = PROD = 84 applied). 40 protected uncommitted entries. Next tasks (in order): 1) Promotional Popup Cancel/Confirm dialog, 2) Product Images Hide/Show, 3) Digital Marketing (Privacy Policy → Consent Mode v2 → GTM/GA4). See the ★★★★★★★★★ section below — it is the complete current status.

**Previous: 2026-12-02 CHECKPOINT — PDP colour swatch mapping LIVE on DEV + PROD** — PROD Worker `c9bce5db` (rollback `5086835e`); DEV Worker `4e9d937d` (rollback `6f8cc896`); code commit `bdf4329` = PROD (pushed); release baseline `E:\iso-export-swatches-1202-src`; no migration (DEV = PROD = 84 applied). Protected uncommitted entries: **40** (the 39 listed + `bundle_offers_catalogue.csv`, see §5 of the new section). See the ★★★★★★★★ section below — it is the current status; the 2026-11-30 consolidated section stays authoritative for everything it does not supersede.

**Previous: 2026-11-30 CONSOLIDATED STATUS — Mobile Phones mega menu (four-column Home Gadgets layout + responsive height) LIVE on DEV + PROD** — PROD Worker `5086835e` (rollback `112f0ecc`); DEV Worker `6f8cc896` (rollback `8cc112a0`); code commit `8bb615b` = PROD (pushed); release baseline `E:\iso-export-megamenu-1130-src`; no migration (DEV = PROD = 84 applied). Five PROD test orders: Owner-reported cleanup, VERIFIED 2 cancelled + trashed, 3 active, 0 deleted. 39 protected uncommitted entries. See the ★★★★★★★ section below — it is the complete current status.

**Previous: 2026-11-29 RELEASE — Orders Trash / Restore / Owner-only Permanent Delete + bulk order actions LIVE on DEV + PROD** — migration `202611300001_order_trash` applied to DEV and PROD (recorded); PROD Worker `112f0ecc` (rollback `06161ff6`); DEV Worker `8cc112a0`; release commit `d155770` (8 files) pushed; release baseline `E:\iso-export-ordertrash-1129-src`. See the ★★★★★★ section below.

**Previous: 2026-11-29 RELEASE — 4 UI improvements LIVE on DEV + PROD; DEV moved to Cloudflare** — Add Product + Bulk Publish Confirm dialogs (no typed phrases), PDP circular colour swatches, dynamic Mobile Phones brand menu (PROD: 17 brands incl. ZTE, VgoTel, Villaon, Sego, Dcode). PROD Worker `06161ff6` (rollback `99836894`); DEV = Cloudflare Worker `isolutions-pakistan-dev` `bf664c63` at https://dev.isolutionspakistan.com (Basic Auth, noindex; Firebase DEV kept, storage quota full). Git `2f9110f` = PROD (pushed). No migration. Pending: Orders Delete/Trash/Restore/Permanent Delete; Owner QA. Details in the section directly below.

**Previous:** **2026-11-29 FINAL CHECKPOINT — PROD CATALOGUE COMPLETE + GIT SYNCHRONISED** — 25 new products published (54/54 variants incl. corrected Vivo Y32), 281 specs / 36 products verified, 167/167 updates, 67/77 hides (10 deferred by Owner, parents Draft), 20/20 unpublishes, 15/15 new variants; blank tablet warranty accepted by Owner. Git code commit `72ded97` = PROD Worker `99836894` (pushed). No migration or deploy. Pending: circular colour swatches, remove Add Product + Bulk Publish typed confirmations, dynamic brand mega menu, Orders Delete/Trash/Restore/Permanent Delete. Details in the section directly below.

**Previous: 2026-11-29 PROD CATALOGUE CHECKPOINT (Owner STOP)** — superseded by the final checkpoint below (kept as history).

## ★★★★★★★★★★★★★★★★★★★ 2026-12-10 T1 IMPLEMENTATION CHECKPOINT (Pakistan time) — GTM + GA4 PHASE T1 APPLICATION INTEGRATION IMPLEMENTED LOCALLY + CATALOGUE CONFIRMATION GATE; COMMITTED `28f4668` (NOT PUSHED, NOT DEPLOYED); `GOOGLE_TAGS_ACTIVE=false`; TRACKING STILL INACTIVE — LATEST AUTHORITATIVE CHECKPOINT where it differs from the sections below. Everything in the earlier 2026-12-10 checkpoint directly below that this section does not change stays current (GA4 dashboard, GTM import, contract `t1.v2`, rules, protected list).

> Labels: **VERIFIED** = checked by Claude on the date given. **OWNER-REPORTED** = done or seen by the Owner, not checked by Claude. **UNVERIFIED** = not tested by anyone yet. Never report UNVERIFIED items as passed.
> **Local implementation + focused QA only.** No deployment, push, migration, database write, GTM publish or tracking activation. `GOOGLE_TAGS_ACTIVE` = **`false`** (VERIFIED 2026-12-10, `src/lib/consentMode.ts` line 21).

### 1. Baseline (VERIFIED 2026-12-10)
| Item | Value |
|---|---|
| Git HEAD | T1 implementation commit **`28f4668`** + the 2026-12-10 T1 handover docs commit on top, branch `feature/checkout-orders-shipping`; **both pushed to origin 2026-12-10 (Owner-approved)** |
| Code commit = PROD | still **`45782f2`** (`28f4668` is **not deployed** anywhere) |
| Wrangler account | `e46e7ffd8fadc61e7fe54dc82e166f3a` (`whoami` VERIFIED at session start) |
| PROD Worker `isolutions-pakistan-test` | `6f01ecfd…` 100% (rollback `378117b8…`) — unchanged |
| DEV Worker `isolutions-pakistan-dev` | `0c6383b0…` 100% (rollback `95856208…`) — unchanged |
| Migrations | DEV = PROD = **86** (VERIFIED, `migration list --remote=<ref>`); local-only unused `202611270001` (never push it) |
| `git status --porcelain \| wc -l` | **41** after the docs commit = 40 protected entries + untracked `GTM_Phase_T1_Import.json`. All 40 protected entries untouched. |
| GTM import JSON | unchanged — SHA-256 still starts `173a0594c293fa97` (untracked; keep it) |
| GTM live version | **Version 1 (Empty Container) remains LIVE** — OWNER-REPORTED 2026-12-10 (Owner screenshots, manually verified); T1 import unpublished in workspace 2 |
| GTM workspace 2 | **12 additions, 0 modifications, 0 deletions.** Both tags, their consent settings (`analytics_storage` required), the trigger conditions and the 9 user-defined variables match the expected §4 configuration of the earlier 2026-12-10 checkpoint — **OWNER-REPORTED 2026-12-10 (screenshots)**; Claude did not open the workspace |

### 2. Commit `28f4668` — exactly three files (Owner-approved)
`src/lib/consentMode.ts`, `src/StorefrontApp.tsx`, `scripts/consentMode.test.mjs`.
- **Consent-gated GTM loader** (`gtm.js?id=GTM-59XZD4R2`, async script) only when ALL hold: `GOOGLE_TAGS_ACTIVE` + production build; `https:` + hostname exactly `isolutionspakistan.com`; storefront path; analytics consent; **auth resolved anonymous** (Supabase `getSession()` no session AND no `sb-*-auth-token` key; pending / error / 3 s timeout / unreadable storage = no load; a session key present at load — snapshotted at module evaluation, before Supabase can discard an invalid session — blocks the whole document load); allowlisted route; and, for catalogue routes, the catalogue confirmation (§3). Consent defaults always precede `gtm.js` in `dataLayer`.
- **Route allowlist / default deny** with the fixed t1.v2 labels (identical to the GTM Custom JS validators — 168-case cross-check, 0 mismatches).
- **Payload** exactly `{event:"isp_page_view", isp_contract:"t1.v2", isp_auth_state:"anonymous", isp_page_location, isp_page_referrer, isp_page_title}`, built only from `location.pathname`; `safeReferrer()` never forwards the raw referrer.
- **One `isp_page_view` per document load** (latch). SPA navigation, Shop filter `replaceState` and repeated consent changes send nothing more.
- **Withdrawal / sign-in** (this tab via `onAuthStateChange`, other tabs via `storage`, or before auth resolves): `ga-disable-G-C3Z346B0ND=true`, consent update denied, no further pushes, `_ga`, `_ga_*`, `_gid`, `_gat*` cookies expired (host + parent domain) — no reload.
- **Privacy Policy** "Analytics and marketing tools": paragraphs switch on `GOOGLE_TAGS_ACTIVE`. While `false` the live text ("Currently active: none") is unchanged; the prepared T1 text ("Currently active: Google Tag Manager and Google Analytics 4, for page views only" + not measured: checkout, order confirmation, signed-in staff areas; Clarity / Meta still "Planned") appears only in the same build that flips the flag.
- While `GOOGLE_TAGS_ACTIVE=false`: no auth check, no script, no push (VERIFIED in a real production build).

### 3. Catalogue confirmation gate (app-side addition to contract `t1.v2`; payload and GTM JSON unchanged)
- **Why:** focused catalogue QA (2026-12-10) found nonexistent product / collection slugs were tracked — the decision was path-pattern only and fired (~0.7–1.2 s) before the catalogue answered (~1.2–1.7 s). The GTM container also validates only the path pattern, so it does not catch this. **Fixed** by this gate.
- **Rule:** `/product/<slug>` and `/collections/<slug>[/<slug>]` send nothing until the page confirms public, published content for the **current** path:
  - **Product Detail:** `search_public_catalog` returned a product whose `slug` exactly equals the requested slug and has a non-empty `published_at`.
  - **Collection:** taxonomy resolved the collection (`available`) and its catalogue lookup succeeded — **empty collections allowed**.
  - Nonexistent, unpublished, mismatched, failed or unresolved lookups never confirm → nothing sent (fail closed; no timeout needed).
- Confirmation re-runs every gate (consent, anonymous auth, storage session check, latch). Stale confirmations (path ≠ current path, re-checked at send time), non-catalogue paths and duplicates are ignored. A confirmation arriving before the controller exists is held and applied at init (only when tags are active).
- **Durable record:** this section. The GTM import JSON needed no change.

### 4. QA results (VERIFIED 2026-12-10)
- `node --test scripts/consentMode.test.mjs`: **24/24 PASS**. `tsc -b`: PASS. App vs GTM JSON validators: **168 cases, 0 mismatches**.
- **Browser QA (Playwright, localhost-served production builds under the PROD hostname; every Google request intercepted and stubbed; all other traffic blocked except read-only PROD catalogue reads — GET + the `public_catalog_taxonomy` / `search_public_catalog` RPCs; QA bundle with the flag flipped in the bundle only, source untouched; scratch files outside the repo):**
  - PASS: no Google request before consent; Accept All → `gtm.js?id=GTM-59XZD4R2` once + one exact t1.v2 payload; query / fragment / email / phone stripped; referrer reduced; no duplicate on SPA route change / `replaceState` / re-accept; withdrawal → GA4 stop + denied update + `_ga*` cleared (other cookies kept), no reload; sign-in after load and before consent block; signed in at load (realistic, `{}` and empty token) blocks; `/checkout`, `/order-success`, `/admin`, `/staff`, `/vendor`, unknown path, `/shop/`, `/Shop`, 7+ digit path send nothing; `http`, `www`, `dev` hosts send nothing; flag-false build sends nothing and shows "Currently active: none"; flag-on QA build shows the prepared T1 wording.
  - **Catalogue (after the gate):** PASS valid product `/product/samsung-a18`, valid collection `/collections/mobile-phones`, valid nested `/collections/mobile-phones/iphone`, valid **empty** collection (mocked 0 products) → exactly 1 view each with the exact payload; PASS nonexistent product / collection / nested collection, **unpublished product (mocked `published_at: null`)**, mismatched product (mocked), product lookup failure, collection lookup failure, taxonomy failure (each mocked 500) → 0 views, no GTM; PASS flag-false build on a valid product → nothing.
- **UNVERIFIED:** a real Draft product in the live catalogue (mocked only — no slug available without database access); real GTM / GA4 processing; GTM Preview / Tag Assistant; GA4 DebugView; real PROD network after deployment; Consent Mode Accept / Reject / withdrawal on PROD (carried forward).

### 5. Owner decisions (updated 2026-12-10)
| # | Decision | Status |
|---|---|---|
| 5 | Privacy Policy "active tools" update | **DECIDED: must be live before activation.** Implemented so the T1 wording is in the same build that sets `GOOGLE_TAGS_ACTIVE=true`, i.e. live before GTM can load for any visitor. Never activate GTM with an older build. |
| 6 | `/checkout` and `/order-success` page views | **DECIDED: stay excluded** (not in the allowlist; verified). Including them later needs a new Owner approval + contract version. |
| 7 | Self-hosting Google Fonts | PENDING (separate later task) |
| 8 | T1 rollout + rollback approval (push, deploy, flag flip, GTM publish) | **PENDING** |

### 6. Release readiness
- **Ready:** local implementation committed (`28f4668`), tests and focused QA passed, flag `false` (safe to deploy as a no-op for visitors).
- **Before activation (each needs Owner approval):** (1) ~~Owner confirms GTM workspace 2 matches the import and live = Version 1~~ **DONE — OWNER-REPORTED 2026-12-10 (screenshots): Version 1 live; 12 additions / 0 modifications / 0 deletions; tags, consent settings, trigger conditions and 9 user-defined variables match**; (2) ~~push `28f4668` + docs~~ **DONE 2026-12-10 (Owner-approved push of `28f4668` + the handover docs commit)**; (3) activation build: set `GOOGLE_TAGS_ACTIVE=true` → `build:dev` / DEV deploy + DEV check (DEV is never tracked — verifies nothing loads) → PROD deploy; (4) GTM Preview / Tag Assistant + GA4 DebugView on PROD against the unpublished workspace; (5) Owner publishes GTM Version 2. **Rollback:** re-publish GTM Version 1 and/or redeploy with `GOOGLE_TAGS_ACTIVE=false` (Worker rollback refs in §1).
- Carried forward: browser QA of Product Status filter + live progress (UNVERIFIED); Wrangler authentication isolation (pending).

### 7. NEXT SESSION — first checks (stop and report any difference)
1. `git log --oneline -3` → HEAD = the 2026-12-10 T1 docs commit on `28f4668`, equal to `origin/feature/checkout-orders-shipping` (both pushed 2026-12-10); `git status --porcelain | wc -l` → **41** (40 protected + untracked `GTM_Phase_T1_Import.json`).
2. `grep -n "GOOGLE_TAGS_ACTIVE =" src/lib/consentMode.ts` → `false`; `node --test scripts/consentMode.test.mjs` → 24/24.
3. `npx wrangler@4.150.0 whoami` → `e46e7ffd…`; `deployments status` → PROD `6f01ecfd…`, DEV `0c6383b0…` (run from `E:\iso-export-consentmode-1207-src`; DEV with `--config deploy/cloudflare-dev/wrangler.dev.jsonc`).
4. `npx supabase@3.4.0 migration list --remote=<ref>` → 86 each.
5. GTM workspace verification is DONE (OWNER-REPORTED 2026-12-10). Owner re-confirms only that live is still Version 1 (nothing published since); then wait for Owner decision 8 (deploy / activation / GTM publish).

## ★★★★★★★★★★★★★★★★★★ 2026-12-10 CHECKPOINT (Pakistan time) — GTM + GA4 PHASE T1: PLAN DELIVERED, GA4 DASHBOARD COMPLETE, GTM T1 CONTAINER IMPORTED (NOT PUBLISHED), APP-SIDE CONTRACT `t1.v2` DEFINED; TRACKING STILL INACTIVE — AUTHORITATIVE where it differs from the sections below, except where the 2026-12-10 T1 IMPLEMENTATION CHECKPOINT above supersedes it. Everything in the 2026-12-09 and 2026-12-07 sections that this section does not change stays current (rules, deploy method, protected list, Consent Mode details, Search Console, Cloudflare RUM closure).

> Labels: **VERIFIED** = checked by Claude on the date given. **OWNER-REPORTED** = done or seen by the Owner in a dashboard, not checked by Claude. **UNVERIFIED** = not tested by anyone yet. Never report UNVERIFIED items as passed.
> **Planning, dashboard and import-file day. No application code, deployment, migration, database write, GTM publish, commit or push.** `GOOGLE_TAGS_ACTIVE` = **`false`** (VERIFIED 2026-12-10, `src/lib/consentMode.ts` line 17).

### 1. Baseline — UNCHANGED (VERIFIED at the start of this session, 2026-12-09)
| Item | Value |
|---|---|
| Git HEAD | `15a0cef` = origin, branch `feature/checkout-orders-shipping` |
| Code commit = PROD | `45782f2` |
| Wrangler account | `e46e7ffd8fadc61e7fe54dc82e166f3a` (`whoami` VERIFIED) |
| PROD Worker `isolutions-pakistan-test` | `6f01ecfd…` 100% (rollback `378117b8…`) |
| DEV Worker `isolutions-pakistan-dev` | `0c6383b0…` 100% (rollback `95856208…`) |
| Migrations | DEV = PROD = **86**, last `202612060001`; local-only unused `202611270001` (never push it) |
| Release baseline | `E:\iso-export-consentmode-1207-src` |
| Hostnames | `www.isolutionspakistan.com` → **301** to the root domain (path + query kept); `http` → `https` 301; `workers.dev` unreachable. **`www` decision CLOSED: redirect only, so `PROD_TRACKING_HOSTNAMES` stays `["isolutionspakistan.com"]`.** |
| PROD HTML | 0 Google / beacon references (tracking inactive) |
| `git status --porcelain \| wc -l` | **45** (VERIFIED 2026-12-10) = **40 protected entries + these 4 modified handover docs + new untracked `GTM_Phase_T1_Import.json`**. All 40 protected entries untouched. |

### 2. Owner decisions recorded 2026-12-09 / 2026-12-10
| # | Decision | Status |
|---|---|---|
| 1 | GA4 data retention | **14 months** — DONE (Owner, GA4 dashboard) |
| 2 | Dashboard method | **GTM container import JSON prepared by Claude, imported by the Owner** — DONE |
| 3 | Page-view design | **One app-pushed `isp_page_view` event per document load; GTM fires one GA4 `page_view`; no All Pages / History Change triggers; GA4 browser-history page views OFF** — adopted |
| 4 | Privacy corrections (Owner instruction 2026-12-10) | Sanitise **in the app before any dataLayer push**, fixed route labels instead of `document.title`, never raw `document.referrer`, public route allowlist with default deny, resolved anonymous auth state required before GTM loads; GTM-side validation kept as a second layer — adopted in contract `t1.v2` (§5) |
| 5 | Privacy Policy "active tools" update timing | **PENDING** (recommended: same release as activation, before GTM is loaded for visitors) |
| 6 | Checkout `/checkout` and `/order-success` page views | **PENDING** — excluded by default in `t1.v2`; including them needs Owner approval |
| 7 | Self-hosting the Google Fonts (`fonts.googleapis.com` is requested before consent; not tracking, but sends the visitor IP to Google) | **PENDING** (can be a later, separate task) |
| 8 | T1 rollout + rollback approval (code, deploy, GTM publish) | **PENDING** |

### 3. Google Analytics 4 — DASHBOARD CONFIGURATION COMPLETE (OWNER-REPORTED 2026-12-10)
Property `564129071` (account `416155034`), Measurement ID `G-C3Z346B0ND`, web stream `16331127235`.
| Setting | Value |
|---|---|
| Page changes based on browser history events | **OFF** (resolves the 2026-12-09 UNVERIFIED item) |
| Enhanced Measurement | **Page views only** (all other events off) |
| Event data retention / User data retention | **14 months** |
| Reset user data on new activity | **OFF** |
| Google Signals | **OFF** |
| User-provided data collection | **OFF** |
| Ads personalisation | **0 / 307 regions allowed** |
| Granular location and device data | **OFF** |
| Reporting identity | **Device-based** |
| Google Ads links | **0** |
| Data redaction | Email redaction active + the 15 URL query keys listed in the 2026-12-09 section |
- Claude's Chrome extension could not open this property: the only Chrome profile connected to Claude in Chrome ("Browser 1") is signed in to other (ESIRE) Google accounts, not `growthifyedge@gmail.com`. To let Claude read GA4/GTM dashboards, the Owner must install/sign in Claude in Chrome in the growthifyedge Chrome profile. Not required for the next task.

### 4. Google Tag Manager — T1 CONTAINER IMPORTED, NOT PUBLISHED
- **Container facts (OWNER-REPORTED):** `GTM-59XZD4R2`, account ID `6404663214`, container internal ID `286628577`, **workspace ID `2`**. Before import: live **Version 1 = Empty Container**, workspace changes 0.
- **Import file (VERIFIED 2026-12-10):** `E:\iSolutions Pakistan-Website\GTM_Phase_T1_Import.json` — GTM export format v2, contract **`t1.v2`**, 19,770 bytes, SHA-256 starts `173a0594c293fa97`. **Untracked — keep it; do not delete.** (An earlier `t1.v1` draft was superseded the same day.)
- **Import into workspace 2: SUCCESSFUL (OWNER-REPORTED 2026-12-10). Nothing published — live version is still Version 1 (Empty Container).** Claude did not inspect the imported workspace (UNVERIFIED).
- **Expected workspace contents:** 2 tags, 1 trigger, 9 user variables, 3 built-in variables:
  - **Tag `Google Tag - G-C3Z346B0ND (setup only)`** (type Google tag): no firing trigger (runs only as setup tag); `send_page_view=false`, `allow_google_signals=false`, `allow_ad_personalization_signals=false`, `cookie_flags=SameSite=Lax;Secure`, plus validated `page_location` / `page_referrer` / `page_title`; once per page load; consent **`analytics_storage` required**. GTM shows a "no trigger" warning — intended.
  - **Tag `GA4 Event - page_view - G-C3Z346B0ND`**: event `page_view`, the same three validated fields, ecommerce/user-ID off; setup tag = the Google tag with "do not fire if setup fails"; once per page load; consent **`analytics_storage` required**.
  - **Trigger `CE - isp_page_view - PROD allowlisted anonymous`** (Custom Event `isp_page_view`), all must match: Page Hostname = `isolutionspakistan.com`; `isp_contract` = `t1.v2`; `isp_auth_state` = `anonymous`; no `sb-*-auth-token` key in localStorage (blocked storage counts as signed in); validated page_location starts with `https://isolutionspakistan.com/`; validated title not empty; Page Path not `/admin`, `/staff`, `/vendor`, `/checkout`, `/order-success`.
  - **Variables:** DLV `isp_contract`, `isp_page_location`, `isp_page_referrer`, `isp_page_title`, `isp_auth_state`; Custom JS `page_location (validated)`, `page_referrer (validated)`, `page_title (validated route label)`, `privileged session present`; built-ins Page Hostname, Page Path, Event.
- **Focused validation (VERIFIED 2026-12-10): 139 checks passed, 0 failed** — route allowlist / default deny (app reference and GTM agree), query / fragment / `www` / `http` / port / look-alike / `@` addresses rejected, payload contains no `@`, `?`, `#`, 7+ digit runs or token / phone / email / order terms, raw titles rejected, referrer never raw, non-anonymous / unresolved auth blocked, consent, sequencing, once-per-load and Google-tag settings preserved.

### 5. Application-side event contract `t1.v2` (APPROVED DESIGN, NOT IMPLEMENTED)
1. **Load GTM (`gtm.js?id=GTM-59XZD4R2`) only when ALL hold:** analytics consent granted; `GOOGLE_TAGS_ACTIVE` true and the existing `trackingAllowed()` build / hostname / storefront gates pass; `location.protocol === "https:"` and hostname exactly `isolutionspakistan.com`; **auth state resolved as anonymous** (Supabase `getSession()` finished with no session AND no `sb-*-auth-token` key). Pending, failed or timed-out auth check = do not load. Consent defaults (already live) must be queued before GTM.
2. **Public route allowlist (default deny) with fixed labels:** `/` Home; `/shop` Shop; `/about` About; `/contact` Contact; `/how-to-order` How to Order; `/faqs` FAQs; `/shipping-cancellation-policy` Shipping and Cancellation Policy; `/return-policy` Return Policy; `/privacy-policy` Privacy Policy; `/terms-and-conditions` Terms and Conditions; `/collections/<slug>` or `/collections/<slug>/<slug>` Collection; `/product/<slug>` Product Detail. Slug = `[a-z0-9]+(-[a-z0-9]+)*`; path ≤ 120 chars; any 7+ digit run rejects. Everything else (checkout, order-success, admin, staff, vendor, unknown paths that render Home, trailing slash, encoded characters) sends **nothing**.
3. **Single push per document load (latch), built only from `location.pathname`:**
   `{ event: "isp_page_view", isp_contract: "t1.v2", isp_auth_state: "anonymous", isp_page_location: "https://isolutionspakistan.com" + allowlistedPath, isp_page_referrer: safeReferrer(document.referrer), isp_page_title: fixedRouteLabel }`
   - `safeReferrer`: `""` | `https://isolutionspakistan.com` + allowlisted path | `https://isolutionspakistan.com/` (internal non-allowlisted page) | external `scheme://host/` only. Never the raw referrer.
   - No other keys. Never names, emails, phones, addresses, order IDs, search terms, tokens or auth data.
   - No push on Shop filter `history.replaceState` changes.
4. **Withdrawal or sign-in after load:** immediately set `ga-disable-G-C3Z346B0ND = true`, consent update denied, no further pushes, without reload (existing Consent Mode behaviour); clear `_ga*` cookies on withdrawal.
- Reference implementation used for validation exists only in Claude's temporary scratchpad (may be deleted); this section and the JSON file are the durable record.

### 6. Pending safeguards before any activation (all UNVERIFIED / not built)
1. App loader + payload builder + latch + auth-state gate + `_ga` cookie clearing in `src/lib/consentMode.ts`, with tests (new `scripts/consentMode.test.mjs`). `GOOGLE_TAGS_ACTIVE` stays `false` until the Owner approves activation.
2. Privacy Policy "Analytics and marketing tools" text (`src/StorefrontApp.tsx`, currently "Currently active: none") updated to name GTM + GA4 page views — same release as activation (decision 5).
3. Owner check in GTM: workspace shows exactly the §4 items; enable **Container Settings → "Enable consent overview"** if the consent fields are not visible on the tags.
4. Verification on PROD with **GTM Preview / Tag Assistant** (works on the unpublished workspace) and **GA4 DebugView**: zero Google requests before Accept; one `page_view` per allowlisted page; nothing on checkout / order-success / admin / staff / vendor / signed-in sessions; immediate stop on withdrawal; sanitised `dl` / `dr` / `dt` in network requests.
5. Only after that: Owner publishes the GTM workspace (Version 2). **Rollback:** re-publish Version 1 (Empty Container) in GTM and/or set `GOOGLE_TAGS_ACTIVE=false` and redeploy (Worker rollback refs in §1).
6. Open items carried forward: browser QA of Product Status filter + live progress (UNVERIFIED); Consent Mode Accept / Reject / withdrawal on PROD (UNVERIFIED); Wrangler authentication isolation (pending).

### 7. EXACT NEXT TASK
**GTM + GA4 Phase T1 — application-side implementation of contract `t1.v2` (Owner approval first).**
1. Run the first checks below; stop on any difference.
2. Present a short implementation plan for §6 items 1–2 (files: `src/lib/consentMode.ts`, `src/StorefrontApp.tsx` Privacy Policy text only, `scripts/consentMode.test.mjs`) and get Owner decisions 5, 6 and 8.
3. After approval: implement on localhost with `GOOGLE_TAGS_ACTIVE=false`, run tests, then stop for Owner approval of commit / deploy / activation. **Do not publish GTM; do not deploy; do not commit without approval.**

### 8. NEXT SESSION — first checks (stop and report any difference)
1. `git log --oneline -3` → HEAD `15a0cef` (or a newer Owner-approved docs commit); `git status --porcelain | wc -l` → **45** (40 protected + 4 handover docs + `GTM_Phase_T1_Import.json`).
2. `grep -n "GOOGLE_TAGS_ACTIVE =" src/lib/consentMode.ts` → `false`.
3. `npx wrangler@4.150.0 whoami` → `e46e7ffd…`; `deployments status` → PROD `6f01ecfd…`, DEV `0c6383b0…` (run from `E:\iso-export-consentmode-1207-src`; DEV with `--config deploy/cloudflare-dev/wrangler.dev.jsonc`).
4. `npx supabase@3.4.0 migration list --remote=<ref>` → 86 each.
5. Owner confirms GTM live version is still Version 1 (Empty Container) with the T1 import unpublished in workspace 2.

## ★★★★★★★★★★★★★★★★★ 2026-12-09 CHECKPOINT (Pakistan time) — CLOUDFLARE WEB ANALYTICS CLOSED; GOOGLE SEARCH CONSOLE SET UP; GTM + GA4 ACCOUNTS READY (TRACKING STILL INACTIVE) — AUTHORITATIVE where it differs from the sections below. Everything in the 2026-12-07 section directly below that this section does not change stays current (rules, deploy method, protected list, Consent Mode details).

> Labels: **VERIFIED** = checked by Claude on the date given. **OWNER-REPORTED** = done or seen by the Owner in a dashboard, not checked by Claude. **UNVERIFIED** = not tested by anyone yet. Never report UNVERIFIED items as passed.
> **This was a dashboard + documentation day. No application code, deployment, migration, database write, commit or push.** These four handover files were updated and are **uncommitted** (commit needs Owner approval).

### 1. Baseline — UNCHANGED from 2026-12-07
| Item | Value |
|---|---|
| DEV Worker `isolutions-pakistan-dev` | **`0c6383b0-c642-4d9f-8047-711727de6293`** (rollback `95856208-4d57-4d43-93f3-0172af47de7b`) |
| PROD Worker `isolutions-pakistan-test` | **`6f01ecfd-2992-4c44-8022-91e996ffac5a`** (rollback `378117b8-1aae-4eaa-af09-6a3fa10beb76`) |
| Code commit = PROD | `45782f2` |
| Last recorded Git HEAD | `15a0cef` (docs commit), branch `feature/checkout-orders-shipping` |
| Release baseline | `E:\iso-export-consentmode-1207-src` |
| Migrations | DEV = PROD = **86** |
| Edge `cloudinary-delete-media` | DEV v8 / PROD v5 |
| Protected uncommitted entries | **40** (list in §4 of the 2026-12-07 section). `git status --porcelain \| wc -l` = **44** until the Owner approves committing this docs update: the 40 protected entries + these 4 modified handover files. |
- **Cloudflare:** correct account = `Growthifyedge@gmail.com's Account` **`e46e7ffd8fadc61e7fe54dc82e166f3a`** (Wrangler `whoami` VERIFIED 2026-12-08). **Never modify the Brandify account `925405a3…`.** Wrangler authentication isolation (the shared machine's login can switch accounts) is **still pending** — always run `whoami` first and stop if the account differs.
- All previously closed tasks stay closed. **Never reapply the completed PROD Android catalogue batch.**

### 2. Cloudflare Web Analytics (RUM) — CLOSED
- Finding (2026-12-07): Cloudflare injected `static.cloudflareinsights.com/beacon.min.js` at the edge before consent, against the approved consent policy (no analytics before explicit consent, even cookieless). Not in our code or build. Both sites used the same site token, so one zone-level Web Analytics site covered PROD and DEV.
- **Owner disabled RUM** in the Cloudflare dashboard of the correct account (`e46e7ffd…`) and clicked Update (OWNER-REPORTED). Claude could not do it: the Wrangler token has no Web Analytics scope and the Chrome dashboard needed the Owner's sign-in.
- **Verification (VERIFIED 2026-12-08, curl with a browser User-Agent, cache-busting query):** PROD `/` **PASS**, PROD `/shop` **PASS**, DEV `/` with Basic Auth **PASS** — all HTTP 200, **0** `cloudflareinsights` / `data-cf-beacon` references in the HTML (was 1 on each before the change) and **0** in every same-origin script the page loads.
- **Real browser network verification was NOT performed.**
- No code, deployment, database or Git change. **Do not reopen.**

### 3. Google Search Console — SETUP COMPLETE (OWNER-REPORTED)
- Google account `growthifyedge@gmail.com`; **Domain property `isolutionspakistan.com`**.
- Ownership verified by **manual DNS TXT record: SUCCESS.** The Owner added **one verification TXT record in Cloudflare DNS — preserve it** (removing it un-verifies the property).
- Property dashboard accessible; it showed **218 historical search clicks**. **No sitemaps submitted** — sitemap submission is deferred to the approved SEO / indexing phase.
- **Setup is closed — do not reopen.**

### 4. Google Tag Manager — ACCOUNT VERIFIED (OWNER-REPORTED)
- Google account `growthifyedge@gmail.com`; account **iSolutions Pakistan**; container **isolutionspakistan.com**; **Container ID `GTM-59XZD4R2`**.
- **Installation and activation pending.** No tag published.

### 5. Google Analytics 4 — DASHBOARD CONFIGURATION COMPLETE FOR THE CURRENT STEP (OWNER-REPORTED)
| Item | Value |
|---|---|
| Google account | `growthifyedge@gmail.com` |
| Property | **iSolutions Pakistan - Website** |
| Property ID | `564129071` |
| Account ID | `416155034` |
| Measurement ID | **`G-C3Z346B0ND`** |
| Web stream ID | `16331127235` |
| Stream URL | `https://isolutionspakistan.com` |
- **No data received; tracking inactive.**
- **Enhanced Measurement (saved by Owner):** Page views **enabled**. Scrolls, Outbound clicks, Site search, Form interactions, Video engagement, File downloads **disabled**. "Page changes based on browser history events" was instructed to be **disabled**; the saved checkbox state was **not independently rechecked** (UNVERIFIED) — recheck during the GTM + GA4 task, because the SPA page-view design depends on it (duplicate page views).
- **Data redaction (saved by Owner):** email redaction **active**; **15 URL query parameter keys** saved: `q`, `s`, `search`, `query`, `keyword`, `email`, `phone`, `mobile`, `name`, `firstname`, `lastname`, `address`, `token`, `password`, `order_id`.

### 6. NEXT TASK — GTM + GA4 INTEGRATION (Owner approved proceeding; NOTHING implemented or activated yet)
- `GOOGLE_TAGS_ACTIVE` remains **false**; no loader code exists; no GTM tag published.
- Resume the existing **Marketing Integration Strategy, Phase T1: page views only.**
- **First deliverable: a focused implementation plan** for Owner approval, covering:
  1. **Privacy Policy** "active tools" section updated **before** activation.
  2. **Consent-gated loading** (Consent Mode v2 Basic: no Google request before Accept; uses the existing `trackingAllowed()` / `shouldLoadGoogleTag()` gate in `src/lib/consentMode.ts`).
  3. **Sensitive URL sanitisation** (strip the query keys above, and anything else sensitive, before page_location is sent).
  4. **Privileged user exclusions** (Admin / Staff / Vendor paths and any signed-in Supabase session).
  5. **PROD-only tracking** (exact hostname `isolutionspakistan.com`; decide `www` first — add it to `PROD_TRACKING_HOSTNAMES` only if it serves the site rather than redirecting).
  6. **Immediate withdrawal safeguards** (denied update + GA4 kill switch + `trackEvent()` refusal, without reload).
  7. **Duplicate page-view prevention** (exactly one page_view per SPA route change; GA4 history-based page views vs our own SPA events — pick one source).
  8. Review the remaining necessary GTM / GA4 settings (data retention, Google signals, internal-traffic / developer filters, cross-domain, referral exclusions, etc.).
- Claude handles technical and dashboard work where authorised access permits, keeping manual Owner steps to a minimum.
- **Owner approval required before:** code changes, publishing GTM tags, commits, pushes, deployments.
- Still pending after implementation: real browser network verification, **Google Tag Assistant**, **GA4 DebugView**.
- **E-commerce conversion tracking is a later, separate phase.** Meta Pixel / Clarity remain unauthorised.

### 7. NEXT SESSION — first checks (stop and report any difference)
1. `git log --oneline -3` → HEAD `15a0cef` (or a newer Owner-approved docs commit); `git status --porcelain | wc -l` → **44** (40 protected + 4 handover docs) or **40** if this docs update was committed.
2. `npx wrangler@4.150.0 whoami` → account `e46e7ffd…`; `deployments status` → PROD `6f01ecfd…`, DEV `0c6383b0…` (`--config deploy/cloudflare-dev/wrangler.dev.jsonc`), run from `E:\iso-export-consentmode-1207-src`.
3. `npx supabase@3.4.0 migration list --remote=<ref>` → 86 each.
4. Then present the GTM + GA4 Phase T1 implementation plan (§6) — do not implement before Owner approval.
- Open Owner items carried forward: browser QA of Product Status filter + live progress (UNVERIFIED); Consent Mode Accept / Reject / withdrawal on PROD (UNVERIFIED); `www` hostname decision before GA4 activation. The Cloudflare Web Analytics decision is **CLOSED**; Google Search Console is **CLOSED**.

## ★★★★★★★★★★★★★★★★ 2026-12-07 CONSOLIDATED CHECKPOINT — GOOGLE CONSENT MODE v2 (BASIC) FOUNDATION LIVE ON DEV + PROD — AUTHORITATIVE FOR EVERYTHING where it differs from the sections below. Self-contained for a fresh Claude / GPT session.

> Labels: **VERIFIED** = checked by Claude on 2026-12-07 or the date given (Wrangler, Git, Supabase CLI, curl/`cmp` against the live sites, browser check of PROD). **OWNER-REPORTED** = told by the Owner, not checked by Claude. **UNVERIFIED** = not tested by anyone yet. Never report UNVERIFIED items as passed.

### 0. Project, roles, standing rules
- **iSolutions Pakistan** storefront + Admin. React / Vite / TypeScript; Supabase PostgreSQL + Auth + RLS + Edge Functions; Cloudinary media; frontend served by **Cloudflare Workers** (DEV `isolutions-pakistan-dev` on https://dev.isolutionspakistan.com, Basic Auth, never indexed; PROD `isolutions-pakistan-test` on https://isolutionspakistan.com). Supabase DEV `acwatgxkcyrdxpcljxjb`, PROD `nlxfwppywxumymbjkvwt`. Repo `E:\iSolutions Pakistan-Website`, branch `feature/checkout-orders-shipping`.
- **Roles:** Muhammad Junaid = Owner and final decision-maker. GPT = Product Manager / Architect / UX / QA lead. Claude / Codex = implementation.
- **Approval rules:** no PROD change, deployment, migration, commit or push without explicit Owner approval (DEV-only local work is allowed when the Owner asks). Do not start a new task without Owner approval. Stop only for genuine blockers. No full test suite unless asked; focused tests only.
- **Security rules:** never expose or request a service-role key, database password or privileged credential; `.env.local` stays untracked; the DEV Basic Auth credential lives only in git-ignored `.dev-access.local` (KEY=VALUE `DEV_ACCESS_USER` / `DEV_ACCESS_PASSWORD`) — never print it. Cloudinary secrets are Edge Function secrets only. No Cloudflare/OpenNext app framework, no Vercel.
- **Data rules:** never permanently delete data; never transfer DEV test data to PROD; never reapply the Android batch; old Draft products stay untouched; DEV test leftovers stay (brand `Qatestco` inactive, product `Qatestco Q1` Draft, Honor X9D MB490/MB491 hidden).
- **Database rules:** never run plain `supabase db push`. Single file only: `npx supabase@3.4.0 db query --remote=<ref> -f <file> --yes` + `npx supabase@3.4.0 migration repair --status applied <version> --remote=<ref> --yes`. The Supabase CLI is linked to PROD — always pass `--remote=<ref>`. Never apply the unused `202611270001_stock_list_mappings.sql`.
- **Still unauthorised:** customer accounts, card / installment gateways, promotions engine; GTM / GA4 / Meta Pixel / Clarity activation.

### 1. Current deployments (VERIFIED 2026-12-07)
| Target | Live | Rollback |
|---|---|---|
| **DEV Worker** `isolutions-pakistan-dev` | **`0c6383b0-c642-4d9f-8047-711727de6293`** — `index.html` + entry `index-BXjjmiun.js` served byte-identical (`cmp`) | `95856208-4d57-4d43-93f3-0172af47de7b` → `npx wrangler@4.150.0 rollback 95856208-4d57-4d43-93f3-0172af47de7b --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-statusprogress-1206-src` |
| **PROD Worker** `isolutions-pakistan-test` | **`6f01ecfd-2992-4c44-8022-91e996ffac5a`** — `index.html` + entry `index-BejuEQg4.js` served byte-identical (`cmp`) | `378117b8-1aae-4eaa-af09-6a3fa10beb76` → `npx wrangler@4.150.0 rollback 378117b8-1aae-4eaa-af09-6a3fa10beb76` from `E:\iso-export-statusprogress-1206-src` |
| Edge `cloudinary-delete-media` | unchanged: DEV v8 / PROD v5 | — |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-consentmode-1207-src`** = `E:\iso-export-statusprogress-1206-src` + exactly `src/lib/consentMode.ts`, `scripts/consentMode.test.mjs`, `src/StorefrontApp.tsx` (`diff -rq` VERIFIED). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules`. Its `dist/` = the PROD build. Chain: `iso-export-statusprogress-1206-src` → `iso-export-catalogexcel-1206-src` → `iso-export-privacy-1204-src` → …
- **Deploy method:** 1) `npx wrangler@4.150.0 whoami` must show account `e46e7ffd8fadc61e7fe54dc82e166f3a`, then `deployments status` for both Workers → record rollback. 2) robocopy the baseline to a new `E:\iso-export-<name>-<date>-src` (exclude `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`), junction `node_modules`, copy only approved files, `diff -rq --strip-trailing-cr`. 3) DEV: copy `.env.local` in → `npm run build:dev` → delete `.env.local` → guards (`GCLOUD_PROJECT=isolutions-development-cb1ea node scripts/check-hosting-environment.mjs` OK; the production guard must BLOCK) → `npx wrangler@4.150.0 deploy --config deploy/cloudflare-dev/wrangler.dev.jsonc` → curl (Basic Auth) + `cmp`. 4) PROD: `rm -rf dist` → `npm run build:prod` → production guard OK → `npx wrangler@4.150.0 deploy` → curl + `cmp`. 5) Commit only approved files; `git --work-tree=<export> diff --ignore-cr-at-eol --stat HEAD -- . ':!*.md'` must be empty; push without force.

### 2. Wrangler authentication issue (recurring) — status
- On 2026-12-06 and again on 2026-12-07 Wrangler was signed in to the wrong Cloudflare account (`925405a3…`, a different business's account), so `deployments status` failed with "Authentication error [code: 10000]". Both times Claude stopped and the Owner re-ran `npx wrangler@4.150.0 login` with the correct account.
- **Resolution status (VERIFIED 2026-12-07):** signed in to `Growthifyedge@gmail.com's Account` `e46e7ffd8fadc61e7fe54dc82e166f3a`, which owns both Workers; the release completed. **Root cause not removed** — the shared machine's Wrangler login can be switched by other work. Always run `whoami` before any deploy and stop if the account differs.

### 3. Database (VERIFIED 2026-12-07)
- **DEV = PROD = 86 migrations applied**, none remote-only; last `202612060001_catalog_excel_audit`. Only `202611270001_stock_list_mappings.sql` (untracked, unused) is local-only — never apply. No migration in this release.

### 4. Git (VERIFIED 2026-12-07)
- Code commit **`45782f2`** (Consent Mode v2, 3 files) = PROD release (`git --work-tree=E:\iso-export-consentmode-1207-src diff --ignore-cr-at-eol --stat 45782f2 -- . ':!*.md'` empty). The docs commit with this section sits on top. Branch `feature/checkout-orders-shipping` pushed, no force; `HEAD` = `origin`.
- **40 protected uncommitted entries (never commit, modify or delete without Owner approval):** modified — `scripts/androidSmartStockUpdate.test.mjs`, `scripts/specificationBulkUpload.test.mjs`, `src/admin/AdminApp.tsx` (only the `/admin/specs-images` hunk), `src/lib/stockListDelta.ts`; untracked — `audit-reports/`, `bundle_offers_catalogue.csv`, `experimental/`, `scripts/fetch-official-sources.mjs`, `scripts/fetch-realme-c75x-specs.mjs`, `scripts/officialBatchPreview.test.mjs`, `scripts/officialBatchRefinement.test.mjs`, `scripts/officialOwnerDecisions.test.mjs`, `scripts/officialSourceMapping.test.mjs`, `scripts/realmeC75xDevApply.test.mjs`, `scripts/realmeC75xDevImageFix.test.mjs`, `scripts/realmeC75xImagePreview.test.mjs`, `scripts/realmeC75xSpecPreview.test.mjs`, `src/admin/OfficialBatchPreview.tsx`, `src/admin/OfficialOwnerDecisions.tsx`, `src/admin/OfficialSpecsImages.tsx`, `src/admin/RealmeC75xDevApply.tsx`, `src/admin/RealmeC75xDevImageFix.tsx`, `src/admin/RealmeC75xImagePreview.tsx`, `src/admin/RealmeC75xSpecPreview.tsx`, `src/data/officialSourceSnapshots.json`, `src/data/realmeC75xOfficialSpecs.json`, `src/lib/colourAliases.ts`, `src/lib/officialBatchPreview.ts`, `src/lib/officialImageCandidates.ts`, `src/lib/officialOwnerDecisions.ts`, `src/lib/officialSourceMapping.ts`, `src/lib/officialSourceMappingDb.ts`, `src/lib/officialSourceReaders.ts`, `src/lib/officialSpecPreview.ts`, `src/lib/realmeC75xDevApply.ts`, `src/lib/realmeC75xDevImageFix.ts`, `src/lib/realmeC75xImagePreview.ts`, `src/lib/realmeC75xSpecPreview.ts`, `src/lib/robotsTxt.ts`, `supabase/migrations/202611270001_stock_list_mappings.sql`. `git status --porcelain | wc -l` = **40**.

### 5. Releases since 2026-12-04 (all live on DEV + PROD)
| Date | Feature | Code commit | Status |
|---|---|---|---|
| 2026-12-06 | **Bulk Catalogue Management via Excel** (`/admin/catalog-excel`, Owner only): download → edit → upload → preview → confirm → apply → History with Undo; price, stock, warranty, variant visibility, Published/Draft, new colour / RAM-storage / model (Draft) / brand; audited server wrappers (migration `202612060001`) | `57d6c5a` | Live VERIFIED. Combined DEV QA by Claude PASS (VERIFIED 2026-12-06). Owner QA of download/upload/compare/price/apply/history/undo PASS (OWNER-REPORTED). Details: ★★★★★★★★★★★★★★ section. |
| 2026-12-06 | **Catalog Product Status filter** (All / Published / Draft with counts; bulk selection respects filters) + **Catalogue Excel live progress for Apply and Undo** (server-driven bar, counts, current product, double-submit + leave-page guard) | `c8a499e` | Live VERIFIED (byte-identical deploy, no console errors). Owner accepted the implementation (OWNER-REPORTED). **Authenticated browser QA by Claude: UNVERIFIED.** Details: ★★★★★★★★★★★★★★★ section. |
| 2026-12-07 | **Google Consent Mode v2 — Basic foundation** (section 6) | `45782f2` | Live VERIFIED. |

### 6. Google Consent Mode v2 — Basic foundation (Owner-approved 2026-12-06, deployed 2026-12-07)
- **Files:** new `src/lib/consentMode.ts`; `src/StorefrontApp.tsx` storefront `Layout` calls `initConsentMode(window, { mode: import.meta.env.MODE })` once; new `scripts/consentMode.test.mjs`. Cookie Consent UI (`src/CookieConsent.tsx`, `src/lib/cookieConsent.ts`) **unchanged**.
- **Behaviour:** creates `window.dataLayer` + `gtag` queue; `consent default` = analytics_storage / ad_storage / ad_user_data / ad_personalization **denied** (functionality/security granted, `wait_for_update: 500`), `ads_data_redaction: true`, `url_passthrough: false`. Applies the saved choice (`readCookieConsent` + `consentModeState`) and every `isp:cookie-consent-change` immediately. **Withdrawal acts without reload:** denied `consent update`, GA4 kill switch `window['ga-disable-G-C3Z346B0ND'] = true`, and `trackEvent()` refuses.
- **Single tracking gate `trackingAllowed()`:** `GOOGLE_TAGS_ACTIVE` (= **false**) AND production build AND hostname exactly `isolutionspakistan.com` AND storefront path (not `/admin`, `/staff`, `/vendor`) AND no Supabase sign-in in the browser (`sb-<ref>-auth-token`; customer accounts do not exist, so any session = Admin/Staff/Vendor; a sign-in in another tab blocks at once). DEV builds get no tag IDs.
- **Tests:** `scripts/consentMode.test.mjs` 7/7 + `scripts/cookieConsent.test.mjs` 6/6 = **13/13 PASS**, typecheck clean, lint no errors (VERIFIED 2026-12-06 locally). Localhost (DEV build): defaults denied, banner shown, simulated Accept recorded but tracking blocked (VERIFIED).
- **Live PROD check (VERIFIED 2026-12-07, fresh browser):** banner shown; one `consent default` with all four signals denied; GA4 kill switch on; `shouldLoadGoogleTag()` false; **no googletagmanager / google-analytics / gtag / doubleclick request**; built `index.html` contains no Google tag.
- **Not done (UNVERIFIED):** Owner browser QA of Accept / Reject / withdrawal on PROD; Google Tag Assistant / GA4 DebugView checks (only possible after activation).

### 7. Marketing accounts and safeguards
- Existing Google accounts (Owner-provided): **GTM `GTM-59XZD4R2`**, **GA4 `G-C3Z346B0ND`**, GA4 web **stream ID `16331127235`**. Stored in `GOOGLE_TAG_IDS` (production builds only). **GTM and GA4 remain INACTIVE** (`GOOGLE_TAGS_ACTIVE = false`, no loader code exists). Activation is a separate Owner-approved task: add a loader that runs only when `shouldLoadGoogleTag()` is true, then verify with Tag Assistant.
- Safeguards: Basic mode (no Google request before consent), DEV/preview/localhost/www excluded, Admin/Staff/Vendor and signed-in sessions excluded. Decision for activation: if `www.isolutionspakistan.com` serves the site (not a redirect), add it to `PROD_TRACKING_HOSTNAMES`.
- **Finding for the Owner (VERIFIED 2026-12-07):** PROD pages load the **Cloudflare Web Analytics beacon** (`static.cloudflareinsights.com/beacon.min.js`) before any consent. It is **not in our code or build** (served `index.html` = built file); Cloudflare adds it from its dashboard setting. It is not Google and Cloudflare describes it as cookieless, but the Owner should decide whether to keep it or turn it off (Cloudflare dashboard → Web Analytics / zone setting). Not changed by Claude. **→ CLOSED 2026-12-09: Owner disabled RUM; see the 2026-12-09 checkpoint.**

### 8. Catalogue status
- **PROD Android catalogue batch — COMPLETE (VERIFIED read-only 2026-12-06):** Catalogue Excel run `a9394468-9998-4993-a1e1-c30d0cd47e27` (`Android_Catalogue_PROD_Ready_06-Dec-2026 (1).xlsx`): **319/319 proposed changes verified against live PROD, 113 successful operations, 0 failures**. Never reapply.
- **Seven new Android models** (Oppo A7 Pro 5G, Samsung A08, Samsung A18, VgoTel Smart 9 Pro, Xiaomi Poco M8 5G, Xiaomi Redmi 17 4G, Xiaomi Redmi 17 5G): images uploaded, **157 specifications saved and verified, all seven published — OWNER-REPORTED** (not re-checked by Claude).
- **ON HOLD (do not touch without Owner approval):** old Draft products, feature phones, Coming Soon items, unresolved supplier entries.

### 9. NEXT SESSION
1. First checks: `git log --oneline -3` (docs commit on `45782f2`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 whoami` (account `e46e7ffd…`), `deployments status` from `E:\iso-export-consentmode-1207-src` (PROD `6f01ecfd…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (DEV `0c6383b0…`), `npx supabase@3.4.0 migration list --remote=<ref>` (86 each). Stop and report any difference.
2. Consent Mode v2 deployment is **complete** → next task: **Google Search Console** (needs Owner go-ahead on scope; keep GTM / GA4 inactive).
3. Open Owner items: browser QA of Product Status filter + live progress (UNVERIFIED), Consent Mode Accept/Reject/withdrawal on PROD (UNVERIFIED), decision on the Cloudflare Web Analytics beacon, `www` hostname decision before GA4 activation.

## ★★★★★★★★★★★★★★★ 2026-12-06 RELEASE 2 — PRODUCT STATUS FILTER + CATALOGUE EXCEL LIVE PROGRESS LIVE ON DEV + PROD; ANDROID BATCH COMPLETE — AUTHORITATIVE where it differs from the sections below.

### 1. What shipped (Owner-approved 2026-12-06; Owner accepted the implementation)
- **Admin → Products & Inventory → Catalog — Product Status filter** (`src/admin/AdminCatalog.tsx`): dropdown All Products / Published / Draft with counts (counts follow the current search + category/subcategory filters), default All Products; Clear filters resets it. **Bulk selection respects the filtered results:** the selected count and Bulk publish use only ticked products visible under the current filters (hidden ticked products are named as "hidden by filters, not included"). There is no separate Brand dropdown on this page — brand is matched by the search box.
- **Catalogue Excel — live progress for Apply and Undo** (`src/lib/catalogExcel.ts` `RunProgress` + `src/admin/CatalogExcel.tsx` `RunProgressPanel`, styles in `admin.css` reusing `.stock-progress`): "Processing changes. Please keep this page open."; bar + percentage; processed / total **product-level operations** (one all-or-nothing server call per brand/product) and, for Apply, done / total **catalogue changes**; Successful / Failed / Remaining; product being processed. Updated only from actual server answers (no timers). Double-submit latch (`createSubmitLatch`) and leave-page guard (`installUnloadGuard`) while running; final result shown automatically. Write path unchanged.
- Tests: `scripts/catalogExcel.test.mjs` 16/16 (progress assertions added). Full suite not run (Owner instruction).
- **QA status:** Owner accepted the implementation. **Authenticated browser QA of both features is UNVERIFIED** (Claude cannot sign in; Claude checked build, lint, typecheck, unit tests, byte-identical deploy and console-error-free page load only).

### 2. PROD Android catalogue batch — COMPLETE (VERIFIED read-only by Claude 2026-12-06)
- Catalogue Excel run `a9394468-9998-4993-a1e1-c30d0cd47e27`, file `Android_Catalogue_PROD_Ready_06-Dec-2026 (1).xlsx`, status **completed**: **113 successful operations, 0 failures, 0 skipped** (7 new products, 7 unpublish, 99 variant-edit calls). Applied by the Owner (OWNER-REPORTED); reconciled independently by Claude.
- **319/319 proposed changes match live PROD:** 224 price, 53 hide, 15 restore, 13 new colour/size variants, 7 unpublish (now Draft), 7 new products (Oppo A7 Pro 5G, Samsung A08, Samsung A18, VgoTel Smart 9 Pro, Xiaomi Poco M8 5G, Xiaomi Redmi 17 4G, Xiaomi Redmi 17 5G — all **Draft**, 20 variants; they need images before publishing). No publish requests were in the file. No later Catalogue Excel run on PROD. **Never reapply this batch.**

### 3. Current deployments (VERIFIED 2026-12-06)
| Target | Live | Rollback |
|---|---|---|
| **DEV Worker** `isolutions-pakistan-dev` | **`95856208-4d57-4d43-93f3-0172af47de7b`** — entry `index-CpmoE9Wl.js`, `AdminApp-BPVNLi6b.js` served byte-identical | `47313207-ec4e-46e2-a777-aafb408eceae` → `npx wrangler@4.150.0 rollback 47313207-ec4e-46e2-a777-aafb408eceae --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-catalogexcel-1206-src` |
| **PROD Worker** `isolutions-pakistan-test` | **`378117b8-1aae-4eaa-af09-6a3fa10beb76`** — `index.html`, entry **`index-D4qcFOey.js`**, `AdminApp-bmdvvOY6.js` served byte-identical; Admin loads with no console errors | `c5843b18-f536-4fe7-849f-6b14f751864f` → `npx wrangler@4.150.0 rollback c5843b18-f536-4fe7-849f-6b14f751864f` from `E:\iso-export-catalogexcel-1206-src` |
| Edge `cloudinary-delete-media` | unchanged: DEV v8 / PROD v5 | — |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-statusprogress-1206-src`** = `E:\iso-export-catalogexcel-1206-src` + exactly `src/admin/AdminCatalog.tsx`, `src/admin/CatalogExcel.tsx`, `src/lib/catalogExcel.ts`, `src/admin/admin.css`, `scripts/catalogExcel.test.mjs` (`diff -rq` VERIFIED). `node_modules` junction as before. Its `dist/` = the PROD build.
- Migrations unchanged: DEV = PROD = **86**.

### 4. Git
- Code commit **`c8a499e`** = PROD (`git --work-tree=E:\iso-export-statusprogress-1206-src diff --ignore-cr-at-eol --stat c8a499e -- . ':!*.md'` empty); docs commit on top; branch pushed (no force). Protected uncommitted entries: **40**.

### 5. Next session — first checks
`git log --oneline -3` (docs commit on `c8a499e`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-statusprogress-1206-src` (`378117b8…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (`95856208…`), `npx supabase@3.4.0 migration list --remote=<ref>` (86 each). Stop and report any difference.
- Open: Owner browser QA of the two features (UNVERIFIED); images + publishing for the 7 new Draft Android products (Owner action); next task otherwise **Google Consent Mode v2** (needs Owner approval).

## ★★★★★★★★★★★★★★ 2026-12-06 RELEASE — CATALOGUE EXCEL LIVE ON DEV + PROD — AUTHORITATIVE where it differs from the 2026-12-04 section directly below (that section stays authoritative for everything else: roles, rules, protected list, next task, open items).

> Labels as below: **VERIFIED** = checked by Claude on 2026-12-06; **OWNER-REPORTED** = told by the Owner.

### 1. What shipped — Bulk Catalogue Management via Excel (Owner-approved 2026-12-06)
- **Admin → Products & Inventory → Catalogue Excel** (`/admin/catalog-excel`, Owner only; Admins see the Owner-only notice). Download the live catalogue (sheets Catalogue, Instructions, very-hidden `_meta`; hidden "Snapshot (do not edit)" column per row) → edit → Upload → preview grouped by change type with checkboxes → shared Cancel/Confirm dialog (no typed phrase; "Apply N change(s)?" correctly singular/plural) → Apply → results → **History with Undo**.
- **Supports:** price, stock (blank = unchanged), warranty (`None` clears), variant visibility, product Published/Draft, new colour, new RAM/storage, new model (always created **Draft**, opening stock editable, default **30**), new real brand.
- **Safeguards:** rows missing from the file never hide or unpublish; a Product Status equal to the row's snapshot is not a request; price changes ≥25% start unticked; stale data protection (server compares the expected state); publish still validated by the existing `products_enforce_publication` trigger (e.g. no images → refused); unpublish runs before edits, publish after; Undo never deletes (new variants hidden, new products stay Draft, new brands deactivated).
- **Server (migration `202612060001_catalog_excel_audit.sql`):** tables `catalog_excel_batches`, `catalog_excel_changes` (RLS on, Owner-only select, no write policies); internal helpers `catalog_excel_product_state`, `catalog_excel_require_batch`, `catalog_excel_log` (no execute grant); public wrappers `catalog_excel_start_batch`, `_finish_batch`, `_apply_variant_edits`, `_create_product`, `_set_publication`, `_create_brand`, `_deactivate_brand` — each checks `is_site_owner()` + a running batch of the same Owner and reuses the approved RPCs (`apply_product_variant_edits`, `apply_catalog_bulk_import_v2`). Every call is audited, including failures.
- **Files (commit `57d6c5a`):** `src/admin/CatalogExcel.tsx`, `src/lib/catalogExcel.ts`, `src/lib/catalogExcelDb.ts`, `src/admin/admin.css` (`.catalog-excel*`), `src/admin/AdminApp.tsx` (only the import, nav entry and route — the protected `/admin/specs-images` hunk stays uncommitted), the migration, `scripts/catalogExcel.test.mjs` (16) + `scripts/catalogExcelRpc.test.mjs` (8, PGlite replay).

### 2. QA
- **OWNER-REPORTED (2026-12-06):** download, upload, comparison, price update + confirmation, Apply, History, Undo — passed in Owner QA on DEV.
- **VERIFIED (Claude, DEV, 2026-12-06):** one combined run through the real `catalogExcel.ts` logic and the real DEV wrappers as the Owner profile: new colour, new RAM/storage, new brand `Qatestco` + model `Qatestco Q1`, stock + warranty update, variant hide/restore, publish refused without images, unpublish + republish, full Undo — all PASS. 24/24 Catalogue Excel tests pass. Full suite not re-run (Owner instruction).
- **DEV test leftovers (by design, never deleted):** brand `Qatestco` (inactive), product `Qatestco Q1` (Draft, variant MB489 hidden), Honor X9D variants MB490/MB491 (hidden). Two Catalogue Excel runs in DEV History. **Never transfer these to PROD.** PROD has 0 Catalogue Excel batches.

### 3. Current deployments (VERIFIED 2026-12-06)
| Target | Live | Rollback |
|---|---|---|
| **DEV Worker** `isolutions-pakistan-dev` — https://dev.isolutionspakistan.com | **`47313207-ec4e-46e2-a777-aafb408eceae`** — entry `index-DxQZExDT.js`, `AdminApp-BAZDDayC.js` served byte-identical | `aee89bdc-7055-40f9-a9d6-3e7429a15389` → `npx wrangler@4.150.0 rollback aee89bdc-7055-40f9-a9d6-3e7429a15389 --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-privacy-1204-src` |
| **PROD Worker** `isolutions-pakistan-test` — https://isolutionspakistan.com | **`c5843b18-f536-4fe7-849f-6b14f751864f`** — `index.html`, entry **`index-QTvtJJTy.js`**, `AdminApp-CYRqo689.js`, `supabase-C9YIOLZ4.js` served byte-identical; storefront + Admin login load with no console errors | `5ee06aca-e13e-4cbd-8498-b89500dc9be5` → `npx wrangler@4.150.0 rollback 5ee06aca-e13e-4cbd-8498-b89500dc9be5` from `E:\iso-export-privacy-1204-src` |
| **Edge `cloudinary-delete-media`** | unchanged: DEV v8 / PROD v5 | — |
- **Chunk note:** the Supabase client now ships as its own chunk (`supabase-*.js`, 218 KB); the entry chunk dropped 1,106 → 867 KB, total JS +33 KB. Expected, harmless.
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-catalogexcel-1206-src`** = `E:\iso-export-privacy-1204-src` + exactly the Catalogue Excel changes above (`diff -rq` VERIFIED; AdminApp.tsx = HEAD of the baseline + only the Catalogue Excel hunks). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules`. Its `dist/` = the PROD build. Rollback chain: `iso-export-privacy-1204-src` → `iso-export-cookiefix-1203-src` → …
- **Migrations:** DEV = PROD = **86** applied (`202612060001` added via single-file `db query` + `migration repair`; never `db push`). Only `202611270001` (unused) remains unapplied locally. PROD safeguards VERIFIED: 10 functions, 2 tables, RLS on, anon has no execute/select, `catalog_excel_log` not executable by authenticated, wrappers executable by authenticated (Owner check inside).
- **Rolling back the migration is not needed for a frontend rollback** (the tables/functions are additive and unused by older builds).
- **Cloudflare:** Wrangler must be signed in to the account that owns the Workers (account `e46e7ffd…`); on 2026-12-06 it was briefly signed in to a different account and the Owner corrected it. Check `deployments status` before every deploy.

### 4. Git
- Code commit **`57d6c5a`** = PROD: `git --work-tree=E:\iso-export-catalogexcel-1206-src diff --ignore-cr-at-eol --stat 57d6c5a -- . ':!*.md'` = **empty**. The docs commit with this section sits on top; branch `feature/checkout-orders-shipping` pushed (no force). Protected uncommitted entries: **40** (unchanged list; `src/admin/AdminApp.tsx` now differs from HEAD only by the protected specs-images hunk).

### 5. Next session — first checks
`git log --oneline -3` (docs commit on `57d6c5a`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-catalogexcel-1206-src` (`c5843b18…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (`47313207…`), `npx supabase@3.4.0 migration list --remote=<ref>` (86 each). Stop and report any difference.
- **Not done / Owner decisions:** the actual Android catalogue update through Catalogue Excel on PROD (Owner's `Android_Catalogue_Update_06-Dec-2026.xlsx`) has **not** been applied — Owner action, PROD Owner sign-in required. Next task otherwise unchanged: **Google Consent Mode v2** (needs Owner approval).

## ★★★★★★★★★★★★★ 2026-12-04 CONSOLIDATED PROJECT STATUS — PRIVACY POLICY UPDATE LIVE ON DEV + PROD — AUTHORITATIVE FOR EVERYTHING (code, deploys, Edge Functions, Git, migrations, protected work, pending tasks, rules). Older sections below are history; where they differ, THIS section wins.

> Written for a completely fresh GPT or Claude session with **no conversation history**. Labels: **VERIFIED** = checked by Claude on the date given (Git, Wrangler, Supabase CLI, curl against the live sites, build guards, read-only SQL); **OWNER-REPORTED** = told by the Owner, not independently checked; **UNVERIFIED** = not checked by anyone. Owner QA results are recorded exactly as the Owner stated them; Claude never reports a test as passed that was not performed.

### 0. Project and roles
- **iSolutions Pakistan** — e-commerce storefront + Admin for mobile phones, tablets/MacBooks/gaming, mobile accessories and home gadgets (Pakistan; PKR). Stack: React + Vite + TypeScript; Supabase PostgreSQL + Auth (RLS, security-definer RPCs); Supabase Edge Functions for signed Cloudinary operations; Cloudinary media; hosting on **Cloudflare Workers** (DEV + PROD). Firebase Hosting is not a deploy target.
- **Owner = Muhammad Junaid** (final decision-maker). **GPT** = Product Manager / Solution Architect / UX Strategist / QA Lead. **Claude Code** = implementation engineer. Standing agreement: `AGENTS.md`.
- Working branch **`feature/checkout-orders-shipping`** (pushed); `master` is main; no PR open.

### 1. Releases 2026-12-03 → 2026-12-04 (all VERIFIED live on DEV + PROD)
| # | Release | Code commit | Summary |
|---|---|---|---|
| 1 | **Task 01 — Promotional Popup** | `8b40c00` | Admin → Marketing → Promotional popup: typed `SAVE POPUP` confirmation removed; Save opens the shared Cancel / Confirm dialog (`bulk-images-dialog`, PRODUCTION banner on Production); duplicate-submit guarded. Owner-only checks unchanged. File `src/admin/PromoPopupSetting.tsx`. |
| 2 | **Task 02 — Product Image Hide/Show** | `5c41875` | Migration `202612030001_product_media_hide_show.sql` (DEV + PROD): `product_media.is_hidden` (default false), check `product_media_primary_visible` (primary can never be hidden), hidden excluded from `search_public_catalog`, `homepage_featured_products`, `homepage_bundles`, `frequently_bought_together`, customer policy `public_read_published_real_media` and the `create_storefront_order` image snapshot; `set_product_media_primary` rejects hidden; primary re-pick after delete = visible only; `product_media_delete_blocker(uuid)` + BEFORE DELETE trigger `product_media_guard_last_visible` stop deleting the last visible image of a published product. Edge `cloudinary-delete-media` calls the blocker **before** the Cloudinary destroy. Admin Media: Hide/Show + Cancel/Confirm, Hidden badge, dimmed card, Make primary disabled on hidden, Replace keeps hidden. Files: `src/admin/MediaManager.tsx`, `src/admin/admin.css`, `src/lib/cloudinary.ts`, `supabase/functions/cloudinary-delete-media/index.ts`, the migration. Details: ★★★★★★★★★★★ section below. |
| 3 | **Cookie Settings dialog layout fix** | `38f29a0` | Dialog head row was a `<header>` and inherited 36 storefront navbar `header` rules (horizontal scroll, clipped switches/Accept All, centred title); now a `<div>` with the same class. **Rule: never use a bare `header` element inside storefront components.** File `src/CookieConsent.tsx`. |
| 4 | **Privacy Policy update (Task 03)** | `c27099a` | `/privacy-policy` content in `src/StorefrontApp.tsx` (`policyPages["/privacy-policy"]`): checkout data collected; Cookies and similar technologies; Cookie categories (Essential always on, Analytics/Marketing off unless allowed); Your consent choices; Changing or withdrawing consent (footer Cookie Settings); Analytics and marketing tools — **"Currently active: none"** + **Planned** GTM, GA4, Microsoft Clarity (masking, explicitly not a guarantee of anonymity), Meta Pixel; Policy updates — **Last updated: 4 December 2026**. Content only; no tracking code (VERIFIED: no GTM/gtag/Clarity/Meta strings in either bundle). **When any tool goes live, the "Analytics and marketing tools" section must be updated first** (move from Planned to Active, add provider privacy links). |

**Owner QA status:**
- **CLOSED by Owner (OWNER-REPORTED, 2026-12-04):** Cookie Consent Banner + Cookie Settings dialog, Promotional Popup Cancel/Confirm, Product Image Hide/Show. Claude did not perform these Owner tests; Claude's own checks are listed in the sections below (e.g. Task 02: an authenticated Admin delete through the Edge Function was never run by Claude).
- **Privacy Policy text:** Owner-approved wording (2026-12-04); a legal review was suggested and is the Owner's decision — UNVERIFIED.

### 2. Current deployments (VERIFIED 2026-12-04)
| Target | Live | Rollback |
|---|---|---|
| **DEV Worker** `isolutions-pakistan-dev` — https://dev.isolutionspakistan.com (Basic Auth, noindex) | **`aee89bdc-7055-40f9-a9d6-3e7429a15389`** — entry `index-Dejf8Xtj.js` served byte-identical | `4cda9b3b-ec60-4465-a011-f4f03eccd87e` → `npx wrangler@4.150.0 rollback 4cda9b3b-ec60-4465-a011-f4f03eccd87e --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-cookiefix-1203-src` |
| **PROD Worker** `isolutions-pakistan-test` — https://isolutionspakistan.com | **`5ee06aca-e13e-4cbd-8498-b89500dc9be5`** — entry **`index-DUlWe0-c.js`** served byte-identical | `0e32e3a4-f7ae-4611-bafb-ad9dea85653f` → `npx wrangler@4.150.0 rollback 0e32e3a4-f7ae-4611-bafb-ad9dea85653f` from `E:\iso-export-cookiefix-1203-src` |
| **Edge `cloudinary-delete-media`** | DEV **v8** (`verify_jwt` false) · PROD **v5** (`verify_jwt` true) | DEV v7 / PROD v4 = code of `E:\iso-export-popupconfirm-1203-src` (redeploy, see §3) |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-privacy-1204-src`** = `E:\iso-export-cookiefix-1203-src` + exactly `src/StorefrontApp.tsx` (`diff -rq` VERIFIED). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules` (never delete that folder). Its `dist/` = the PROD build. Chain of earlier baselines kept for rollback: `iso-export-cookiefix-1203-src` → `iso-export-imagehide-1203-src` → `iso-export-popupconfirm-1203-src` → `iso-export-cookieconsent-1203-src`.
- **Guards (VERIFIED 2026-12-04):** DEV build → DEV guard OK (`acwatgxkcyrdxpcljxjb`), PROD guard exit 1; PROD build → PROD guard OK (`nlxfwppywxumymbjkvwt`), DEV guard exit 1. PROD build vs previous: only the entry JS changed (1,102,755 → 1,106,280 bytes).
- **Live checks:** PROD `/`, `/shop`, `/checkout`, `/privacy-policy`, `/admin/login`, `/staff` 200 and the served entry contains "Last updated: 4 December 2026" and "Currently active: none"; DEV `/privacy-policy` 200 with Basic Auth, 401 without.

### 3. Hosting and deploy method
| Item | Value |
|---|---|
| PROD | Worker `isolutions-pakistan-test` (config `wrangler.jsonc` in the export) on `isolutionspakistan.com` (`www` → root 301). Supabase PROD `nlxfwppywxumymbjkvwt` |
| DEV | Worker `isolutions-pakistan-dev` (`deploy/cloudflare-dev/wrangler.dev.jsonc` + `dev-worker.js`) on `dev.isolutionspakistan.com`; Basic Auth from Worker secrets; credential only in git-ignored `E:\iSolutions Pakistan-Website\.dev-access.local` (never print it). Supabase DEV `acwatgxkcyrdxpcljxjb` |
| Frontend deploy | 1) `wrangler deployments status` both Workers → record rollback. 2) robocopy the current baseline to `E:\iso-export-<name>-<date>-src` excluding `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`; add the node_modules junction; copy ONLY the approved files; `diff -rq`. 3) DEV: copy `.env.local` in → `npm run build:dev` → delete it → both guards (`GCLOUD_PROJECT=isolutions-development-cb1ea` / `isolutions-pakistan-production node scripts/check-hosting-environment.mjs`) → `npx wrangler@4.150.0 deploy --config deploy/cloudflare-dev/wrangler.dev.jsonc` → verify served entry byte-identical (wait ~15 s for propagation). 4) PROD: `rm -rf dist` → `npm run build:prod` → both guards → chunk-size comparison → `npx wrangler@4.150.0 deploy` → verify. **Never deploy the working tree.** |
| Edge Function deploy | From the export: DEV `npx supabase@3.4.0 functions deploy <name> --remote=acwatgxkcyrdxpcljxjb --no-verify-jwt --use-api --yes`; PROD `… --remote=nlxfwppywxumymbjkvwt --use-api --yes` (PROD keeps `verify_jwt` true). `--yes` is required in agent mode and only after Owner approval. Verify with `functions list` and `functions download` (run download in a scratch folder — it writes `supabase/functions/…` into the current directory) |
| Migrations | Single file: `npx supabase@3.4.0 db query --remote=<ref> -f <file> --yes` + `npx supabase@3.4.0 migration repair --status applied <version> --remote=<ref> --yes`; read-only SQL with `--read-only`. **Never plain `supabase db push`** (it would apply the unused `202611270001`). Compare PROD `pg_get_functiondef` with DEV before applying (PROD stores some bodies with CRLF — logic-identical). Fingerprint before/after |
| Tools | `wrangler@4.150.0`, `supabase@3.4.0` (CLI linked to PROD — always pass `--remote=<ref>`) |

### 4. Database (VERIFIED 2026-12-03, unchanged 2026-12-04)
- **DEV = PROD = 85 applied**, last `202612030001_product_media_hide_show`. `supabase/migrations/202611270001_stock_list_mappings.sql` untracked, never applied.
- PROD fingerprint at migration 85 (unchanged before/after): 1,717 product media, 372 primaries, 124 colour links, 5 orders. DEV: 227 media, 85 primaries, 8 colour links, 9 orders.
- No database change on 2026-12-04.

### 5. Git (VERIFIED 2026-12-04)
- Branch `feature/checkout-orders-shipping` pushed (no force push). Code commit **`c27099a`** = PROD: `git --work-tree=E:\iso-export-privacy-1204-src diff --ignore-cr-at-eol --stat c27099a -- . ':!*.md'` = **empty**. The docs commit containing this section sits on top.
- Recent code commits: `c27099a` Privacy Policy · `38f29a0` Cookie dialog fix · `5c41875` Image Hide/Show · `8b40c00` Promotional Popup · `14542a3` Cookie Consent · `bdf4329` colour swatches.

### 6. Protected uncommitted work — 40 `git status` entries (VERIFIED 2026-12-04; never commit, modify or delete without Owner approval of that specific work)
- **4 modified:** `src/admin/AdminApp.tsx` (undeployed `/admin/specs-images` route hunk), `src/lib/stockListDelta.ts` (**HOLD** colour aliases), `scripts/androidSmartStockUpdate.test.mjs` (HOLD alias tests), `scripts/specificationBulkUpload.test.mjs` (hunk).
- **36 untracked:** `src/lib/colourAliases.ts` (**HOLD**); official-source tooling (`scripts/fetch-official-sources.mjs`, `scripts/official{BatchPreview,BatchRefinement,OwnerDecisions,SourceMapping}.test.mjs`, `src/admin/Official{BatchPreview,OwnerDecisions,SpecsImages}.tsx`, `src/lib/official{BatchPreview,ImageCandidates,OwnerDecisions,SourceMapping,SourceMappingDb,SourceReaders,SpecPreview}.ts`, `src/data/officialSourceSnapshots.json`); Realme C75x tools (`scripts/fetch-realme-c75x-specs.mjs`, `scripts/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.test.mjs`, `src/admin/RealmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.tsx`, `src/lib/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.ts`, `src/data/realmeC75xOfficialSpecs.json`); `src/lib/robotsTxt.ts`; `experimental/`; `audit-reports/` (never commit); `supabase/migrations/202611270001_stock_list_mappings.sql` (unused); `bundle_offers_catalogue.csv` (never commit; keep/delete = Owner decision).
- Git-ignored (never commit): `.env.local`, `.env.production.local`, `.dev-access.local`, `.claude/launch.json`, `dist/`. If the Playwright MCP is used it creates `.playwright-mcp/` in the repo — move screenshots out and delete the folder so the count stays 40.

### 7. NEXT TASK — Google Consent Mode v2 (Owner-recorded 2026-12-04; NOT started; needs Owner approval before any code)
- **Goal:** wire Google Consent Mode v2 to the existing stored consent, **before** any Google tag is installed.
- **Existing hooks (VERIFIED, `src/lib/cookieConsent.ts` + `src/CookieConsent.tsx`):** `readCookieConsent()`; `consentModeState()` → `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` (all `denied` when no choice); window event `isp:cookie-consent-change` after every save; `isp:cookie-consent-open` / `openCookieSettings()`; storage key `isp.cookieConsent.v1` (`{version:1, essential:true, analytics, marketing, updatedAt}`).
- **Expected scope (for the assessment/proposal):** a `gtag('consent','default', …)` with everything **denied** set before any tag can load (plus `wait_for_update`), and `gtag('consent','update', consentModeState())` on load when a choice exists and on every `isp:cookie-consent-change`; storefront only (never `/admin*`, `/staff*`, `/vendor*`); PROD/DEV gating; no GTM/GA4 container, no `dataLayer` PII. Consent Mode alone sends nothing to Google.
- **After Consent Mode (separate approvals):** GTM `GTM-59XZD4R2` + GA4 `G-C3Z346B0ND` phase T1 = page views only (PROD-only loader, Enhanced Measurement tuned, `/shop?q=` search text stripped or redacted, duplicate-`purchase` protection later) — see §4K of `PROJECT_HANDOVER.md`; update the Privacy Policy "Analytics and marketing tools" section first. Meta Pixel and Microsoft Clarity remain later, separately approved steps.

### 8. Other open items (not tasks)
- **Owner QA — UNVERIFIED:** PDP colour swatches, Mobile Phones mega menu, Orders Trash/Restore/Delete + bulk actions on PROD, Spec Upload / Descriptions real use, first PROD use of Homepage Banner / Bundle Offers editors.
- **Owner actions/decisions:** five PROD test orders cleanup; 10 deferred variant hides; `bundle_offers_catalogue.csv`; delete `202611270001`; HOLD colour-alias work; Firebase DEV site; optional Cloudflare Access for DEV; Gaming category mapping; Android audit follow-up; Variants & Pricing tidy-on-save; global image rule (official primary + actual secondary) — not implemented.
- **Still unauthorised:** customer accounts, card/installment gateways, promotions engine beyond current coupons, further commerce phases.
- **Known limitations:** 4 pre-existing test failures (`mobilePhoneBrands.test.mjs` ×2, `pdpSpecifications.test.mjs:52`, `phase4.test.mjs:163`) — identical on untouched exports, do not investigate unless asked; 4 pre-existing ESLint hook warnings in `StorefrontApp.tsx`; replacing an image in Admin Media does not carry its colour association to the new image (pre-existing behaviour).

### 9. Working rules for GPT and Claude
- Every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs **explicit Owner approval** for that action and environment; **DEV first, then PROD**; never transfer DEV test data to PROD; no PROD test orders.
- Deploy only from an isolated export (§2/§3), never the working tree; run both hosting guards on every build; record rollback references before deploying.
- Never expose or request service-role keys, DB passwords, Cloudinary secrets or the DEV access credential.
- Do not introduce OpenNext or Vercel; Firebase is not a deploy target.
- **No tracking activation** (GTM, GA4, Meta Pixel, Clarity) until Consent Mode v2 is done and each tool is separately approved; keep the Privacy Policy in step with what is live.
- Preserve the Owner-approved storefront; never inherit code from an older iSolutions project; never restore retired modules; never commit HOLD/audit/protected work.
- The Owner performs functional QA; never report Owner QA as passed until the Owner says so; label VERIFIED / OWNER-REPORTED / UNVERIFIED.
- Update **all four** handover docs (`CLAUDE_HANDOFF.md`, `GPT_ANALYZER_HANDOFF.md`, `GPT_PROJECT_BRIEF.md`, `PROJECT_HANDOVER.md`) after every rollout; they are the source of truth (memory notes are never authoritative).

### 10. Fresh-session start (read-only)
`git log --oneline -3` (docs commit on `c27099a`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-privacy-1204-src` (expect `5ee06aca…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (expect `aee89bdc…`), `npx supabase@3.4.0 migration list --remote=<ref>` (85 each), `npx supabase@3.4.0 functions list --remote=<ref>` (`cloudinary-delete-media` DEV v8 / PROD v5). Stop and report any difference. Then wait for the Owner to approve the Google Consent Mode v2 task.

## ★★★★★★★★★★★★ 2026-12-03 CHECKPOINT — COOKIE SETTINGS DIALOG LAYOUT FIX LIVE ON DEV + PROD — AUTHORITATIVE FOR DEPLOYS, GIT AND RELEASE BASELINE (supersedes §2 and §4 Git of the Task 02 checkpoint below; everything else there — migrations 85, Edge versions, Task 02 details — remains current)

> No database change, no Edge Function change. Labels VERIFIED / OWNER-REPORTED / UNVERIFIED.

### 1. Fix (VERIFIED) — Owner QA bug on DEV desktop
- **Symptom (OWNER-REPORTED, DEV desktop):** Cookie Settings dialog had a horizontal scrollbar, switches and Accept All clipped, title centred.
- **Root cause:** the dialog head row was a `<header>` element; the storefront stylesheet (`src/styles.css`) styles every bare `header` as the site navbar (36 rules; `body:has(.home-page) header` outranks `.cookie-preferences-head`), forcing a 240/640/240 px grid, wide side padding and a bottom border inside the 560 px dialog.
- **Fix:** `src/CookieConsent.tsx` — the head row is now `<div className="cookie-preferences-head">` (2 lines). CSS and consent logic unchanged. Lesson: never use a bare `header` element inside storefront components (navbar rules leak).
- **QA (localhost, real storefront, VERIFIED):** desktop 1543 px — dialog 560 px, scrollWidth = clientWidth, title left, three switches and Reject / Save / Accept in one row; mobile 375×812 — 322 px, no overflow, buttons Reject/Accept + full-width Save; short mobile 375×560 — dialog scrolls vertically and all three buttons come fully into view; Save Preferences still stores the choice and closes the dialog. **Owner re-QA on DEV/PROD — UNVERIFIED.**

### 2. Current deployments (VERIFIED 2026-12-03)
| Target | Live | Rollback |
|---|---|---|
| **DEV** `isolutions-pakistan-dev` | **`4cda9b3b-ec60-4465-a011-f4f03eccd87e`** — entry `index-3fPJkuJi.js` served byte-identical | `0d50d46e-026f-44f1-80aa-29bcecc8e495` → `npx wrangler@4.150.0 rollback 0d50d46e-026f-44f1-80aa-29bcecc8e495 --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-imagehide-1203-src` |
| **PROD** `isolutions-pakistan-test` | **`0e32e3a4-f7ae-4611-bafb-ad9dea85653f`** — entry **`index-D4EsgmY9.js`** served byte-identical | `3c42ba71-c09d-4f63-8f94-fde32176ac1d` → `npx wrangler@4.150.0 rollback 3c42ba71-c09d-4f63-8f94-fde32176ac1d` from `E:\iso-export-imagehide-1203-src` |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-cookiefix-1203-src`** = `E:\iso-export-imagehide-1203-src` + exactly `src/CookieConsent.tsx` (`diff -rq` VERIFIED).
- Guards VERIFIED (DEV build: DEV OK / PROD exit 1; PROD build: PROD OK / DEV exit 1). PROD build vs previous: only the entry JS changed (1,102,758 → 1,102,755 bytes). PROD `/`, `/shop`, `/checkout`, `/privacy-policy`, `/admin/login`, `/staff` 200; DEV 401 without Basic Auth.
- Edge Functions and database unchanged: `cloudinary-delete-media` DEV v8 / PROD v5; migrations DEV = PROD = 85.

### 3. Git (VERIFIED)
- Code commit **`38f29a0`** = PROD (`git --work-tree=E:\iso-export-cookiefix-1203-src diff --ignore-cr-at-eol --stat 38f29a0 -- . ':!*.md'` empty); docs commit on top; branch pushed (no force). Protected uncommitted entries: **40**.

### 4. Fresh-session start (read-only)
`git log --oneline -3` (docs commit on `38f29a0`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-cookiefix-1203-src` (`0e32e3a4…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (`4cda9b3b…`). Next pending task: 3) Digital Marketing (needs Owner approval).

## ★★★★★★★★★★★ 2026-12-03 CHECKPOINT — TASK 02 PRODUCT IMAGE HIDE/SHOW LIVE ON DEV + PROD — AUTHORITATIVE FOR DEPLOYS, EDGE FUNCTIONS, MIGRATIONS, GIT, RELEASE BASELINE AND PENDING TASKS (supersedes the Task 01 checkpoint below and §2, §4, §5, §8, §11 of the 2026-12-03 consolidated section; everything else there remains current)

> Labels: **VERIFIED** / **OWNER-REPORTED** / **UNVERIFIED**. Database writes on 2026-12-03 were ONLY migration `202612030001` (DEV + PROD) and a DEV QA transaction that rolled back. No image, Cloudinary asset, colour association, product or order was created, changed or deleted.

### 1. Release (VERIFIED) — Task 02 Product Image Hide/Show
- **Admin → product → Media:** **Hide / Show** button beside Replace and Delete, confirmed with the shared Cancel / Confirm dialog (double-submit guarded). Hidden images stay in Admin with a **Hidden** badge, dashed border and dimmed picture. **Hide is disabled on the primary image** ("Set another visible image as primary first"); **Make primary is disabled on hidden images**. **Replace on a hidden image uploads the new image hidden.** Hiding never deletes anything and never calls Cloudinary; colour associations are untouched.
- **Database (migration `202612030001_product_media_hide_show.sql`):** `product_media.is_hidden boolean not null default false`; check `product_media_primary_visible` = `not (is_primary and is_hidden)`; `set_product_media_primary` raises `media_hidden_cannot_be_primary`; `ensure_primary_media_after_delete` re-picks only visible images; hidden images excluded from `search_public_catalog`, `homepage_featured_products`, `homepage_bundles`, `frequently_bought_together`, the customer policy `public_read_published_real_media`, and the image snapshot in `create_storefront_order` (one filter line — pricing, validation, stock, coupons and shipping untouched).
- **Last-visible-image safeguard:** `product_media_delete_blocker(uuid)` (admin-only) returns `last_visible_media_of_published_product` when deleting would leave a published product with no visible image. Checked by the Admin **and by the `cloudinary-delete-media` Edge Function before the Cloudinary destroy** (so a direct Edge call cannot bypass it); `BEFORE DELETE` trigger `product_media_guard_last_visible` is the database backstop (a product delete cascades after the product row is gone, so it is not blocked).
- **Files (commit `5c41875`):** `src/admin/MediaManager.tsx`, `src/admin/admin.css`, `src/lib/cloudinary.ts` (`is_hidden?`), `supabase/functions/cloudinary-delete-media/index.ts`, `supabase/migrations/202612030001_product_media_hide_show.sql` (function bodies = authoritative `pg_get_functiondef` + only the visibility filter; PROD definitions VERIFIED identical to DEV apart from CRLF line endings).
- **QA (VERIFIED):** DEV rolled-back SQL QA on `apple-iphone-18-pro-max` — hide → storefront media 3 → 2, colour link kept; featured / bundles / FBT never return a hidden image; anon cannot read hidden rows; hiding the primary and making a hidden image primary rejected (constraint + RPC); last-visible delete blocked (RPC + trigger); primary delete re-picks a visible image; checkout snapshot skips a hidden variant-linked image. Localhost Admin harness: Cancel writes nothing, double Confirm = 1 update, badge/dimming, Replace keeps hidden, delete guard stops before any Edge/Cloudinary call. Edge: deployed source = export (guard before destroy), non-admin calls 401. **Owner QA on DEV/PROD — UNVERIFIED** (an authenticated Admin delete attempt through the Edge Function was not run by Claude: no Owner session).

### 2. Current deployments (VERIFIED 2026-12-03)
| Target | Live | Rollback |
|---|---|---|
| **DEV Worker** `isolutions-pakistan-dev` | **`0d50d46e-026f-44f1-80aa-29bcecc8e495`** (AdminApp chunk served byte-identical) | `465363bc-bc0d-4261-acfc-97f2cf0fa345` → `npx wrangler@4.150.0 rollback 465363bc-bc0d-4261-acfc-97f2cf0fa345 --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-popupconfirm-1203-src` |
| **PROD Worker** `isolutions-pakistan-test` | **`3c42ba71-c09d-4f63-8f94-fde32176ac1d`** — entry `index-C_SKIppq.js`, `AdminApp-Cocvp1BA.js`, `AdminApp-CasgmWA6.css` (served byte-identical) | `968e1073-603e-44ae-a9db-b62fa9e9200b` → `npx wrangler@4.150.0 rollback 968e1073-603e-44ae-a9db-b62fa9e9200b` from `E:\iso-export-popupconfirm-1203-src` |
| **Edge `cloudinary-delete-media` DEV** | **v8** (`verify_jwt` false, as before) | v7 = baseline code: redeploy from `E:\iso-export-popupconfirm-1203-src` with `npx supabase@3.4.0 functions deploy cloudinary-delete-media --remote=acwatgxkcyrdxpcljxjb --no-verify-jwt --use-api --yes` |
| **Edge `cloudinary-delete-media` PROD** | **v5** (`verify_jwt` true, as before) | v4 = baseline code: redeploy from `E:\iso-export-popupconfirm-1203-src` with `npx supabase@3.4.0 functions deploy cloudinary-delete-media --remote=nlxfwppywxumymbjkvwt --use-api --yes` |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-imagehide-1203-src`** = `E:\iso-export-popupconfirm-1203-src` + exactly the five files above (`diff -rq` VERIFIED). node_modules junction as before.
- **Guards (VERIFIED):** DEV build → DEV guard OK, PROD guard exit 1; PROD build → PROD guard OK, DEV guard exit 1. PROD build vs previous: only `AdminApp` JS (469,268 → 471,839) and CSS (146,175 → 146,329) changed size.
- **Live checks:** PROD `/`, `/shop`, `/checkout`, `/product/apple-iphone-18-pro-max`, `/admin/login`, `/staff` 200; PROD `search_public_catalog` returns media; anon `product_media` read 200. DEV 200 with Basic Auth, 401 without.

### 3. Database (VERIFIED 2026-12-03)
- **DEV = PROD = 85 applied**, last `202612030001_product_media_hide_show` (applied with `db query -f … --yes` + `migration repair --status applied 202612030001`; never `db push`). `202611270001_stock_list_mappings.sql` is still untracked and never applied.
- **Fingerprints identical before/after:** PROD 1,717 media, 372 primaries, 124 colour links (md5 `f1eb2780…`), media md5 `4579c56f…`, 5 orders. DEV 227 media, 85 primaries, 8 colour links, 9 orders.
- **DB rollback (if ever needed):** re-run the previous definitions of the seven functions (from `pg_get_functiondef` or their last migrations), restore the old `public_read_published_real_media` (without `not is_hidden`), drop trigger `product_media_guard_last_visible`, functions `guard_last_visible_media_delete` and `product_media_delete_blocker`, and constraint `product_media_primary_visible`. The `is_hidden` column can stay (additive) — un-hide images first if the old functions are restored. Roll back the Edge Functions **before** dropping `product_media_delete_blocker`.

### 4. Git (VERIFIED)
- Code commit **`5c41875`** = PROD (`git --work-tree=E:\iso-export-imagehide-1203-src diff --ignore-cr-at-eol --stat 5c41875 -- . ':!*.md'` empty); the docs commit with this section sits on top; branch pushed (no force). Protected uncommitted entries: **40**.

### 5. NEXT PENDING TASK (needs its own Owner approval; not started)
3. **Resume Digital Marketing** — Privacy Policy update → Google Consent Mode v2 → GTM + GA4 (details in §8 of the consolidated section). Tasks 1 (Promotional Popup) and 2 (Image Hide/Show) are DONE.

### 6. Fresh-session start (read-only)
`git log --oneline -3` (docs commit on `5c41875`), `git status --porcelain | wc -l` (**40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-imagehide-1203-src` (`3c42ba71…`) and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (`0d50d46e…`), `npx supabase@3.4.0 migration list --remote=<ref>` (85 each), `functions list --remote=<ref>` (delete-media DEV v8 / PROD v5). Stop and report any difference.

## ★★★★★★★★★★ 2026-12-03 CHECKPOINT — TASK 01 PROMOTIONAL POPUP CANCEL/CONFIRM DIALOG LIVE ON DEV + PROD — AUTHORITATIVE FOR DEPLOYS, GIT, RELEASE BASELINE AND PENDING TASKS (supersedes §2, §5, §8 and §11 of the 2026-12-03 consolidated section below; every other part of that section remains current)

> Labels as below (**VERIFIED** / **OWNER-REPORTED** / **UNVERIFIED**). No database write, no migration, no change to the live popup setting.

### 1. Release (VERIFIED) — Task 01 Promotional Popup typed-confirmation removal
- Admin → Marketing → Promotional popup: the **`SAVE POPUP` typed confirmation is removed**. **Save** now opens the shared Cancel / Confirm dialog (same `bulk-images-dialog` pattern as Add Product and Catalog Bulk Publish): red **PRODUCTION** banner on Production, text states whether the popup will be ON or OFF, buttons **Cancel** / **Confirm & Save**.
- Cancel closes the dialog and changes nothing (form edits stay). Confirm is protected against duplicate submissions (in-flight ref + both buttons disabled, "Saving…"); the dialog closes when the save finishes.
- Unchanged: Owner-only access (client message + server check), every save blocker (validation, browser-only image, unchanged setting), image upload, destination link, ON/OFF, desktop/mobile preview, homepage preview, save RPC.
- File: `src/admin/PromoPopupSetting.tsx` only (commit `8b40c00`).
- Checks: `tsc` clean; localhost harness with mocked database (Development + Production labels): no typed field; unchanged → Save disabled; ON → dialog with PRODUCTION banner; Cancel → 0 saves; double-click Confirm → exactly 1 save; success message + "Live now: ON"; non-Owner → Save disabled. **Owner QA on DEV/PROD — UNVERIFIED.**

### 2. Current deployments (VERIFIED 2026-12-03)
| Target | Live version | Rollback reference |
|---|---|---|
| **DEV** `isolutions-pakistan-dev` (`--config deploy/cloudflare-dev/wrangler.dev.jsonc`) | **`465363bc-bc0d-4261-acfc-97f2cf0fa345`** — entry `index-st2SvHqF.js`, `AdminApp-CU78tPdk.js` served byte-identical to the export build | `c627edd9-2b5b-4175-9102-80dd92221794` (cookie consent) → `npx wrangler@4.150.0 rollback c627edd9-2b5b-4175-9102-80dd92221794 --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-cookieconsent-1203-src` |
| **PROD** `isolutions-pakistan-test` | **`968e1073-603e-44ae-a9db-b62fa9e9200b`** — entry **`index-BvVu540u.js`**, **`AdminApp-D8OJ8JBj.js`** (both VERIFIED served byte-identical), CSS `index-D6o3STb1.css` unchanged | `b3e6b78d-cedd-40d2-a087-f181d38afd91` (cookie consent) → `npx wrangler@4.150.0 rollback b3e6b78d-cedd-40d2-a087-f181d38afd91` from `E:\iso-export-cookieconsent-1203-src` |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-popupconfirm-1203-src`** = `E:\iso-export-cookieconsent-1203-src` + exactly `src/admin/PromoPopupSetting.tsx` (`diff -rq` VERIFIED). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules`. Its `dist/` = the PROD build. Previous baselines kept for rollback.
- **Guards (VERIFIED):** DEV build → DEV guard OK (`acwatgxkcyrdxpcljxjb`), PROD guard exit 1; PROD build → PROD guard OK (`nlxfwppywxumymbjkvwt`), DEV guard exit 1.
- **PROD build vs previous live dist:** only `AdminApp` changed size (468,488 → 469,268 bytes); entry JS 1,102,758 bytes and all other chunks identical in size (hash renames only).
- **Live checks:** DEV `/`, `/admin/login`, `/admin/marketing/popup` 200 with Basic Auth, 401 without; served AdminApp contains "Confirm & Save" and no "SAVE POPUP". PROD `/`, `/shop`, `/checkout`, `/admin/login`, `/staff` 200; served AdminApp contains "Confirm & Save", no "SAVE POPUP". Live popup setting not touched.

### 3. Git (VERIFIED 2026-12-03)
- Code commit **`8b40c00`** (1 file) = PROD: `git --work-tree=E:\iso-export-popupconfirm-1203-src diff --ignore-cr-at-eol --stat 8b40c00 -- . ':!*.md'` = **empty**. The docs commit containing this section sits on top; branch `feature/checkout-orders-shipping` pushed (no force push).
- Protected uncommitted entries: **40** (unchanged list, §6 below).

### 4. NEXT PENDING TASKS — in this order (none started; each needs its own Owner approval)
1. ~~Promotional Popup Cancel/Confirm~~ — **DONE** (this checkpoint).
2. **Product Images** — add **Hide / Show** for product images **without deleting** any image.
3. **Resume Digital Marketing** — Privacy Policy update → Google Consent Mode v2 → GTM + GA4 (details in §8 below).

### 5. Fresh-session start (read-only)
`git log --oneline -3` (expect the docs commit on `8b40c00`), `git status --porcelain | wc -l` (expect **40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-popupconfirm-1203-src` (expect `968e1073…`), and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (expect `465363bc…`). Stop and report on any difference. Then wait for the Owner to approve Task 02.

## ★★★★★★★★★ 2026-12-03 CONSOLIDATED PROJECT STATUS — COOKIE CONSENT BANNER LIVE ON DEV + PROD — AUTHORITATIVE FOR EVERYTHING (code, deploys, Git, migrations, protected work, pending tasks, rules). Older sections below are history; where they differ, THIS section wins.

> Written for a completely fresh GPT or Claude session with **no conversation history**. Labels: **VERIFIED** = checked by Claude on the date given (Git, Wrangler, curl against the live sites, build guards, tests, or read-only SQL); **OWNER-REPORTED** = told by the Owner, not independently checked; **UNVERIFIED** = not checked by anyone yet. On 2026-12-02 and 2026-12-03 Claude made **no database write and no migration**; the only database access was a read-only SELECT of `product_variants.color_finish` through the public storefront key.

### 0. Project and roles
- **iSolutions Pakistan** — e-commerce storefront + Admin for mobile phones, tablets/MacBooks/gaming, mobile accessories and home gadgets (Pakistan; PKR). Stack: React + Vite + TypeScript; Supabase PostgreSQL + Auth with RLS and security-definer RPCs; Supabase Edge Functions for signed Cloudinary operations; Cloudinary media; hosting on **Cloudflare Workers** (DEV and PROD). Firebase Hosting is no longer a deploy target.
- **Owner = Muhammad Junaid** (final decision-maker). **GPT** = Product Manager / Solution Architect / UX Strategist / QA Lead. **Claude Code** = implementation engineer. Standing operating agreement: `AGENTS.md`.
- Working branch **`feature/checkout-orders-shipping`** (pushed to `origin`); `master` is the main branch; no PR open (none requested).

### 1. Latest releases (VERIFIED)
**2026-12-03 — Cookie Consent Banner (Task M01)** — storefront only, free, no third-party code:
- **Banner** (bottom, non-modal region "We value your privacy") on every storefront page until the visitor chooses: **Reject All**, **Manage Preferences**, **Accept All**. Reject All and Accept All share one style (equal prominence, orange `#F0643A`); Manage Preferences is the same size, outlined. Links to the existing `/privacy-policy` (policy text NOT changed).
- **Categories:** Essential (always on, switch locked), Analytics and Marketing (**denied by default**; on only after Accept All or an explicit toggle + Save Preferences).
- **Preferences dialog** (native `<dialog>` with `showModal`: focus moves in, Escape/backdrop/X close, focus returns to the opener): three switches (`role="switch"` checkboxes), buttons Reject All / Save Preferences / Accept All.
- **Persistence:** `localStorage` key **`isp.cookieConsent.v1`** = `{version:1, essential:true, analytics, marketing, updatedAt}`; malformed or other-version values = no choice (banner shows again); if storage is blocked the choice applies to the current page only (no error).
- **Change / withdraw:** footer → Policies → **Cookie Settings** (a button styled like the policy links) reopens the dialog pre-filled with the saved choice; Reject All withdraws.
- **Scope:** rendered by the storefront `Layout` (`<CookieConsent />` after `<Footer />`); `isStorefrontPath` excludes `/admin*`, `/staff*`, `/vendor*`; Admin and Staff entry points (`src/App.tsx`) are untouched.
- **No tracking:** no GTM, GA4, gtag, Meta Pixel or Clarity code; no `dataLayer`; no cookies set (VERIFIED in the browser and by scanning the live PROD entry). Integration hooks for the future, separately approved marketing phase: `readCookieConsent()`, `consentModeState()` (Google Consent Mode v2 keys `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`; denied when no choice), window events `isp:cookie-consent-change` (after every save) and `isp:cookie-consent-open` (`openCookieSettings()`).
- **Layout safety:** while the banner is open the body gets a bottom padding equal to the banner height (`--cookie-banner-offset`, ResizeObserver), so no content (incl. checkout Place Order) is hidden; z-index 250 (above the WhatsApp button 180, below the Promotional Popup 2100).
- **Files (commit `14542a3`):** `src/CookieConsent.tsx`, `src/cookieConsent.css`, `src/lib/cookieConsent.ts`, `scripts/cookieConsent.test.mjs` (new) and `src/StorefrontApp.tsx` (+4 lines: two imports, footer button, Layout mount).
- **Checks (localhost, DEV data):** 6/6 new tests; `tsc` and eslint clean for the new files; desktop, iPhone 375×812 and Android 412×915 (Android UA) — layout, no horizontal overflow, Manage → toggle → Save stored, persisted across navigation, footer reopen pre-filled, withdraw, Accept All; Add to Cart worked with the banner open; checkout Place Order reachable and clickable (no order submitted); no banner on `/admin/login` or `/staff`; no console errors. **Owner visual QA on DEV/PROD — UNVERIFIED.**

**2026-12-02 — PDP colour swatch mapping** (`src/lib/colourSwatches.ts`, display only; commit `bdf4329`): Burgundy `#800020`, Glacier / Glacier Blue `#C9DDE8` (whole-name only), Skyblue = Sky Blue, Dark Grey `#4A4D52`, Titanium Grey metallic; Apple/Samsung marketing names (Deep Blue, Cosmic Orange, Mist Blue, Sierra Blue, Alpine Green, Deep Purple, Pacific Blue, Midnight Green, (PRODUCT)RED, Marble Grey, Amber Yellow, Light Grey, Titanium Silverblue/Violet/Yellow/Green); 20 colour words (burgundy, maroon, wine, crimson, magenta, plum, sage, turquoise, ultramarine, ivory, pearl, sand, desert, khaki, tan, mocha, coffee, chocolate, amber, mustard, lemon); spaces-removed matching; aliases Lavendar/Voilet/Golden; ambiguous standalone names (Mist, Frost, Aurora, Nebula, Haze, Dawn, Twilight, Phantom) stay striped. Every named PROD colour maps (VERIFIED read-only). Owner visual QA — UNVERIFIED.

### 2. Current deployments (VERIFIED 2026-12-03)
| Target | Worker | Live version | Rollback reference |
|---|---|---|---|
| **DEV** https://dev.isolutionspakistan.com (Basic Auth, noindex) | `isolutions-pakistan-dev` (config `deploy/cloudflare-dev/wrangler.dev.jsonc` + `dev-worker.js`) | **`c627edd9-2b5b-4175-9102-80dd92221794`** — entry `index-B0xgxzTI.js` (byte-identical to the export build) | `4e9d937d-3496-4bec-a315-4ec99dde7177` (colour swatches) → `npx wrangler@4.150.0 rollback 4e9d937d-3496-4bec-a315-4ec99dde7177 --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-swatches-1202-src`. Older: `6f8cc896…` (mega menu) |
| **PROD** https://isolutionspakistan.com | `isolutions-pakistan-test` (config `wrangler.jsonc` in the export) | **`b3e6b78d-cedd-40d2-a087-f181d38afd91`** — entry **`index-BN_iLU_i.js`**, CSS `index-D6o3STb1.css` (VERIFIED served live, byte-identical) | `c9bce5db-18da-4b21-aaef-40fb2cc5b059` (colour swatches) → `npx wrangler@4.150.0 rollback c9bce5db-18da-4b21-aaef-40fb2cc5b059` from `E:\iso-export-swatches-1202-src`. Older: `5086835e…` (mega menu), `112f0ecc…` (Orders Trash) |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-cookieconsent-1203-src`** = `E:\iso-export-swatches-1202-src` + exactly the five files above (`diff -rq` VERIFIED). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules` (do not delete that folder). Its `dist/` = the PROD build. Previous baselines kept unchanged for rollback: `E:\iso-export-swatches-1202-src` (2026-12-02), `E:\iso-export-megamenu-1130-src` (2026-11-30).
- **Build guards (VERIFIED 2026-12-03):** DEV build (`.env.local` copied in → `npm run build:dev` → removed) → `GCLOUD_PROJECT=isolutions-development-cb1ea node scripts/check-hosting-environment.mjs` OK (`acwatgxkcyrdxpcljxjb`), PROD guard exit 1. PROD build (`npm run build:prod`, `.env.production.local`, no `.env.local`) → PROD guard OK (`nlxfwppywxumymbjkvwt`), DEV guard exit 1. No tracking strings in either bundle.
- **PROD build comparison vs previous live dist:** entry JS 1,095,674 → 1,102,758 bytes and main CSS 293,122 → 298,656 bytes (cookie consent); AdminApp, PromoPopup, StaffApp, catalogWorkbook, promoPopup, refresh-cw renamed with identical sizes (entry-hash import only).
- **Live checks:** PROD `/`, `/shop`, `/checkout`, `/privacy-policy`, `/product/apple-iphone-18-pro-max`, `/admin/login`, `/staff` all 200; DEV 200 with Basic Auth, 401 without.
- No migration in either release; rollback needs no DB action.

### 3. Hosting architecture and deploy method
| Item | Value |
|---|---|
| PROD | Cloudflare Worker `isolutions-pakistan-test` serving `isolutionspakistan.com` (`www` → root 301). Static SPA assets + robots.txt + sitemap.xml. Supabase PROD `nlxfwppywxumymbjkvwt` |
| DEV | Cloudflare Worker `isolutions-pakistan-dev` on `dev.isolutionspakistan.com`; no workers.dev / preview URLs; Basic Auth (Worker secrets `DEV_ACCESS_USER` / `DEV_ACCESS_PASSWORD`, fail closed); credential only in the git-ignored `E:\iSolutions Pakistan-Website\.dev-access.local` — never print it. noindex headers + robots `Disallow: /`. Supabase DEV `acwatgxkcyrdxpcljxjb` |
| Firebase DEV | `isolutions-development-cb1ea.web.app` kept unchanged and unused (storage quota full). Owner decision pending |
| Deploy method | 1) `wrangler deployments status` for both Workers → record as rollback. 2) robocopy the current baseline to a new `E:\iso-export-<name>-<date>-src` excluding `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`; add the node_modules junction; copy ONLY the approved files; `diff -rq` against the baseline. 3) DEV build + both guards → `npx wrangler@4.150.0 deploy --config deploy/cloudflare-dev/wrangler.dev.jsonc` → verify. 4) delete `dist` → `npm run build:prod` + both guards + chunk comparison → `npx wrangler@4.150.0 deploy` → verify the served entry is byte-identical. **Never deploy the working tree.** |
| Tools | `wrangler@4.150.0`, `supabase@3.4.0` (CLI linked to PROD — always pass `--remote=<ref>`; `--read-only` for reads) |

### 4. Database and migrations (unchanged since 2026-11-30)
- DEV = PROD = **84 applied**, last `202611300001_order_trash`. `supabase/migrations/202611270001_stock_list_mappings.sql` is untracked, unused and never applied — **never run plain `supabase db push`** while it exists; apply any future single migration with `db query --remote=<ref> -f <file> --yes` + `migration repair --status applied <version> --remote=<ref> --yes` (Owner approval per environment).
- Last read-only counts (2026-11-30): PROD 406 products (348 published), 5 orders (2 Cancelled + Trash, 3 Active), `order_deletion_log` 0. DEV 164 products (10 published), 9 orders.

### 5. Git (VERIFIED 2026-12-03)
- Branch `feature/checkout-orders-shipping` pushed (no force push). Code commit **`14542a3`** (cookie consent, 5 files) = PROD: `git --work-tree=E:\iso-export-cookieconsent-1203-src diff --ignore-cr-at-eol --stat 14542a3 -- . ':!*.md'` = **empty**. The docs commit containing this section sits on top.
- Recent history: `14542a3` cookie consent code · `abf4b10` docs 2026-12-02 · `bdf4329` colour swatch code · `f463bbe` docs 2026-11-30 · `8bb615b` mega menu code · `d155770` Orders Trash code.

### 6. Protected uncommitted work — 40 `git status` entries (VERIFIED 2026-12-03; never commit, modify or delete without Owner approval of that specific work)
- **4 modified:** `src/admin/AdminApp.tsx` (undeployed `/admin/specs-images` route hunk), `src/lib/stockListDelta.ts` (**HOLD** colour aliases), `scripts/androidSmartStockUpdate.test.mjs` (HOLD alias tests), `scripts/specificationBulkUpload.test.mjs` (hunk).
- **36 untracked:** `src/lib/colourAliases.ts` (**HOLD**); official-source tooling (`scripts/fetch-official-sources.mjs`, `scripts/official{BatchPreview,BatchRefinement,OwnerDecisions,SourceMapping}.test.mjs`, `src/admin/Official{BatchPreview,OwnerDecisions,SpecsImages}.tsx`, `src/lib/official{BatchPreview,ImageCandidates,OwnerDecisions,SourceMapping,SourceMappingDb,SourceReaders,SpecPreview}.ts`, `src/data/officialSourceSnapshots.json`); Realme C75x tools (`scripts/fetch-realme-c75x-specs.mjs`, `scripts/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.test.mjs`, `src/admin/RealmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.tsx`, `src/lib/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.ts`, `src/data/realmeC75xOfficialSpecs.json`); `src/lib/robotsTxt.ts`; `experimental/`; `audit-reports/` (never commit); `supabase/migrations/202611270001_stock_list_mappings.sql` (unused); **`bundle_offers_catalogue.csv`** (product/price/stock export created 2026-11-30 01:08 — the reason the count went 39 → 40 on 2026-12-02; never commit; keep/delete = Owner decision).
- Git-ignored (never commit): `.env.local`, `.env.production.local`, `.dev-access.local`, `.claude/launch.json`, `dist/`.

### 7. Completed features (live on DEV + PROD)
- **2026-12-03** Cookie Consent Banner + footer Cookie Settings (§1). **2026-12-02** PDP colour swatch mapping (§1). **2026-11-30** Mobile Phones mega menu in the four-column Home Gadgets layout with responsive height. **2026-11-29** Orders Trash / Restore / Owner-only Permanent Delete + bulk order actions (migration `202611300001`); Add Product + Catalog Bulk Publish Cancel/Confirm dialogs; PDP circular colour swatches; dynamic Mobile Phones brands. **2026-11-28** Quick Stock Edit, colour/storage dropdowns, Add Product layout, Shop listing layout. **Earlier:** Checkout & Orders (server-priced `create_storefront_order`, COD + Bank Transfer; shipping < Rs 10,000 Standard Rs 200 / Fast Rs 400, ≥ Rs 10,000 Standard free / Fast Rs 200; mobile phones Karachi-only, gadgets/accessories nationwide, any cart with a Karachi-only phone becomes Karachi-only — **locked**), Admin Orders, Staff Orders, Spec Upload, Descriptions upload, Homepage Banner / Bundle Offers editors, Promotional Popup, PDP canvas, Cloudinary media pipeline.
- **PROD catalogue:** final plan executed 2026-11-29 (details in the ★★★★ catalogue section below); 10 variant hides deferred by the Owner; blank tablet warranty accepted.
- **Five PROD test orders:** OWNER-REPORTED as Owner test orders; VERIFIED 2026-11-30: 2 Cancelled + Trash, 3 Active, 0 permanently deleted. Finishing the cleanup is an Owner action (Claude does nothing without explicit instruction).
- **Permanently retired modules (never reopen):** Android List Formatter · Android Stock Update · iPhone Stock · Gadgets Stock · Tablets & MacBooks Stock · Bulk Subcategories · Bulk Import · Catalog Readiness · LiveVariantEditor · live-source `/admin/specs-images`.

### 8. NEXT PENDING TASKS — in this exact order (Owner-recorded 2026-12-03; none started; each needs its own Owner approval)
1. **Promotional Popup** — remove the **SAVE POPUP** typed confirmation and use the same Cancel / Confirm dialog pattern as Add Product and Catalog Bulk Publish.
2. **Product Images** — add **Hide / Show** for product images **without deleting** any image (hidden images stay stored and can be shown again).
3. **Resume Digital Marketing** — first the **Privacy Policy** update (cookies, analytics, marketing, consent; `/privacy-policy` currently does not mention them), then **Google Consent Mode v2** wired to the stored consent (`consentModeState()` / `isp:cookie-consent-change`), then **GTM + GA4** integration (GTM `GTM-59XZD4R2`, GA4 `G-C3Z346B0ND`; PROD-only loader, never on `/admin`/`/staff`, page views first — see §4K of `PROJECT_HANDOVER.md` for risks: duplicate `purchase`, no PII in `dataLayer`, `/shop?q=`). Meta Pixel + Microsoft Clarity remain later, separately approved steps.

### 9. Other open items (not tasks; Owner QA / decisions)
- **Owner QA — UNVERIFIED:** Cookie Consent Banner, colour swatches, Mobile Phones mega menu, Orders Trash/Restore/Delete + bulk actions on PROD, 4-UI release, Spec Upload / Descriptions real use, first PROD use of Homepage Banner / Bundle Offers editors.
- **Owner actions/decisions:** finish the five-test-order cleanup; the 10 deferred hides; `bundle_offers_catalogue.csv` keep/delete; delete `202611270001`; HOLD colour-alias work; Firebase DEV site; optional Cloudflare Access for DEV; Gaming category mapping; Android audit follow-up (`audit-reports/`); Variants & Pricing tidy-on-save; global image rule (official primary + actual secondary) — not implemented.
- **Still unauthorised:** customer accounts, card/installment gateways, promotions engine beyond current coupons, further commerce phases.
- **Known limitations:** full test suite has **4 pre-existing failures** (`mobilePhoneBrands.test.mjs` ×2 since the 2026-11-30 mega menu, `pdpSpecifications.test.mjs:52`, `phase4.test.mjs:163`) — they fail identically on the untouched release export; Mobile Phones panel max-height offset estimated (150 px); Quick Stock Edit loads ≤ 60 products; 4 pre-existing ESLint hook warnings in `StorefrontApp.tsx`; the cookie banner covers the WhatsApp button while open (by design, z-index).

### 10. Working rules for GPT and Claude
- Every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs **explicit Owner approval** for that action and environment; **DEV first, then PROD**; never transfer DEV test data to PROD.
- Deploy only from an isolated export (baseline §2), never the working tree; run both hosting guards on every build; record the previous Worker version as rollback before deploying.
- Never expose or request service-role keys, DB passwords, Cloudinary secrets or the DEV access credential; `.env.local` stays untracked.
- Do not introduce OpenNext or Vercel hosting; Firebase is not a deploy target.
- No tracking activation (GTM, GA4, Meta Pixel, Clarity) until the Privacy Policy and Consent Mode v2 steps of task 3 are approved and done.
- Preserve the Owner-approved storefront; never inherit code from an older iSolutions project; never restore retired modules; never commit HOLD/audit/protected work.
- The Owner performs functional QA personally; never report Owner QA as PASS until the Owner says so; label VERIFIED / OWNER-REPORTED / UNVERIFIED.
- Update **all four** handover docs (`CLAUDE_HANDOFF.md`, `GPT_ANALYZER_HANDOFF.md`, `GPT_PROJECT_BRIEF.md`, `PROJECT_HANDOVER.md`) after every rollout; handover docs are the source of truth (memory notes are never authoritative).

### 11. Fresh-session start (read-only)
`git log --oneline -3` (expect the docs commit on `14542a3`), `git status --porcelain | wc -l` (expect **40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-cookieconsent-1203-src` (expect `b3e6b78d…`), and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (expect `c627edd9…`). Stop and report on any difference. Then wait for the Owner to approve task 1 of §8.

## ★★★★★★★★ 2026-12-02 CHECKPOINT — PDP COLOUR SWATCH MAPPING LIVE ON DEV + PROD — HISTORICAL (superseded by the 2026-12-03 consolidated section above; originally superseded §1, §2, §8, §9 count and the fresh-session start of the 2026-11-30 section; every other part of that section remains current)

> Written for a fresh GPT or Claude session. Labels as in the 2026-11-30 section (**VERIFIED** / **OWNER-REPORTED** / **UNVERIFIED**). On 2026-12-02 Claude made **no database write and no migration**; the only database access was a read-only SELECT of `product_variants.color_finish` through the public storefront key (PROD and DEV).

### 1. Released 2026-12-02 (VERIFIED)
**PDP colour swatch mapping** (`src/lib/colourSwatches.ts`, display only — stored colour names are never changed):
- **PROD names that showed the striped fallback:** Burgundy `#800020`, Glacier `#C9DDE8` (also "Glacier Blue"; whole-name match only, so "Glacier White" still resolves to white), Skyblue → existing Sky Blue mapping.
- **Corrected:** Dark Grey / Dark Gray `#4A4D52` (was the plain grey), Titanium Grey / Gray metallic grey gradient (`#6B6E72` → `#9A9DA1`).
- **Added names:** Deep Blue, Cosmic Orange, Mist Blue, Sierra Blue, Alpine Green, Deep Purple, Pacific Blue, Midnight Green, (PRODUCT)RED, Marble Grey, Amber Yellow, Light Grey, Titanium Silverblue / Violet / Yellow / Green.
- **Added colour words:** burgundy, maroon, wine, crimson, magenta, plum, sage, turquoise, ultramarine, ivory, pearl, sand, desert, khaki, tan, mocha, coffee, chocolate, amber, mustard, lemon.
- **Matching:** case/punctuation-insensitive (unchanged); whole names also match with spaces removed ("Skyblue" = "Sky Blue"); spelling aliases Lavendar, Voilet, Golden.
- **Unchanged:** all existing mappings, circular swatch design, selection and out-of-stock behaviour; striped fallback for unknown names. Ambiguous standalone names (Mist, Frost, Aurora, Nebula, Haze, Dawn, Twilight, Phantom) deliberately stay striped.
- **Coverage:** every named colour stored in PROD (38 distinct names among 595 visible variants) now maps to a swatch; the 213 accessory variants with no colour show no swatch row (unchanged).
- **Checks:** `colourSwatches` + `colourChoices` tests 14/14 pass (new tests included); `tsc` clean; localhost PDP (DEV data, Apple iPhone 18 Pro Max): Burgundy swatch `rgb(128,0,32)`, Natural / Icyblue unchanged, selection works, no console errors. Glacier, Skyblue, Dark Grey and Titanium Grey exist only in PROD → verified at function level only. **Owner visual QA on DEV/PROD — UNVERIFIED.**

### 2. Current deployments (VERIFIED 2026-12-02)
| Target | Worker | Live version | Rollback reference |
|---|---|---|---|
| **DEV** https://dev.isolutionspakistan.com | `isolutions-pakistan-dev` (`deploy/cloudflare-dev/wrangler.dev.jsonc`) | **`4e9d937d-3496-4bec-a315-4ec99dde7177`** | `6f8cc896-db77-4902-a7a7-30fccde7cbff` → `npx wrangler@4.150.0 rollback 6f8cc896-db77-4902-a7a7-30fccde7cbff --config deploy/cloudflare-dev/wrangler.dev.jsonc` from `E:\iso-export-megamenu-1130-src` |
| **PROD** https://isolutionspakistan.com | `isolutions-pakistan-test` (`wrangler.jsonc`) | **`c9bce5db-18da-4b21-aaef-40fb2cc5b059`** — entry **`index-BKGXqbdw.js`** (VERIFIED served live, byte-identical to the export build) | `5086835e-714d-4fac-b66c-474ead29b654` → `npx wrangler@4.150.0 rollback 5086835e-714d-4fac-b66c-474ead29b654` from `E:\iso-export-megamenu-1130-src`. Older: `112f0ecc…` (Orders Trash) |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-swatches-1202-src`** = `E:\iso-export-megamenu-1130-src` (robocopy excluding node_modules, dist, .wrangler, .firebase, *.tsbuildinfo, .env.local) + exactly `src/lib/colourSwatches.ts` and `scripts/colourSwatches.test.mjs` (`diff -rq` VERIFIED: only those two differ). `node_modules` = junction to `E:\iso-export-s26fe-final-1124-src\node_modules` (do not delete that folder). Its `dist/` = the PROD build. The previous baseline `E:\iso-export-megamenu-1130-src` is kept unchanged for rollback.
- **Build guards (VERIFIED):** DEV build (`.env.local` copied in → `npm run build:dev` → removed) → DEV guard OK (`acwatgxkcyrdxpcljxjb`), PROD guard exit 1. PROD build (`npm run build:prod`, no `.env.local`) → PROD guard OK (`nlxfwppywxumymbjkvwt`), DEV guard exit 1.
- **PROD chunk comparison vs previous live dist:** only the entry changed (1,094,231 → 1,095,674 bytes); AdminApp, PromoPopup, StaffApp, catalogWorkbook, promoPopup, refresh-cw renamed with identical sizes (entry-hash import only); CSS byte-identical.
- **Live checks:** DEV `/` and `/product/apple-iphone-18-pro-max` 200 with Basic Auth, 401 without; entry byte-identical. PROD `/`, `/shop`, `/product/apple-iphone-18-pro-max`, `/admin/login` 200.
- No migration; rollback needs no DB action.

### 3. Git (VERIFIED 2026-12-02)
- Branch **`feature/checkout-orders-shipping`**, pushed to `origin` (no force push). Code commit **`bdf4329`** = exactly `src/lib/colourSwatches.ts` + `scripts/colourSwatches.test.mjs` = PROD. The docs commit containing this section sits on top. Previous: `f463bbe` (docs), `8bb615b` (mega menu code).
- Check: `git --work-tree=E:\iso-export-swatches-1202-src diff --ignore-cr-at-eol --stat bdf4329 -- . ':!*.md'` should be empty (Git = PROD).

### 4. Database
- Unchanged: DEV = PROD = 84 applied migrations, last `202611300001_order_trash`; `202611270001_stock_list_mappings.sql` still untracked and never applied (never run plain `db push`).

### 5. Protected uncommitted work — now 40 `git status` entries (VERIFIED 2026-12-02)
- **39 → 40 explained (nothing modified or deleted):** the 39 entries listed in §9 of the 2026-11-30 section are unchanged, plus **`bundle_offers_catalogue.csv`** (untracked, repository root, 25,665 bytes, 255 lines, created 2026-11-30 01:08 — after the 2026-11-30 docs commit at 00:40, so it was never counted). It is a product/variant/price/stock export (contains cost and selling prices) — **never commit**; keeping or deleting it is an Owner decision.
- Exact set: 4 modified (`src/admin/AdminApp.tsx`, `src/lib/stockListDelta.ts`, `scripts/androidSmartStockUpdate.test.mjs`, `scripts/specificationBulkUpload.test.mjs`) + 36 untracked (the 35 listed before + `bundle_offers_catalogue.csv`). HOLD files (`colourAliases.ts`, `stockListDelta.ts`) untouched.

### 6. Pending (additions to the 2026-11-30 §11 list)
- Owner visual QA of the new swatches on DEV/PROD (UNVERIFIED).
- Owner decision: `bundle_offers_catalogue.csv` (keep untracked / delete).

### 7. Fresh-session start (read-only) — replaces the 2026-11-30 version
`git log --oneline -3` (expect the docs commit on `bdf4329`), `git status --porcelain | wc -l` (expect **40**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-swatches-1202-src` (expect `c9bce5db…`), and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (expect `4e9d937d…`). Stop and report on any difference.

## ★★★★★★★ 2026-11-30 CONSOLIDATED PROJECT STATUS — MOBILE PHONES MEGA MENU LIVE ON DEV + PROD — AUTHORITATIVE FOR EVERYTHING (code, deploys, Git, migrations, catalogue summary, open items, rules). Older sections below are history; where they differ, THIS section wins.

> Written for a completely fresh GPT or Claude session with **no conversation history**. Labels: **VERIFIED** = checked by Claude on the date given (Git, Wrangler, read-only SQL `npx supabase@3.4.0 db query --read-only`, or build guards); **OWNER-REPORTED** = told by the Owner, not independently checked; **UNVERIFIED** = not checked by anyone yet. On 2026-11-30 Claude made no database write and no migration; only read-only SQL was run.

### 0. Project and roles
- **iSolutions Pakistan** — e-commerce storefront + Admin for mobile phones, tablets/MacBooks/gaming, mobile accessories and home gadgets (Pakistan; PKR). Stack: React + Vite + TypeScript; Supabase PostgreSQL + Auth with RLS and security-definer RPCs; Supabase Edge Functions for signed Cloudinary operations; Cloudinary media; hosting on **Cloudflare Workers** (DEV and PROD).
- **Owner = Muhammad Junaid** (final decision-maker). **GPT** = Product Manager / Solution Architect / UX Strategist / QA Lead (reviews docs, writes Claude prompts only when the Owner asks). **Claude Code** = implementation engineer for this phase (Codex previously). See `AGENTS.md` for the standing operating agreement.

### 1. Latest release — 2026-11-30 (VERIFIED)
**Mobile Phones mega menu (desktop)** now matches the Home Gadgets mega menu:
- Dynamic brands (unchanged loading: brands of PUBLISHED Mobile Phones via `search_public_catalog` / `fetchAllPublicCatalog`, public-taxonomy filtered, de-duplicated, configured order then A–Z, cached 30 min in `sessionStorage` `isp.mobilePhoneMenuBrands.v1`) are rendered with the same `groups` markup as Home Gadgets → **four even columns** (row-major), same typography (Manrope 16 px / 400, grey `#808080`, orange `#F0643A` hover), gaps `38px 42px`, 24 px top padding, **300 × 200 promo image right-aligned**. The redundant "Mobile Phones" heading and the old ≤7-per-column flow are removed. Links unchanged (`brand.href`).
- **Responsive height:** Mobile Phones panel only — `height:auto; min-height:380px; max-height:calc(100vh - 150px); overflow-y:auto; overscroll-behavior:contain` (inner `min-height:308px` keeps the promo vertically centred). Long lists scroll inside the panel. The 150 px offset is an estimate of ticker + navbar height (not measured).
- **Not changed:** Home Gadgets and every other menu (they keep the fixed 380 px), the mobile drawer (its brand list code is untouched), brand loading.
- Files: `src/StorefrontApp.tsx` (Mobile Phones `NavbarMegaMenu` props only), `src/styles.css` (new rules scoped by `[aria-label="Mobile Phones collections"]`).
- Checks: computed styles compared with Home Gadgets on localhost at 1440 px (identical columns, gap, font, colour, padding, promo size/alignment); no console errors. **Owner visual QA on DEV/PROD — UNVERIFIED** (no further QA requested). With PROD's 17 brands the menu shows 5 rows (fits without scroll — calculated, not viewed).

### 2. Current deployments (VERIFIED 2026-11-30)
| Target | Worker | Live version | Rollback reference |
|---|---|---|---|
| **DEV** https://dev.isolutionspakistan.com (Basic Auth, noindex) | `isolutions-pakistan-dev` (config `deploy/cloudflare-dev/wrangler.dev.jsonc` + `dev-worker.js`) | **`6f8cc896-db77-4902-a7a7-30fccde7cbff`** | `8cc112a0-7629-4afa-be6f-b4ec29c621f3` (Orders Trash release) |
| **PROD** https://isolutionspakistan.com | `isolutions-pakistan-test` (config `wrangler.jsonc` in the export) | **`5086835e-714d-4fac-b66c-474ead29b654`** — entry **`index-SeG4EzSH.js`** (VERIFIED served live) | `112f0ecc-8d0d-446c-93bc-e8ca257d1b54` → `npx wrangler@4.150.0 rollback 112f0ecc-8d0d-446c-93bc-e8ca257d1b54` from `E:\iso-export-ordertrash-1129-src`. Older: `06161ff6…` (4-UI), `99836894…` (2026-11-28) |
- **Release baseline (the ONLY source for the next deploy): `E:\iso-export-megamenu-1130-src`** = previous baseline `E:\iso-export-ordertrash-1129-src` + the two files above (`diff -rq` VERIFIED: only those two differ). `node_modules` is a junction to `E:\iso-export-s26fe-final-1124-src\node_modules` (do not delete that folder). Its `dist/` = the PROD build.
- Build guards (VERIFIED): DEV build (`.env.local` copied in → `npm run build:dev` → removed) → `GCLOUD_PROJECT=isolutions-development-cb1ea node scripts/check-hosting-environment.mjs` OK (DEV Supabase `acwatgxkcyrdxpcljxjb`), PROD guard on DEV build exit 1. PROD build (`npm run build:prod`, `.env.production.local`, no `.env.local`) → PROD guard OK (`nlxfwppywxumymbjkvwt`), DEV guard on PROD build exit 1. The other project ref appears in each bundle only in the environment label table (`src/lib/supabaseEnvironment.ts`) — expected.
- No migration; rollback of code needs no DB action.

### 3. Hosting architecture, access protection and environment isolation
| Item | Value |
|---|---|
| PROD | Cloudflare Worker `isolutions-pakistan-test` serving `isolutionspakistan.com` (`www` → root 301). Static SPA assets + robots.txt + sitemap.xml. Supabase PROD `nlxfwppywxumymbjkvwt` |
| DEV | Cloudflare Worker `isolutions-pakistan-dev` on custom domain `dev.isolutionspakistan.com`; no workers.dev URL, no preview URLs. Supabase DEV `acwatgxkcyrdxpcljxjb` |
| DEV access | HTTP **Basic Auth** in the Worker; secrets `DEV_ACCESS_USER` / `DEV_ACCESS_PASSWORD` (Worker secrets only); **missing secret = every request refused (fail closed)**. Credential only in the git-ignored local file `E:\iSolutions Pakistan-Website\.dev-access.local` — never print it, never put it in Git or chat. Cloudflare Access not used (token lacks scope) — optional Owner decision |
| DEV noindex | `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` on every response + Worker robots `Disallow: /` |
| Firebase DEV | `isolutions-development-cb1ea.web.app` kept unchanged and unused (Hosting storage quota full → deploys return 429). No deletion or plan change made — Owner decision pending |
| Isolation | separate Worker names, domains, secrets, builds; build guards above block cross-environment deploys; DEV data is never transferred to PROD |
| Deploy method | always from an isolated export folder (robocopy previous export excluding `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`, add node_modules junction, copy only approved files) — **never the working tree** |
| Tools | `wrangler@4.150.0`, `supabase@3.4.0` (CLI currently linked to PROD — always pass `--remote=<ref>`; use `--read-only` for reads) |

### 4. Database and migration history (VERIFIED 2026-11-30, `migration list`)
- **PROD and DEV histories are in sync with the committed migrations: 84 applied, last `202611300001_order_trash`.** (The 2026-11-28 count "83" + `202611300001` = 84.)
- **`supabase/migrations/202611270001_stock_list_mappings.sql`** — untracked, unused, **never applied anywhere**. **Never run plain `supabase db push`** while it exists (it would apply it). Apply any future single migration with `db query --remote=<ref> -f <file> --yes` + `migration repair --status applied <version> --remote=<ref> --yes` (each needs Owner approval for that environment). Deleting the file = Owner decision.
- Read-only counts 2026-11-30: **PROD** — 406 products (348 published), 5 orders (2 cancelled + in Trash, 3 active), `order_deletion_log` 0, `inventory_movements` 970. **DEV** — 164 products (10 published), 9 orders (8 cancelled, 5 in Trash), deletion log 1 (an Owner QA permanent delete), 741 movements.

### 5. PROD catalogue status (summary; details in the ★★★★ 2026-11-29 catalogue section below)
- **VERIFIED 2026-11-29:** final PROD catalogue plan executed: 167/167 variant updates, 20/20 unpublishes, 15/15 new variants, **25/25 new products published (54/54 variants, incl. corrected Vivo Y32)**, **281 specifications across 36/36 products**, images present with exactly one primary on each new product, Samsung A17 4G and A17 5G kept separate, existing stock unchanged, HOLD items absent.
- **Owner-approved exceptions:** 10 variant hides deferred (parents Draft: Samsung S26 Plus MB045/046/048/049/050, Xiaomi 17T Pro MB136, Xiaomi Note 15 Pro+ MB132, Xiaomi Poco C85 MB111/112/113); blank warranty accepted on tablets IP006–IP008 (Tab A11+ WiFi) and IP009 (Tab S10 FE WiFi) — do not "fix"; Vivo Y32 6/256 added.
- **Images:** product images on PROD are added by the Owner through Admin (OWNER-REPORTED); the one-primary-image rule is VERIFIED for the 25 new products. Global image rule (official primary + actual secondary across all categories) — **not implemented** (pending).
- Live PROD Mobile Phones menu (VERIFIED 2026-11-29): 17 brands — Samsung, Infinix, Oppo, Vivo, Tecno, iPhone, Xiaomi, Motorola, Honor, Nothing, Realme, itel, Dcode, Sego, VgoTel, Villaon, ZTE.

### 6. All completed UI / feature work (live on DEV + PROD unless marked)
- **2026-11-30:** Mobile Phones mega menu — four-column Home Gadgets layout + responsive auto-height (§1).
- **2026-11-29 Orders:** Orders **Trash** (soft delete; Cancelled/Completed only, no open vendor part; hidden from dashboard, staff/vendor views, email jobs), **Restore**, Owner-only **Permanent Delete** (Trash + Cancelled + stock returned + no coupon redemption + no pending email; snapshot to append-only `order_deletion_log`; `inventory_movements` and coupon records never deleted), **Bulk actions** (Active: Cancel selected / Move selected to Trash; Trash: Restore selected / Permanently delete selected (Owner), eligible/ineligible counts, skipped reasons, per-order results, duplicate-submit latches). Migration `202611300001`. Admin (non-Owner) and Staff roles not exercised hands-on — UNVERIFIED (server checks + tests only).
- **2026-11-29 UI:** Add Product and Catalog Bulk Publish use Cancel / Confirm dialogs (typed phrases removed); PDP circular colour swatches; dynamic Mobile Phones brands (menu + drawer).
- **2026-11-28:** Quick Stock Edit (Catalog `?view=quick-stock`), colour dropdown + abbreviations, storage dropdown, Add Product layout, modern Shop listing layout.
- **Earlier (live):** Checkout & Orders (server-priced `create_storefront_order`, COD + Bank Transfer, shipping: < Rs 10,000 Standard Rs 200 / Fast Rs 400; ≥ Rs 10,000 Standard free / Fast Rs 200; mobile phones Karachi-only, gadgets/accessories nationwide; any cart with a Karachi-only phone becomes Karachi-only — **locked**), Admin Orders, Spec Upload (`/admin/spec-upload`), Descriptions upload, Homepage Banner / Bundle Offers editors, PDP canvas, Cloudinary media pipeline.

### 7. Owner-confirmed cleanup of the five PROD test orders
- **OWNER-REPORTED:** the five PROD orders (accessory orders) are Owner test orders and the Owner confirmed their cleanup.
- **VERIFIED state 2026-11-30 (read-only):** 5 orders still exist — **2 Cancelled and in Trash, 3 still Active**; **none permanently deleted** (`order_deletion_log` = 0); `inventory_movements` 968 → 970 (stock returned for the two cancellations). So the cleanup is **partially complete in the database**. To finish: Cancel the remaining 3 (stock returns automatically) → Move to Trash → Owner-only Permanently delete (optional). Claude performs none of this without explicit instruction.

### 8. Git (VERIFIED 2026-11-30)
- Branch **`feature/checkout-orders-shipping`**, pushed to `origin` (no force push). Code commit **`8bb615b`** = exactly `src/StorefrontApp.tsx` + `src/styles.css`; `git --work-tree=E:\iso-export-megamenu-1130-src diff --ignore-cr-at-eol --stat 8bb615b -- . ':!*.md'` = **empty → Git = PROD**. The docs commit containing this section sits on top. Previous: `d155770` (Orders Trash code), `7194a85` (docs), `2f9110f` (4-UI), `72ded97` (catalogue tools).
- `master` is the main branch; no PR opened for this branch (none requested).

### 9. Protected uncommitted work — 39 `git status` entries (never commit without Owner approval of that specific work)
- **Split-file leftovers:** `src/admin/AdminApp.tsx` (undeployed `/admin/specs-images` route hunk), `scripts/androidSmartStockUpdate.test.mjs` (HOLD alias tests).
- **HOLD:** `src/lib/stockListDelta.ts` (modified) + `src/lib/colourAliases.ts` (untracked) — colour aliases; disposition is an Owner decision.
- `scripts/specificationBulkUpload.test.mjs` hunk.
- **Official-source tooling:** `scripts/fetch-official-sources.mjs`, `scripts/official{BatchPreview,BatchRefinement,OwnerDecisions,SourceMapping}.test.mjs`, `src/admin/Official{BatchPreview,OwnerDecisions,SpecsImages}.tsx`, `src/lib/official{BatchPreview,ImageCandidates,OwnerDecisions,SourceMapping,SourceMappingDb,SourceReaders,SpecPreview}.ts`, `src/data/officialSourceSnapshots.json`.
- **Realme C75x tools:** `scripts/fetch-realme-c75x-specs.mjs`, `scripts/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.test.mjs`, `src/admin/RealmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.tsx`, `src/lib/realmeC75x{DevApply,DevImageFix,ImagePreview,SpecPreview}.ts`, `src/data/realmeC75xOfficialSpecs.json`.
- `src/lib/robotsTxt.ts`; `experimental/`; `audit-reports/` (never commit); `supabase/migrations/202611270001_stock_list_mappings.sql` (unused).
- Git-ignored (never commit): `.env.local`, `.env.production.local`, `.dev-access.local`, `.claude/launch.json`, `dist/`.

### 10. Permanently retired modules (never reopen, restore or re-propose)
Android List Formatter · Android Stock Update · iPhone Stock · Gadgets Stock · Tablets & MacBooks Stock · Bulk Subcategories · Bulk Import (incl. Prepare Import Workbook) · Catalog Readiness · LiveVariantEditor · the live-source `/admin/specs-images` page (replaced by Spec Upload). Their DB RPCs remain (unused); dropping them needs a separate Owner decision. Stock is managed semi-manually in Catalog (Quick Stock Edit / Variants & Pricing); automated supplier-list processing is discontinued.

### 11. Remaining genuine pending items, limitations and Owner decisions
- **Owner QA (UNVERIFIED):** the new Mobile Phones mega menu on DEV/PROD; Orders Trash/Restore/Delete + bulk actions on PROD; 4-UI release on DEV/PROD; Spec Upload / Descriptions real upload + save; first real PROD use of Homepage Banner / Bundle Offers editors.
- **Owner actions:** finish the five-test-order cleanup (§7); decide the 10 deferred hides.
- **Owner decisions:** delete `202611270001`; HOLD colour-alias work; Firebase DEV site (keep / delete); optional Cloudflare Access for DEV; Gaming category mapping (PlayStation/Xbox are title-search pages); Android audit follow-up (`audit-reports/`); Variants & Pricing tidy-on-save of untouched RAM/storage; global image rule implementation.
- **Still unauthorised:** customer accounts, card/installment gateways, promotions engine beyond current coupons, further commerce phases.
- **Known limitations:** Mobile Phones panel max-height offset is estimated (150 px); a menu brand fallback before first open may briefly list a brand with only non-phone products; Quick Stock Edit loads ≤ 60 products; site-wide ticker makes pages 11 px wider at 1366 px; 4 pre-existing ESLint hook warnings in `StorefrontApp.tsx`; 2 pre-existing test failures (`pdpSpecifications.test.mjs:52`, `phase4.test.mjs:163`); Admin/Staff role paths of Orders Trash not exercised hands-on; zone-managed robots.txt prefix on both domains.

### 12. Working rules for GPT and Claude
- Every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs **explicit Owner approval** for that action and environment; **DEV first, then PROD**; never transfer DEV test data to PROD.
- Deploy only from an isolated export (baseline above), never the working tree; run both hosting guards on every build; record the previous Worker version as rollback before deploying.
- Never expose or request service-role keys, DB passwords, Cloudinary secrets or the DEV access credential; `.env.local` stays untracked.
- Do not introduce Cloudflare/OpenNext or Vercel hosting; Firebase is not a deploy target any more.
- Preserve the Owner-approved storefront; never inherit code from an older iSolutions project; never restore retired modules; never commit HOLD/audit work.
- The Owner performs functional QA personally; never report Owner QA as PASS until the Owner says so; label VERIFIED / OWNER-REPORTED / UNVERIFIED.
- Update **all four** handover docs (`CLAUDE_HANDOFF.md`, `GPT_ANALYZER_HANDOFF.md`, `GPT_PROJECT_BRIEF.md`, `PROJECT_HANDOVER.md`) after every rollout; handover docs are the source of truth (memory notes are never authoritative).
- **Fresh-session start (read-only):** `git log --oneline -3` (expect the docs commit on `8bb615b`), `git status --porcelain | wc -l` (expect **39**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-megamenu-1130-src` (expect `5086835e…`), and with `--config deploy/cloudflare-dev/wrangler.dev.jsonc` (expect `6f8cc896…`). Stop and report on any difference.

## ★★★★★★ 2026-11-29 RELEASE — ORDERS TRASH / RESTORE / PERMANENT DELETE + BULK ORDER ACTIONS LIVE ON DEV + PROD — PREVIOUS RELEASE (historical; its Worker versions, Git rows, order counts and open items are superseded by the 2026-11-30 consolidated section above) (supersedes the code/deploy/Git rows of the 4-UI release section below; the catalogue section stays authoritative for PROD catalogue data)

> For a fresh session with no conversation history. Owner approved the full scope in chat (DEV + PROD release, PROD migration, commit, push, docs) with no further QA. No existing order or stock row was modified by the release.

### 1. Released (DEV + PROD)
1. **Orders Trash (soft delete)** — Admin Orders has **Active / Trash** tabs. **Move to Trash** (Owner/Admin): only Cancelled or Completed orders with no open vendor part; status, stock and money never change; optional reason. Trashed orders are hidden from the dashboard counts/recent list, staff/vendor views and email notification jobs, and cannot be edited.
2. **Restore** (Owner/Admin) — clears the trash fields; the order returns with its original status.
3. **Permanent Delete** (Owner only) — order must be in Trash and Cancelled, stock fully returned, no coupon redemption, no email pending/sending; acknowledgement checkbox (no typed phrase). A full snapshot is written to the append-only, Owner-readable `order_deletion_log` before the order, items, events and notifications are removed. `inventory_movements` and coupon records are never deleted. No automatic cleanup.
4. **Bulk order actions** — Active: **Cancel selected** (reuses the existing bulk cancel: released-to-vendor and already-cancelled orders skipped, stock returned once per order) and **Move selected to Trash**. Trash: select individual/all, **Restore selected**, **Permanently delete selected** (Owner only, acknowledgement checkbox). Dialogs show eligible / not-eligible counts and skipped reasons before confirmation; results list succeeded / failed (server reason) / skipped; failed orders stay selected; single-run latches prevent duplicate submissions. Bulk actions call the same three RPCs one order at a time (no extra migration).

### 2. Migration
- `202611300001_order_trash.sql` — applied to **DEV** (earlier, recorded) and **PROD 2026-11-29** via `db query -f … --yes` + `migration repair --status applied 202611300001`. Both histories are in sync.
- The untracked, unused `202611270001_stock_list_mappings.sql` is **NOT applied anywhere** — never use plain `db push` while it exists (Owner decides its deletion).
- PROD after migration: 5 orders (Owner-confirmed test orders, all still Active, untouched), 0 in Trash, deletion log empty. To trash them later each must be Cancelled first.

### 3. Deploys
| Target | Worker | Live version | Rollback |
|---|---|---|---|
| DEV https://dev.isolutionspakistan.com (Basic Auth, noindex) | `isolutions-pakistan-dev` | `8cc112a0-7629-4afa-be6f-b4ec29c621f3` | previous DEV version (`bf664c63…`) |
| PROD https://isolutionspakistan.com | `isolutions-pakistan-test` | `112f0ecc-8d0d-446c-93bc-e8ca257d1b54` | `06161ff6-52e3-438c-93a8-529a3141f5ab` |
- Built and deployed from the isolated export **`E:\iso-export-ordertrash-1129-src`** (new release baseline = previous `E:\iso-export-uifour-1129-src` + the 8 files). Environment guards passed for both builds (DEV build → DEV Supabase, PROD build → PROD Supabase).
- Rollback note: rolling PROD code back to `06161ff6` is safe with the migration in place (the old code ignores the new columns); the migration itself is additive.

### 4. Git
- Release commit **`d155770`** on `feature/checkout-orders-shipping` (pushed) — exactly the 8 files: `supabase/migrations/202611300001_order_trash.sql`, `src/lib/orderTrash.ts`, `src/admin/AdminOrders.tsx`, `src/admin/adminOrders.css`, `src/admin/AdminDashboard.tsx`, `scripts/orderTrash.test.mjs`, `scripts/orderBulkActions.test.mjs`, `scripts/securityRls.test.mjs`. Commit tree = deployed export (no non-doc diff).
- The 39 pre-existing uncommitted entries (HOLD files, experimental/official-source work, `202611270001`) are unchanged and still uncommitted.

### 5. Open items (unchanged unless noted)
- Admin (non-Owner) and Staff accounts were not exercised hands-on (none exist on DEV); covered by server checks and tests.
- 10 deferred variant hides; HOLD colour aliases; deletion of unused `202611270001`; Firebase DEV site decision; optional Cloudflare Access instead of Basic Auth.

## ★★★★★ 2026-11-29 RELEASE — 4 UI IMPROVEMENTS LIVE ON DEV + PROD; DEV HOSTING MOVED TO CLOUDFLARE — PREVIOUS RELEASE (its Worker versions / Git rows are superseded by the Orders Trash release section above; DEV-on-Cloudflare details remain valid) (the catalogue section directly below stays authoritative for PROD catalogue data)

> For a fresh session with no conversation history. All items VERIFIED by Claude on 2026-11-29 unless marked. Owner approved the full scope in chat (release, Cloudflare DEV migration, deploys, commits, pushes, docs). No database write, no migration, no Firebase deletion, no paid-plan change.

### 1. Released (DEV + PROD)
1. **Add Product** — the `CREATE PRODUCT` typed phrase is removed; "Create product in …" opens a **Cancel / Confirm & Create** dialog (product name, variant count, environment). Dialog opens only when every check passes; any edit closes it; single-run latch; same `runManualCreate` → `apply_catalog_bulk_import_v2` path.
2. **Catalog Bulk publish** — the `PUBLISH <n>` typed phrase is removed; the existing popup (environment, count, list, PROD banner) now has **Cancel / Confirm & Publish**. New helper `publishConfirmationAllowed(environment, readyCount)` (known environment and ready > 0); `publishLatch` unchanged. The unmounted `AndroidBulkPublish.tsx` keeps the old phrase helper (not restored, not routed).
3. **PDP circular colour swatches** — "Color: <name>" above round swatches; selected = black outer ring with white gap; out of stock = faded + diagonal strike, disabled, aria-label "… — out of stock"; fills from `src/lib/colourSwatches.ts` (whole marketing names, then last colour word, else a neutral striped fallback — stored colour names never changed). Old image-tile colour CSS removed (incl. phone-PDP overrides). Same `selectColor` path (price, stock, image switching, Add to Cart unchanged).
4. **Dynamic Mobile Phones menu** (desktop mega menu + mobile drawer) — brands of PUBLISHED Mobile Phones from the existing `search_public_catalog` (via `fetchAllPublicCatalog`), filtered by the public taxonomy (real, active brands), de-duplicated, configured order first then A–Z; loaded once per browser session on first menu/drawer open, cached 30 min in `sessionStorage` (`isp.mobilePhoneMenuBrands.v1`); long lists = ≤7 per column, columns added as needed. Supersedes "Option B" (all 14 configured brands always shown). Until the first open, a fallback shows configured brands present in the taxonomy (can briefly include a brand with only non-phone products). **PROD menu VERIFIED: 17 brands** — Samsung, Infinix, Oppo, Vivo, Tecno, iPhone, Xiaomi, Motorola, Honor, Nothing, Realme, itel, **Dcode, Sego, VgoTel, Villaon, ZTE** (3 columns × 6 rows). DEV shows iPhone, Realme (only published DEV phones).

### 2. DEV hosting — moved to Cloudflare (Firebase DEV kept, unused)
| Item | Value |
|---|---|
| **DEV URL** | **https://dev.isolutionspakistan.com** (Worker custom domain; DNS + certificate created by Cloudflare) |
| **DEV Worker** | `isolutions-pakistan-dev`, live version **`bf664c63-4e2b-4bb5-9684-133ffbdc8f93`** (100%; code deployed as `39a0c540-b0b3-43e2-9f43-ae6a5afa13dc`, then each `wrangler secret put` created a new version with the same code) — config in Git: `deploy/cloudflare-dev/wrangler.dev.jsonc` + `deploy/cloudflare-dev/dev-worker.js`; no workers.dev URL, no preview URLs |
| Access control | HTTP **Basic Auth** in the Worker (Cloudflare Access not used: the wrangler OAuth token has no Access scope). Worker secrets `DEV_ACCESS_USER` / `DEV_ACCESS_PASSWORD`; **missing secret = every request refused (503)**. Credential stored only in the git-ignored local file `E:\iSolutions Pakistan-Website\.dev-access.local` (never in Git or chat). Rotate: `npx wrangler@4.150.0 secret put DEV_ACCESS_PASSWORD --name isolutions-pakistan-dev` |
| No indexing | every response `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet`; Worker robots.txt `Disallow: /`. Note: the zone's Cloudflare-managed robots.txt is prepended (zone setting, also on PROD; not changed) — DEV stays unindexable through 401 + X-Robots-Tag |
| Isolation | separate Worker name/domain/secrets/assets; DEV `dist` = `npm run build:dev` (DEV Supabase `acwatgxkcyrdxpcljxjb`); guard `GCLOUD_PROJECT=isolutions-development-cb1ea node scripts/check-hosting-environment.mjs` OK and PROD guard BLOCKED on the DEV build (and vice versa on the PROD build). The other project ref appears in each bundle only inside the environment lookup table (`src/lib/supabaseEnvironment.ts`) — same as before |
| Firebase DEV | **kept unchanged** — `isolutions-development-cb1ea.web.app` still serves entry `index-CrDiNz7F.js`; release history intact. Firebase deploys fail with HTTP 429 (Hosting storage quota) — no further Firebase DEV deploys; no deletion or plan change was made |
| DEV deploy | `cd <export>` → `.env.local` (DEV) copied in → `npm run build:dev` → `.env.local` removed → DEV guard → `npx wrangler@4.150.0 deploy --config deploy/cloudflare-dev/wrangler.dev.jsonc` |
| DEV rollback | `npx wrangler@4.150.0 rollback --name isolutions-pakistan-dev` (rolling back to `39a0c540` would drop the secrets and refuse all requests — fail closed; previous DEV = Firebase entry `index-CrDiNz7F.js`) |
| DEV verification | unauthenticated `/` and assets 401 with `WWW-Authenticate`; wrong password 401; with credentials **123/123 dist files byte-identical**; 13 routes 200 (`/`, `/shop`, `/shop?brand=realme`, `/shop?category=mobile-phones&brand=samsung`, `/collections/mobile-phones`, `/collections/mobile-phones/iphone`, `/collections/deals`, `/product/realme-c75x`, `/checkout`, `/admin/login`, `/admin/products`, `/admin/products/add`, `/admin/spec-upload`) |

### 3. PROD
| Item | Value |
|---|---|
| **PROD Worker (live)** | `isolutions-pakistan-test` version **`06161ff6-52e3-438c-93a8-529a3141f5ab`** (100%), entry **`index-CRpjz-RN.js`**, Admin `AdminApp-BqROrRo-.js`, CSS `index-UHla7-fe.css` |
| **PROD rollback** | **`99836894-e7da-4134-a1d7-450ad61424ed`** (2026-11-28 release) → `npx wrangler@4.150.0 rollback 99836894-e7da-4134-a1d7-450ad61424ed`, run from `E:\iso-export-catalogtools-1128-src`. No migration to undo |
| Release baseline | **`E:\iso-export-uifour-1129-src`** (= Git `2f9110f`; its `dist/` = the deployed PROD build). `node_modules` junction → `E:\iso-export-s26fe-final-1124-src\node_modules`. Previous baseline `E:\iso-export-catalogtools-1128-src` = rollback source |
| Build checks | fresh `npm run build:prod` (`.env.production.local` → `nlxfwppywxumymbjkvwt`, no `.env.local`); PROD guard OK, DEV guard BLOCKED; chunks vs previous: entry, Admin JS, CSS, `index.html` changed; catalogWorkbook / PromoPopup / promoPopup / refresh-cw / StaffApp renamed with identical sizes (chunk-name + minifier-variable changes only) |
| Verification | **123/123 dist files byte-identical** on `isolutionspakistan.com`; same 13 routes 200; robots.txt + sitemap.xml 200; `www` → root **301**; no X-Robots-Tag on PROD; live menu (17 brands, above) and live swatches (VgoTel Flex 3: White / Blue / Orange) checked in the browser |
| Tests | not re-run for the release (Owner: avoid repeats) — previously PASS on localhost: 43/43 (confirmation dialogs), 46/46 (swatches + PDP), 20/20 (menu); export `tsc -b` PASS, ESLint 0 errors (4 known storefront warnings) |

### 4. Git (VERIFIED)
- Branch `feature/checkout-orders-shipping`, pushed (no force push). Release commit **`2f9110f`** = exactly 14 files (12 release files + 2 DEV Worker config files); `git --work-tree=E:\iso-export-uifour-1129-src diff --ignore-cr-at-eol --stat 2f9110f -- . ':!*.md'` = empty → **Git = PROD** again. Docs commit = the commit containing this section.
- Remaining uncommitted = the same **39** entries as before (split-file leftovers in `AdminApp.tsx` and `androidSmartStockUpdate.test.mjs`, HOLD `stockListDelta.ts` + `colourAliases.ts`, `specificationBulkUpload.test.mjs` hunk, official-source and Realme C75x tools, `robotsTxt.ts`, `experimental/`, `audit-reports/`, unused migration `202611270001`). `.dev-access.local` is git-ignored.

### 5. OPEN
- **Owner QA** of the four improvements on DEV (https://dev.isolutionspakistan.com, credential in `.dev-access.local`) and PROD. Do not create or publish test products on PROD.
- **Orders Delete / Trash / Restore / Permanent Delete — PENDING** (not implemented).
- Optional: Cloudflare Access for DEV instead of Basic Auth (needs a token/dashboard with Zero Trust Access permission); Owner decision on the Firebase DEV site (kept as is).
- Carried: 10 deferred variant hides; Spec Upload / Descriptions upload-save QA; HOLD colour aliases; delete of `202611270001`; Gaming category mapping; Android audit follow-up.
- **Next deploy:** start from `E:\iso-export-uifour-1129-src`, never the working tree; DEV via `deploy/cloudflare-dev/wrangler.dev.jsonc`, PROD via the export's `wrangler.jsonc`.

## ★★★★ 2026-11-29 FINAL CHECKPOINT — PROD CATALOGUE COMPLETE + GIT SYNCHRONISED — AUTHORITATIVE FOR PROD CATALOGUE DATA (its Git / deploy rows are superseded by the release section above)

> For a fresh session with no conversation history. VERIFIED = checked by Claude on 2026-11-29 with read-only PROD SQL (`npx supabase@3.4.0 db query --remote=nlxfwppywxumymbjkvwt --read-only`) or Git; OWNER-REPORTED = told by the Owner. No database write, migration or deploy was made by Claude in this step.

### 1. PROD catalogue state (VERIFIED 2026-11-29 read-only QA against `Desktop\PROD-Final-Execution-Plan-2026-11-29.md`)
| Item | Planned | Result |
|---|---|---|
| Variant updates (price / colour / unhide; MB035 Violet, MB038 Cobalt Violet, MB042 Cobalt Violet, IP001–IP003 Grey/Grey/Silver + No Warranty) | 167 | **167/167 PASS** |
| Variant hides | 77 | **67/77 done**; the remaining **10 deferred by the Owner** (parent products are already Draft) |
| Unpublish → Draft | 20 | **20/20 Draft** (the 5 already-Draft unlisted products also still Draft) |
| New variants in existing products (stock 30) | 15 | **15/15 PASS** |
| New products — created by the Owner via Add Product and **published** | 25 | **25/25 published**, each with images and exactly one primary image |
| Variants of the 25 new products | 54 | **54/54** — Vivo Y32 corrected by the Owner: 6/128 Red/Orange/White @ 73,900 (MB423–MB425) + 6/256 Red/Orange/White @ 88,500 (MB466–MB468), stock 30 each |
| Specifications (Owner Spec Upload) | 281 / 36 products | **281/281 across 36/36 products PASS** |
| Samsung A17 4G vs A17 5G | separate | **PASS** — `samsung-a17` (MB008–MB011 visible, MB265/MB266 hidden) and `samsung-a17-5g` (MB419/MB420, 8/256 Black/Grey @ 91,500) are separate products |
| Existing stock | unchanged | **PASS** — every existing in-scope variant equals its plan stock; on 2026-11-29 the only stock movements were +30 on new variants. No in-scope phone/tablet sales; the only sales in PROD are accessories AC001, AC029, AC032 (orders ISP-ORD-000001/2/4/5) — legitimate |
| HOLD items | untouched | **PASS** — Sego Epic, Honor Play 20C, VgoTel Smart 9 Pro not in PROD; no ONYX2 Blue, G47 Grey or V50s Silver |

- **Deferred hides — still visible (10), all parents Draft:** Samsung S26 Plus MB045, MB046, MB048, MB049, MB050 · Xiaomi 17T Pro MB136 · Xiaomi Note 15 Pro+ MB132 · Xiaomi Poco C85 MB111, MB112, MB113. **Already hidden (3 of the original 13):** Oppo Reno 15 Pro 5G MB173, Realme 16 5G MB155, Realme Note 70 MB276 (changed ≈12:13–12:23 PKT 2026-11-29). Hide them only if the Owner republishes those products or asks.
- **Owner decisions (2026-11-29):** (1) **blank warranty on the new tablets accepted** — IP006–IP008 (Samsung Tab A11+ WiFi) and IP009 (Samsung Tab S10 FE WiFi) keep no warranty value; do not "fix". (2) The 10 remaining hides are deferred. (3) Vivo Y32 6/256 variants added (resolves the QA finding).
- **Observation (no action):** opening stock of the 25 new products is recorded as `correction` movements (reference `bulk_import_v2`, the existing Add Product path); Vivo V80 8/512 (MB429–MB431) as `initial`. Quantities are correct (30).

### 2. Git — SYNCHRONISED with PROD (VERIFIED 2026-11-29, Owner-approved)
| Item | Value |
|---|---|
| Branch | `feature/checkout-orders-shipping` (pushed to `origin`, no force push) |
| Code commit | **`72ded97`** "feat: Quick Stock Edit, colour/storage dropdowns, Add Product layout, Shop listing; remove retired admin modules (sync to PROD Worker 99836894)" — exactly the **77** release items from `E:\iso-export-catalogtools-1128-src` (39 deletions, 28 whole modified, 2 split, 8 new) via a temporary index (`.git/index-sync-1128`, removed); real index then reset to the new HEAD with `git reset -q` (working tree untouched) |
| Verification | `git --work-tree=E:\iso-export-catalogtools-1128-src diff --ignore-cr-at-eol --stat 72ded97 -- . ':!*.md'` = **empty** → Git code = PROD Worker **`99836894-e7da-4134-a1d7-450ad61424ed`** |
| Docs commit | the commit containing this section (on top of `72ded97`) |
| Split files | `src/admin/AdminApp.tsx` committed WITHOUT the undeployed `/admin/specs-images` route (stays as a working-tree change); `scripts/androidSmartStockUpdate.test.mjs` committed WITHOUT the HOLD colour-alias tests (stay as a working-tree change) |
| Remaining uncommitted (by design) | **39** `git status` entries: 2 split-file leftovers (above) · HOLD `src/lib/stockListDelta.ts` (modified) + `src/lib/colourAliases.ts` (untracked) · `scripts/specificationBulkUpload.test.mjs` hunk · official-source tooling (16 files + `src/data/officialSourceSnapshots.json`) · Realme C75x tools (13 files + `src/data/realmeC75xOfficialSpecs.json`) · `src/lib/robotsTxt.ts` · `experimental/` · `audit-reports/` (never commit) · `supabase/migrations/202611270001_stock_list_mappings.sql` (unused, never applied) |
| Deploy / migrations | unchanged: PROD Worker `99836894…` (rollback `bf9ca546`), release baseline `E:\iso-export-catalogtools-1128-src`; migrations local = DEV = PROD = 83 |

### 3. OPEN / PENDING (each needs explicit Owner approval before work starts)
- **Pending UI improvements (not started):** (1) **circular colour swatches** (storefront colour selector); (2) **remove the Add Product typed confirmation** (`CREATE PRODUCT`) → Confirm/Cancel dialog, keep every validation and permission check; (3) **remove the Bulk Publish typed confirmation** → Confirm/Cancel dialog, same rule; (4) **dynamic brand mega menu** (built from active brands instead of a fixed list).
- **Orders Delete / Trash / Restore / Permanent Delete — PENDING** (not implemented).
- **10 deferred variant hides** (§1) — Owner decision.
- Carried from the 2026-11-28 checkpoint: Owner QA of Spec Upload / Descriptions actual upload + save on the deployed builds; DEV / PROD Owner QA of the 2026-11-28 release; HOLD colour-alias disposition; delete of `202611270001_stock_list_mappings.sql`; Gaming category mapping; Android audit follow-up; DEV migration-history check before any future migration.
- **Next deploy:** start from `E:\iso-export-catalogtools-1128-src` (= Git `72ded97`), never from the working tree.

## ★★★ 2026-11-29 PROD CATALOGUE EXECUTION CHECKPOINT — PREVIOUS (historical; superseded by the final checkpoint above) (the 2026-11-28 section below stays authoritative for code, deploys, Git and migrations)

> For a fresh session with no conversation history. Source: per-save server confirmations ("Saved and checked: …") and Review-changes assertions captured during execution. A full read-only PROD read-back has **NOT** been run yet (Owner stopped further testing) — run it first in the next session.

**What happened (2026-11-29):** The Owner approved the final PROD catalogue execution plan (`Desktop\PROD-Final-Execution-Plan-2026-11-29.md`) and signed in to PROD Admin (https://isolutionspakistan.com/admin, banner PRODUCTION, Supabase `nlxfwppywxumymbjkvwt`) personally. Claude executed changes through the existing Admin screens only (Variants & Pricing → Review changes → Save all → Confirm = `apply_product_variant_edits`; "Unpublish & edit as Draft"). The Owner then ordered **STOP**; the in-flight save completed and nothing further was written.

| Action | Planned | Done | Pending |
|---|---|---|---|
| Variant updates (163 price, 18 unhide, colour: MB035 Violet, MB038 Cobalt Violet, IP001/IP002 Grey, IP003 Silver; warranty No Warranty on IP001–IP003) | 167 | 167 | 0 |
| Extra Owner-approved rename: Samsung S26 MB042 Violet → Cobalt Violet | — | 1 | 0 |
| Variant hides | 77 | 64 | **13** |
| Unpublish → Draft | 20 | 20 | 0 |
| New variants in existing products (stock 30) | 15 | 15 | 0 |
| New products as Draft (stock 30/variant) | 25 (54 variants) | 0 | **25** |

- **Pending hides (products already Draft):** Oppo Reno 15 Pro 5G MB173 · Realme 16 5G MB155 · Realme Note 70 MB276 · Samsung S26 Plus MB045, MB046, MB048, MB049, MB050 · Xiaomi 17T Pro MB136 · Xiaomi Note 15 Pro+ MB132 · Xiaomi Poco C85 MB111, MB112, MB113. Oppo Reno 15 Pro 5G's hide was staged in the form at STOP but **not saved**.
- **Pending new products:** the 25 in plan §6 (full variant list in `Desktop\PROD-Pending-Actions-2026-11-29.xlsx`). **Owner decision needed:** row #1 "Samsung A17 5G" conflicts with the approval line "Exclude Samsung A07 and A17" — not created.
- **No failures.** Every save matched its reviewed change list; every save reported 0 stock changes. No specs/images touched; nothing deleted. HOLD items untouched (Sego Epic, Honor Play 20C, VgoTel Smart 9 Pro, ONYX2 Blue, Motorola G47 Grey, Villaon V50s Silver); Samsung A07/A17 excluded.
- **Operational notes:** the "Unpublish & edit as Draft" button uses a native `window.confirm`, which the in-app browser auto-cancels; for the 20 approved unpublishes the page confirm was answered OK for that exact message only, and DRAFT status was checked afterwards (no code change). Tablet variants (Samsung A11, Tab S10 Lite) keep delivery `karachi_only` as already stored on PROD.
- **Deliverables (Desktop):** `PROD-Execution-Checkpoint-Report-2026-11-29.md` (completed changes per SKU, pending list, totals) · `PROD-Pending-Actions-2026-11-29.xlsx` (Summary / Pending Hides / Pending New Products) · `PROD-Spec-Upload-36-Products-2026-11-29.xlsx` (NOT uploaded; Owner handles specs/images separately; regenerate if any new-product slug differs).
- **Next session (only on Owner authorisation):** 1) read-only PROD snapshot + read-back of the completed changes; 2) the 13 hides; 3) the 25 (or 24) Draft products via Add Product; 4) full read-back QA report.

**Latest: 2026-11-28 FINAL CHECKPOINT — PROD LIVE** — PROD Worker **`99836894-e7da-4134-a1d7-450ad61424ed`** (rollback `bf9ca546`); DEV deployed from the same release source; release baseline `E:\iso-export-catalogtools-1128-src`. Eight retired admin modules removed; Quick Stock Edit; colour + storage dropdowns; Add Product layout; modern Shop listing. No migration. Owner localhost QA PASS; Spec Upload / Descriptions upload-save QA and DEV/PROD Owner QA PENDING. **Git is behind PROD** (HEAD `a4cad98` on `59c370e`): commit + push PENDING Owner approval. 118 uncommitted items. Owner direction: automated supplier-list processing discontinued → Catalog-based semi-manual stock management; do not reopen retired modules. Full details in the section directly below.

## ★★ 2026-11-28 FINAL CHECKPOINT — PROD LIVE — AUTHORITATIVE (supersedes EVERY older section and row in this document, including the earlier 2026-11-28 DEV-deployment section directly below)

> Written for a completely fresh Claude Code / ChatGPT (GPT Analyzer) session with **no conversation history**. VERIFIED = checked by Claude on 2026-11-28; OWNER-REPORTED = told by the Owner; UNVERIFIED = reported but not checked. Where anything below differs from this section, **this section wins**. On 2026-11-28 Claude performed exactly two actions outside localhost, both Owner-approved: the DEV Firebase hosting deploy and the PROD Worker deploy, both from the same isolated release folder. **No Git commit, push, migration or database write was made.**

### 0. Owner direction (2026-11-28) — read first
- **The Owner is discontinuing automated supplier-list processing** in favour of **Catalog-based, semi-manual stock management**: Admin → Products & Inventory → **Catalog** → **Quick Stock Edit** (many products) or a product's **Variants & Pricing** (one product).
- **Retired modules must NOT be reopened, restored or re-proposed:** Android List Formatter, Android Stock Update, iPhone Stock, Gadgets Stock, Tablets & MacBooks Stock, Bulk Subcategories, Bulk Import, Catalog Readiness (and the unused LiveVariantEditor). Their database RPCs still exist (kept, unused); do not drop them without a separate Owner decision.

### 1. State at a glance (VERIFIED 2026-11-28 unless marked)
| Item | Value |
|---|---|
| **PROD Worker (live)** | `isolutions-pakistan-test` version **`99836894-e7da-4134-a1d7-450ad61424ed`** (100%), deployed 2026-11-28. Entry **`index-UpPlcEhS.js`**, Admin **`AdminApp-BoHcaXrm.js`**, CSS `index-7jUc88ED.css` (unchanged), Admin CSS `AdminApp-Bal6Kagx.css`. |
| **PROD rollback** | **`bf9ca546-0fba-4835-9461-13931d7a6126`** (the 2026-11-26 release) → `npx wrangler@4.150.0 rollback bf9ca546-0fba-4835-9461-13931d7a6126`, run from `E:\iso-export-editors-1126-src`. No migration to undo. |
| **DEV hosting** | Firebase `isolutions-development-cb1ea` (**https://isolutions-development-cb1ea.web.app**) — same release source, DEV build: entry `index-CrDiNz7F.js`, Admin `AdminApp-CL3va68h.js`. Previous DEV entry `index-CX5ZrGfx.js` (Firebase Hosting release history = rollback). |
| **PROD-live source / release baseline** | **`E:\iso-export-catalogtools-1128-src`** — the ONLY baseline for the next deploy. Its `dist/` = the deployed PROD build (byte-identical to live). `node_modules` is a junction to `E:\iso-export-s26fe-final-1124-src\node_modules` (do not delete that folder). Previous baseline `E:\iso-export-editors-1126-src` = rollback source. |
| **Git** | Branch `feature/checkout-orders-shipping`, HEAD **`a4cad98`** (docs) on code commit **`59c370e`**; 0 unpushed; nothing staged. **⚠ Git is BEHIND PROD:** `59c370e` = the 2026-11-26 code; the 2026-11-28 release exists only in the export folder and as uncommitted working-tree changes. **Commit + push PENDING (Owner approval required).** |
| **Uncommitted** | **118** (`git status --porcelain`, VERIFIED after these doc updates): **77** release items (39 deleted, 28 modified, 2 mixed, 8 new) + **4** handover docs + **2** HOLD files + **35** excluded/unrelated — details §6. |
| **Migrations** | **None required or applied** for this release. local = DEV = PROD = **83** applied (last recorded 2026-11-26; unchanged). The release calls only existing RPCs (`apply_product_variant_edits` = `202611240001`). |
| **Unused migration** | `supabase/migrations/202611270001_stock_list_mappings.sql` — untracked, **never applied (DEV or PROD)**, **no longer needed** (its only user, the Android List Formatter, was removed). Not in the release. Delete only with Owner approval. |
| **Localhost** | `npm run dev` / launch config `vite-dev`, http://localhost:5173 (DEV Supabase via `.env.local`). |

### 2. Released 2026-11-28 (DEV + PROD LIVE)
1. **Eight retired modules permanently removed** (pages, routes, menu entries, stale links, exclusive libraries, obsolete tests): **Android List Formatter** (`/admin/android-list-formatter`), **Android Stock Update** (`/admin/stock-update`), **iPhone Stock** (`/admin/iphone-stock-update`), **Gadgets Stock** (`/admin/gadget-stock-update`), **Tablets & MacBooks Stock** (`/admin/tablet-stock-update`), **Bulk Subcategories** (`/admin/subcategory-upload`), **Bulk Import** (`/admin/bulk-import`, incl. Prepare Import Workbook) and **Catalog Readiness** (`/admin/catalog-readiness`); plus the unused `LiveVariantEditor`. Products & Inventory menu = **Catalog · Spec Upload · Descriptions**. Dashboard: "Bulk import" quick action removed; both "Draft products" links open `/admin/products`. Old addresses return the SPA shell (HTTP 200) but mount no page. No product, variant, price, stock, SKU, image, specification, category, inventory-history or order data was changed.
2. **Quick Stock Edit** — a mode of the Catalog list: button **"Quick Stock Edit"** or `/admin/products?view=quick-stock` (no separate page/route). Filters **category / brand / model** (max 60 products loaded at once); existing variants grouped **by product and RAM/storage**; inline **price, stock quantity and colour-wise Visible**; per RAM/storage group **"Same price" / "Same stock" → Apply** to all colours; **Review changes → Save changes (Confirm) → Discard changes**. Saves with the existing Variants & Pricing mechanism: **one `apply_product_variant_edits` call per edited product** (Owner only, all-or-nothing, stale-data refusal, published products never left unpublishable), read back with `verifyVariantEdit`. Only explicitly edited cells are sent; any other change (another field, an untouched variant, an untidy stored value) blocks that product. Never adds variants; no supplier list, matching, mapping or automatic hiding. Stock changes = one `correction` row each in `inventory_movements` (append-only).
3. **Colour dropdown + abbreviations (Variants & Pricing)** — searchable list (native datalist) of the real catalog's colour names + free entry of genuine new colours ("New colour" note). Exact whole-value abbreviations: **Blk→Black, Blu→Blue, Grn→Green, Wht→White, Volt→Violet, Titn→Titanium**; an exact catalog name gets the catalog spelling; distinct names stay distinct (**Jet Black, Sky Blue, Light Violet, Cobalt Violet**). Applied only to colour boxes the Owner typed in (**retyping the stored "Volt" gives "Violet"**) and to new variants; untouched stored colours are never renamed. Duplicates refused by the existing validation. No mapping engine; HOLD `colourAliases.ts` untouched.
4. **Storage dropdown** (Add Product + Variants & Pricing, mobile phones / tablets / laptops): **64 GB · 128 GB · 256 GB · 512 GB · 1 TB · Custom…** (free text). A stored value that is not exactly an option shows under Custom unchanged; nothing rewritten by the dropdown.
5. **Professional Add Product layout** (UI/CSS only): four numbered sections (Product details · Variants · Technical specifications · Create product), responsive grids without overlap or horizontal overflow, uniform 36 px controls, neat locked category defaults, variant cards with Remove in the header, one-line specification rows. Business logic, category rules, validation, SKU generation and save unchanged.
6. **Modern Shop listing layout** — every `/shop` address (Shop By Brands `/shop?brand=…`, category, search, price) uses the existing white collection header (breadcrumb, title, product-count chip) and filter rail; the old black "Shop." banner is removed. Titles: "<Brand> Phones" (unchanged), "<Brand> <Category>", "<Brand>", "<Category>", "Results for “…”", "Shop". Filters, URL parameters and results unchanged. **Deals page not modified.**

### 3. Deployment record 2026-11-28 (VERIFIED)
- **Release scope:** PROD baseline `E:\iso-export-editors-1126-src` copied (robocopy) to `E:\iso-export-catalogtools-1128-src` (baseline verified file-for-file = Git HEAD), plus ONLY: 39 deletions, 28 whole approved files, 8 new files, and 2 split files — `src/admin/AdminApp.tsx` without the never-deployed `/admin/specs-images` hunk; `scripts/androidSmartStockUpdate.test.mjs` = HEAD minus two page-source tests (HOLD alias hunks excluded). `git --work-tree=<export> diff --ignore-cr-at-eol --stat HEAD -- . ':!*.md'` = 69 files.
- **Export checks:** `npx tsc -b` PASS; ESLint on 14 changed source files 0 errors (4 pre-existing storefront hook warnings); **490 focused tests PASS / 0 fail** (33 test files).
- **DEV:** DEV Supabase verified in `.env.local` (`acwatgxkcyrdxpcljxjb`) → `npm run build:dev` → `.env.local` removed → guard DEV OK / PROD BLOCKED → `firebase deploy --only hosting --project isolutions-development-cb1ea` → 123/123 files byte-identical, 17 key routes 200, anonymous `/shop?brand=realme` correct.
- **PROD:** `wrangler deployments status` (was `bf9ca546`, recorded as rollback) → DEV `dist` deleted → **fresh `npm run build:prod`** (`.env.production.local` → `nlxfwppywxumymbjkvwt`; no `.env.local` present) → guard PROD OK / DEV BLOCKED (exit 1); no DEV Supabase URL in the bundle → chunk comparison with the previous live `dist`: changed = entry, Admin JS + CSS, `index.html`; renamed with alias-only changes (same size) = PromoPopup, StaffApp, promoPopup, refresh-cw; **`catalogWorkbook` chunk 68 → 918 bytes** because `loadExcelJs` moved out of the Admin chunk once Bulk Import (the last static importer) was removed — ExcelJS itself unchanged (`exceljs.min-BtWWdmnx.js`) → `npx wrangler@4.150.0 deploy --message "2026-11-28: …; rollback bf9ca546"` → version **`99836894-e7da-4134-a1d7-450ad61424ed`**.
- **PROD verification:** **123/123 `dist` files byte-identical** on `isolutionspakistan.com` (two new Admin files matched on the second fetch, right after edge propagation); HTTP 200: `/`, `/shop`, `/shop?brand=realme`, `/shop?category=mobile-phones&brand=samsung`, `/collections/deals`, `/collections/mobile-phones`, `/collections/bundle-offers`, `/checkout`, `/robots.txt`, `/sitemap.xml`, `/admin/login`, `/admin/products`, `/admin/products?view=quick-stock`, `/admin/products/add`, `/admin/spec-upload`, `/admin/description-upload`, `/admin/orders`, `/admin/homepage-banners`; `www` → root **301**. Live Admin chunk contains Quick Stock Edit and the storage "Custom…" option and **none** of the removed routes or `/admin/specs-images`. Anonymous storefront: `/shop?brand=realme` → "Realme", Home › Shop › Realme, 6 products, no black banner; Deals 5 products, unchanged; no console errors.

### 4. QA status
| Check | Status |
|---|---|
| Technical tests (Claude) | **PASS** — export: `tsc -b`, ESLint 0 errors, 490/490 focused tests. Working tree: one full `npm test` on 2026-11-27 after the first removals = 1320/1322, the 2 failures pre-existing and unrelated (`pdpSpecifications.test.mjs:52`, `phase4.test.mjs:163`). |
| Owner functional QA — **localhost** | **PASS (OWNER-REPORTED 2026-11-28):** Quick Stock Edit, Variants & Pricing colour list + Volt→Violet + storage dropdown, Add Product layout, Catalog/Dashboard after the removals, `/shop?brand=…`. |
| **Spec Upload** — actual upload + save | **PENDING (Owner).** Not yet exercised with a real file upload and save on any environment. Note the `catalogWorkbook` / `loadExcelJs` chunk change in §3 lies on this file-reading path. |
| **Descriptions** — actual upload + save | **PENDING (Owner).** Same note. |
| Owner functional QA — **DEV** deployed build | **PENDING** (not reported). |
| Owner visual / functional QA — **PROD** 2026-11-28 release | **PENDING** (not reported). Claude's PROD checks are technical and anonymous only. |
| Claude technical verification DEV + PROD | **PASS** (§3). |

### 5. OPEN / HOLD / CLOSED / KNOWN (complete current list)
- **OPEN — Git (highest priority):** commit exactly the release scope (the export's 77 items: 39 deletions, 28 modified, 2 split, 8 new) through a temporary index per §7.6 of the 2026-11-26 section, push, then commit + push these four docs. **Needs explicit Owner approval.** Until then Git ≠ PROD.
- **OPEN (Owner QA):** Spec Upload + Descriptions actual upload/save; DEV QA of the deployed build; PROD QA of the 2026-11-28 release; carried: PROD visual QA of the six 2026-11-26 features, first real PROD use of the Homepage Banner / Bundle Offers editors, PROD visual QA of the PDP canvas + 12 % inset.
- **OPEN (Owner stock work):** the PROD stock update for the current supplier list is now done **semi-manually in Catalog** (Quick Stock Edit / Variants & Pricing), not by any retired module. The Owner-approved decisions recorded on 2026-11-27 (§6a of that section: list prices, colours incl. Titn = Titanium and Volt → Violet, physical RAM, separate models; Realme Gift Box excluded) remain valid reference data for that manual work. OWNER-REPORTED PROD changes of 2026-11-27 (§6b: brands Villaon, Sego, Dcode; Volt → Violet renames on MB161/163/165, MB174, MB176) stand.
- **OPEN:** Android catalog audit staff verification (2026-11-24, `audit-reports/`) and the Owner decisions that follow; **DEV migration-history discrepancy — UNVERIFIED** (run read-only `npx supabase@3.4.0 migration list --remote=acwatgxkcyrdxpcljxjb` before any future migration).
- **PENDING (Owner decision):** delete the unused migration file `202611270001_stock_list_mappings.sql`; fix (or keep) the pre-existing Variants & Pricing tidy-on-save of untouched RAM/storage (`1TB` → `1 TB`); Gaming category mapping (PlayStation/Xbox pages are title-search only); what to do with the HOLD colour-alias work now that supplier-list processing is discontinued.
- **HOLD:** colour aliases (`src/lib/colourAliases.ts` + hunks in `src/lib/stockListDelta.ts` and `scripts/androidSmartStockUpdate.test.mjs`) — never commit blindly · Gmail order-notification QA · other Website Editor modules (Announcement Bar, existing-section editing, + Add Section — not started).
- **FUTURE:** Realme Gift Box (Rs 750) website image.
- **CLOSED (2026-11-28):** the eight retired modules (removed; do not reopen) · Quick Stock Edit · colour dropdown + abbreviations (incl. the Volt retype fix) · storage dropdown · Add Product layout · modern Shop listing layout — all DEV + PROD LIVE · the Android List Formatter and its saved-mappings plan (abandoned with the formatter) · the in-page Android Stock Update Bulk Review experiment (superseded; copies remain in `experimental/`). Everything closed in earlier checkpoints stays closed.
- **KNOWN (no development requested):** Variants & Pricing tidies an untouched non-standard RAM/storage on any save of that product (listed in Review; Quick Stock Edit blocks such products instead) · every storefront page is 11 px wider than the viewport at 1366 px (site-wide trust ticker; pre-existing) · Quick Stock Edit loads at most 60 products · "Volt" is not offered in the colour list (it standardises to Violet); stored "Volt" variants keep their name until retyped · a new iPhone variant added in Variants & Pricing gets SIM configuration NULL · removed admin addresses show an empty admin shell · unused `.shop-hero` CSS left in `styles.css` · 4 pre-existing ESLint hook warnings in `StorefrontApp.tsx` · 2 pre-existing test failures (above) · Pistachio thumbnail / low-res source · opaque off-white uploads show a light rectangle on the PDP · PlayStation/Xbox title search may list accessories.

### 6. Uncommitted work — 118 items (do not commit without the Owner's approval of that specific work)
- **Release scope = PROD (77):** deletions — `scripts/{catalogImport,catalogMasterImport,gadgetStockProductRpc,gadgetStockUpdate,iphoneStockPhoneRpc,iphoneStockUpdate,liveVariantEditor,stockListExcel,tabletStockProductRpc,tabletStockUpdate}.test.mjs`, `src/admin/{BulkImport,CatalogReadiness,GadgetListFormatter,GadgetStockUpdate,IphoneStockUpdate,LiveVariantEditor,PrepareImportWorkbook,StockListUpdate,SubcategoryAssignment,TabletStockUpdate}.tsx`, `src/lib/{catalogImport,catalogMasterImport,gadgetListFormatter,gadgetStockApply,gadgetStockUpdate,gadgetStockUpdateDb,iphoneStockApply,iphoneStockApplyDb,iphoneStockUpdate,liveVariantEdit,liveVariantEditDb,stockListDeltaDb,stockListExcel,subcategoryAssignment,subcategoryAssignmentDb,tabletStockApply,tabletStockApplyDb,tabletStockUpdate,xlsxCompatibility}.ts`; modified — `src/StorefrontApp.tsx`, `src/admin/{AddProduct,AdminCatalog,AdminDashboard,VariantManager}.tsx`, `src/admin/admin.css`, `src/lib/{adminDashboard,manualProduct,variantEditorDb}.ts`, 19 test files; mixed — `src/admin/AdminApp.tsx` (commit WITHOUT the `/admin/specs-images` hunk), `scripts/androidSmartStockUpdate.test.mjs` (commit WITHOUT the HOLD alias hunks); new — `src/lib/{quickStockEdit,colourChoices,storageChoices}.ts`, `src/admin/{QuickStockEdit,StorageSelect}.tsx`, `scripts/{quickStockEdit,colourChoices,storageChoices}.test.mjs`. **The export folder holds the exact committable versions of all 77.**
- **Handover docs (4):** this update.
- **HOLD (2):** `src/lib/colourAliases.ts`, `src/lib/stockListDelta.ts` (+ alias hunks in `scripts/androidSmartStockUpdate.test.mjs`).
- **Excluded / unrelated (35):** `scripts/specificationBulkUpload.test.mjs` hunk; official-source tooling (`scripts/fetch-official-sources.mjs`, `scripts/official*.test.mjs` ×4, `src/admin/Official*.tsx` ×3, `src/lib/official*.ts` ×7, `src/data/officialSourceSnapshots.json`); Realme C75x tools (`scripts/fetch-realme-c75x-specs.mjs`, `scripts/realmeC75x*.test.mjs` ×4, `src/admin/RealmeC75x*.tsx` ×4, `src/lib/realmeC75x*.ts` ×4, `src/data/realmeC75xOfficialSpecs.json`); `src/lib/robotsTxt.ts`; `audit-reports/` (never commit); `experimental/`; `supabase/migrations/202611270001_stock_list_mappings.sql` (unused). The `/admin/specs-images` hunk inside `AdminApp.tsx` is also excluded.
- Git-ignored: `.env.local`, `.env.production.local`, `.claude/launch.json`, `dist/`. **Never deploy the working tree or its dist.**

### 7. Exact next priority for a completely fresh ChatGPT + Claude Code session
1. **Read-only start (Claude):** `git log --oneline -3` (expect HEAD `a4cad98`), `git status --porcelain | wc -l` (expect **118**), `npx wrangler@4.150.0 deployments status` from `E:\iso-export-catalogtools-1128-src` (expect **`99836894…`** at 100%). Stop and report if anything differs.
2. **Git synchronisation (Claude, only after explicit Owner approval):** commit the 77 release items exactly as they are in `E:\iso-export-catalogtools-1128-src` via a temporary index (`GIT_INDEX_FILE=.git/index-sync-1128`, `git read-tree HEAD`, `git hash-object -w` + `git update-index --cacheinfo` per file, deletions with `git update-index --remove`, commit, `git reset -q`), verify the commit tree equals the export (`git --work-tree=<export> diff --ignore-cr-at-eol --stat <commit> -- . ':!*.md'` empty), push, then commit + push these four docs. HOLD, excluded and unrelated items stay uncommitted.
3. **Owner QA:** Spec Upload and Descriptions — upload a real file and save, on PROD (or DEV first); then PROD visual QA of the 2026-11-28 release (Quick Stock Edit, colour/storage dropdowns, Add Product, Shop By Brands pages).
4. **Owner stock work:** current supplier list → semi-manual update in Catalog (Quick Stock Edit / Variants & Pricing) using the 2026-11-27 §6a decisions.
5. **Owner decisions:** delete `202611270001_stock_list_mappings.sql`; HOLD colour-alias disposition; tidy-on-save behaviour; Gaming category mapping; Android audit follow-up.
- **ChatGPT (GPT Analyzer):** review these docs, keep the retired modules closed, never report DEV/PROD Owner QA as PASS until the Owner reports it, and write Claude prompts only when the Owner asks.

### 8. Rules (unchanged)
Owner = Muhammad Junaid, final decision-maker; every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs explicit Owner approval; DEV first, then PROD; never transfer DEV test data to PROD; the Owner performs functional QA in his own browser (Claude never signs in or enters passwords); Claude deploys only from a clean export (never the working tree) following §7 of the 2026-11-26 section (next baseline: `E:\iso-export-catalogtools-1128-src`); never expose secrets; do not commit HOLD work or audit artifacts; update all four handover docs after every rollout.

---

## 2026-11-28 DEV DEPLOYMENT RECORD — PREVIOUS (historical; superseded by the PROD-LIVE final checkpoint above wherever they differ)

> Written for a completely fresh Claude Code / ChatGPT (GPT Analyzer) session with no chat history. VERIFIED = checked by Claude on 2026-11-28; OWNER-REPORTED = told by the Owner; UNVERIFIED = reported but not checked. **Only action with an effect outside localhost: the Owner-approved DEV Firebase hosting deploy (§1a).** Nothing was committed, pushed, deployed to PROD, migrated or written to any database by Claude. The 2026-11-27 Android List Formatter (§2 of the 2026-11-27 section) was **removed** on 2026-11-27/28 by Owner decision; read that section as history only.

### 1. State at a glance
| Item | Value |
|---|---|
| Git branch / HEAD | `feature/checkout-orders-shipping`; HEAD **`a4cad98`** (docs) on code commit **`59c370e`**; **0 unpushed**; nothing staged (VERIFIED 2026-11-28). |
| PROD baseline | **Unchanged:** Worker `isolutions-pakistan-test` **`bf9ca546-0fba-4835-9461-13931d7a6126`**, rollback **`31e32421-f0a1-4323-b35d-378ce1b278ee`**, PROD-live source `E:\iso-export-editors-1126-src`. VERIFIED 2026-11-28: a fresh copy of that export is file-for-file identical to Git HEAD (only the four handover docs differ) → **Git `59c370e` = PROD code.** |
| DEV hosting | **DEPLOYED 2026-11-28 (Owner-approved)** from `E:\iso-export-catalogtools-1128-src` — see §1a. PROD still serves the 2026-11-26 source. |
| Release export (prepared, NOT deployed) | **`E:\iso-export-catalogtools-1128-src`** = PROD baseline + ONLY the approved scope (§3). `node_modules` junction → `E:\iso-export-s26fe-final-1124-src\node_modules`. Its `dist/` is now the **DEV build** (DEV Supabase) — for PROD it must be rebuilt with `npm run build:prod` (the hosting guard blocks a DEV `dist` on PROD). |
| Migration needed for this release | **NONE.** Release keeps exactly the 83 applied migrations; every RPC it calls already exists in them (`apply_product_variant_edits` = `202611240001`, applied DEV + PROD). `202611270001_stock_list_mappings.sql` is **NOT part of the release** and is **no longer needed** (its only user, the Android List Formatter, was removed) — still untracked, never applied; delete only with Owner approval. |
| Uncommitted | **118** (`git status --porcelain`, VERIFIED): **77 approved release items** + **4 handover docs** + **2 HOLD** + **35 excluded/unrelated** — see §4. |
| Localhost | `vite-dev`, http://localhost:5173 (DEV Supabase). Restarted and serving without errors (VERIFIED). |
| Owner functional QA | **Localhost QA COMPLETED and approved by the Owner (OWNER-REPORTED 2026-11-28)** for the 2026-11-27/28 scope. **PENDING:** actual upload/save QA of **Spec Upload** and **Descriptions** (Admin → Products & Inventory) — not yet exercised with a real upload and save; **Owner DEV QA** of the deployed build. Claude never signs in. |

### 1a. DEV deployment 2026-11-28 (Owner-approved; VERIFIED by Claude)
- **Source:** `E:\iso-export-catalogtools-1128-src` only (never the working tree). Scope re-checked before building: 69 tracked files + 8 new vs HEAD; working tree still 118 uncommitted items.
- **Environment check before build:** project `.env.local` → Supabase **`acwatgxkcyrdxpcljxjb` (DEV)** (keys not printed); the export's `.env.production.local` (PROD) is not loaded by a development build.
- **Build:** `.env.local` copied in → `npm run build:dev` (tsc + vite, PASS) → `.env.local` deleted again. Assets: entry **`index-CrDiNz7F.js`**, Admin **`AdminApp-CL3va68h.js`**, CSS `index-7jUc88ED.css` (unchanged), runtime `rolldown-runtime-W7wSyTde.js`.
- **Hosting guard:** `GCLOUD_PROJECT=isolutions-development-cb1ea` → OK (DEV Supabase); `GCLOUD_PROJECT=isolutions-pakistan-production` → BLOCKED (exit 1), as required. (The PROD ref string in the bundle is only the built-in environment table in `supabaseEnvironment.ts`.)
- **Deploy:** `npx firebase deploy --only hosting --project isolutions-development-cb1ea --non-interactive` → predeploy guard OK → 123 files, 9 new uploaded → release complete. **DEV URL: https://isolutions-development-cb1ea.web.app** (also `isolutions-development-cb1ea.firebaseapp.com`).
- **Previous DEV build (for rollback via the Firebase Hosting release history):** entry `index-CX5ZrGfx.js` (VERIFIED live just before the deploy), Admin `AdminApp-Da_xqnP2.js` (per the 2026-11-26 record) — the 2026-11-26 source.
- **Verification:** all **123 `dist` files byte-identical** on live DEV; HTTP 200 for `/`, `/shop`, `/shop?brand=realme`, `/shop?category=mobile-phones&brand=samsung`, `/collections/deals`, `/collections/mobile-phones`, `/checkout`, `/robots.txt`, `/sitemap.xml`, `/admin`, `/admin/login`, `/admin/products`, `/admin/products?view=quick-stock`, `/admin/products/add`, `/admin/spec-upload`, `/admin/description-upload`, `/admin/orders`. Live Admin chunk contains Quick Stock Edit and the storage "Custom…" option and **no** removed routes (`/admin/stock-update`, `/admin/bulk-import`, `/admin/catalog-readiness`, `/admin/subcategory-upload`, `/admin/android-list-formatter`) and **not** the excluded `/admin/specs-images` route. Anonymous storefront on live DEV: `/shop?brand=realme` → white header "Realme", breadcrumb Home › Shop › Realme, "1 product", no black hero, no console errors. (Removed admin addresses still return 200 because of the SPA rewrite, but no page is mounted for them.)
- **No migration, no Edge Function change, no database write, no PROD change.**

### 2. Owner-approved changes completed 2026-11-27/28 (localhost QA PASS, OWNER-REPORTED; DEV deployed; PROD pending)
1. **Retired admin modules removed** (pages, routes, menu entries, stale links, exclusive libraries, obsolete tests): Android List Formatter, Android Stock Update (`/admin/stock-update`), iPhone Stock, Gadgets Stock, Tablets & MacBooks Stock, Bulk Subcategories (`/admin/subcategory-upload`), unused `LiveVariantEditor`, **Bulk Import** (`/admin/bulk-import`, incl. `PrepareImportWorkbook`, `catalogImport`, `catalogMasterImport`, `xlsxCompatibility`) and **Catalog Readiness** (`/admin/catalog-readiness`). Products & Inventory menu = **Catalog · Spec Upload · Descriptions**. Dashboard "Bulk import" quick action removed; both "Draft products" dashboard links now open `/admin/products`. Catalog live-product message now points to the Variants & Pricing table. **All database RPCs are kept** (`apply_android_stock_phone`, `apply_iphone_stock_phone`, `apply_tablet_stock_product`, `apply_gadget_stock_product`, `create_phone`, `admin_assign_product_subcategories`, `apply_catalog_bulk_import_v2`); no data changed. Kept shared libs: `stockListDelta` (HOLD), `stockListDraft`, `stockUpdateApply(+Db)`, `stockUpdateWording`, `supplierListBlocks`, `catalogSheet`, `catalogWorkbook`, `bulkCatalog`, `commercialDefaults`, `variantFacts`, `unloadGuard`.
2. **Variants & Pricing already covers live stock / visibility / new variants** (VariantManager + `apply_product_variant_edits`, PROD-live since 2026-11-24) — the reason the stock modules could be removed. Known gap: a new iPhone variant gets SIM configuration NULL (blank = NULL rule).
3. **Quick Stock Edit** — a mode of the Catalog list (`/admin/products?view=quick-stock`, button "Quick Stock Edit"; no new route). Filters category / brand / model (max 60 products loaded); variants grouped by product + RAM/storage; inline price, stock and colour-wise Visible; "Same price / Same stock → Apply" per RAM/storage group; Review → Save (Confirm) → **one `apply_product_variant_edits` call per edited product**, each all-or-nothing, read back with `verifyVariantEdit`; a refused product keeps its edits. Uses `buildVariantEditPlan` unchanged; any change the Owner did not make there (other field, untouched variant, untidy stored value) blocks that product. Owner only. Files: `src/lib/quickStockEdit.ts`, `src/admin/QuickStockEdit.tsx`, `readEditorVariantsForProducts` in `src/lib/variantEditorDb.ts`.
4. **Colour selection in Variants & Pricing** — searchable list (native datalist) of real-catalog colour names (`readCatalogColourNames`, read-only) + free entry ("New colour" note). Exact whole-value abbreviations only: Blk→Black, Blu→Blue, Grn→Green, Wht→White, **Volt→Violet**, Titn→Titanium; exact catalog match takes the catalog spelling; Jet Black / Sky Blue / Light Violet / Cobalt Violet stay distinct. Only colour boxes the Owner typed in (incl. **retyping the stored value**, e.g. retyped "Volt" → "Violet") and new variants are standardised; untouched stored colours are never renamed. Duplicates refused by the existing validation. No mapping engine; HOLD `colourAliases.ts` and `catalogColors.ts` untouched. File: `src/lib/colourChoices.ts`.
5. **Add Product page polish** (UI/CSS only): four numbered sections, responsive grids (no overlap; fieldset/inputs `min-width:0`), uniform 36 px controls, tinted locked category defaults, variant cards with Remove in the header, one-line spec rows. Logic diff verified as markup/class-only.
6. **Storage dropdown** in Add Product and Variants & Pricing for mobile phones, tablets and laptops: 64 GB · 128 GB · 256 GB · 512 GB · 1 TB + Custom… (free text). Stored values not exactly an option show under Custom unchanged. Files: `src/lib/storageChoices.ts`, `src/admin/StorageSelect.tsx`.
7. **Storefront `/shop` modern header** — every `/shop` address (Shop By Brands `/shop?brand=…`, category, search, price) uses the existing white `CollectionHeader` + `shop-page-brand` layout; the old black "Shop." hero is removed. Titles: "<Brand> Phones" (unchanged), "<Brand> <Category>", "<Brand>", "<Category>", "Results for “…”", "Shop". Filters, URL parameters, results, empty states and the mobile filter sheet unchanged. **Deals page (`/collections/deals`) not modified.** VERIFIED on localhost (anonymous storefront, desktop 1366 px + mobile).

### 3. Release scope (isolated, in `E:\iso-export-catalogtools-1128-src`)
- `git --work-tree=E:\iso-export-catalogtools-1128-src diff --ignore-cr-at-eol --stat HEAD -- . ':!*.md'` → **69 tracked files** (39 deleted, 28 whole-file changes, 2 split files) **+ 8 new files** — VERIFIED.
- **Split files:** `src/admin/AdminApp.tsx` = working copy **minus** the excluded `/admin/specs-images` hunk (its only added line vs HEAD is `navDisplayName = {}`); `scripts/androidSmartStockUpdate.test.mjs` = **HEAD version minus** its two page-source tests of the removed Stock Update page (HOLD alias hunks NOT included).
- **Not in the release:** `src/lib/stockListDelta.ts` + `src/lib/colourAliases.ts` (HOLD), `scripts/specificationBulkUpload.test.mjs` hunk, all official-source / Realme C75x / robots tooling, `audit-reports/`, `experimental/`, migration `202611270001`, the four docs (committed separately after a rollout).
- **Export checks (VERIFIED):** `npx tsc -b` PASS; ESLint on the 14 changed source files 0 errors (4 pre-existing storefront warnings); **490 focused tests PASS / 0 fail** (33 files: every changed/new test + variant editor, RPC, manual product, brands, banners, dashboard, category filter, spec and description upload).
- Built-in rollback: Worker `31e32421`… is the current rollback; after a deploy the new rollback = `bf9ca546`.

### 4. Uncommitted work — 118 items
- **Approved release scope (77):** 39 deletions, 28 modified, 2 mixed (`AdminApp.tsx`, `androidSmartStockUpdate.test.mjs`), 8 new — exactly the export's scope (§3).
- **Handover docs (4):** this update.
- **HOLD (2 files + hunks):** `src/lib/colourAliases.ts`, `src/lib/stockListDelta.ts`, alias hunks in `scripts/androidSmartStockUpdate.test.mjs`.
- **Excluded / unrelated (35):** `scripts/specificationBulkUpload.test.mjs` hunk; `/admin/specs-images` hunk (inside `AdminApp.tsx`); official-source tooling (`scripts/fetch-official-sources.mjs`, `scripts/official*.test.mjs` ×4, `src/admin/Official*.tsx` ×3, `src/lib/official*.ts` ×7, `src/data/officialSourceSnapshots.json`); Realme C75x tools (`scripts/fetch-realme-c75x-specs.mjs`, `scripts/realmeC75x*.test.mjs` ×4, `src/admin/RealmeC75x*.tsx` ×4, `src/lib/realmeC75x*.ts` ×4, `src/data/realmeC75xOfficialSpecs.json`); `src/lib/robotsTxt.ts`; `audit-reports/`; `experimental/`; `supabase/migrations/202611270001_stock_list_mappings.sql` (no longer needed).
- Permanently deleted untracked formatter files (Owner-approved removal): `AndroidListFormatter.tsx`, `AndroidBulkReview.tsx`, `androidListFormatter(Engine).ts`, `androidStockReview(Db).ts`, `stockListMappingsDb.ts`, `exactColourMatch.ts`, `androidListFormatter.test.mjs` (copies of the earlier Bulk Review experiment remain in `experimental/`).
- Git-ignored: `.env.local`, `.env.production.local`, `.claude/launch.json`, `dist/`. **Never deploy the working tree or its dist.**

### 5. QA record
- **Technical (Claude, VERIFIED):** export `tsc` / ESLint / 490 focused tests (§3); working-tree focused suites per feature; one full `npm test` earlier on 2026-11-27 after the stock-module removal = 1320 / 1322 (the 2 failures are pre-existing: `pdpSpecifications.test.mjs:52`, `phase4.test.mjs:163` — same known failures as the 2026-11-26 baseline); storefront `/shop` variants checked on localhost (titles, breadcrumbs, counts, results, no hero, Deals unchanged); Add Product layout checked on a static copy of its markup with the real `admin.css` (1366 px and 390 px: no overflow, no overlap, uniform 36 px controls); new admin modules transform and serve on localhost.
- **Owner functional QA on localhost — COMPLETED (OWNER-REPORTED 2026-11-28):** Quick Stock Edit; Variants & Pricing colour list + Volt→Violet retype + storage dropdown; Add Product layout; Catalog / Dashboard after the module removals (menu = Catalog · Spec Upload · Descriptions); `/shop?brand=…` pages.
- **PENDING (Owner):** actual upload/save QA of **Spec Upload** and **Descriptions** (a real file uploaded and saved); **Owner DEV QA** on https://isolutions-development-cb1ea.web.app.
- **DEV deploy checks — DONE (§1a).** **PROD (pending, needs approval):** build:prod / guard / chunk comparison / byte-identical / route checks per §7 of the 2026-11-26 section, then Owner PROD visual QA.

### 6. Known issues / notes
- **Pre-existing (not changed):** Variants & Pricing tidies an untouched non-standard RAM/storage on any save of that product (e.g. stored `1TB` → `1 TB`, `8GB` → `8 GB`); it is listed in Review before Confirm. Quick Stock Edit blocks such products instead. Fixing the shared validation needs a separate Owner decision.
- **Pre-existing:** at 1366 px every storefront page (incl. Deals) is 11 px wider than the viewport, caused by the site-wide trust ticker; the `/shop` layout itself does not overflow.
- Old bookmarks to the removed admin routes no longer open those pages after release.
- "Volt" is not offered in the colour list (it standardises to Violet); stored "Volt" variants keep their name until the Owner retypes the colour.
- Quick Stock Edit loads at most 60 products at once (narrow the filters).
- Unused `.shop-hero` CSS left in `styles.css` (no refactor requested).
- ESLint: 4 pre-existing storefront hook warnings.
- DEV migration-history discrepancy: still **UNVERIFIED** (see 2026-11-27 §1) — irrelevant to this release (no migration), but check read-only before any future migration.

### 7. Next steps (each needs explicit Owner approval)
1. ~~Owner functional QA on localhost~~ — DONE (OWNER-REPORTED); still PENDING: Spec Upload / Descriptions actual upload-save QA.
2. ~~DEV deploy~~ — DONE 2026-11-28 (§1a) → **Owner DEV QA PENDING** (incl. Spec Upload / Descriptions upload-save).
3. Approve PROD deploy from the same export (`wrangler deployments status` → `npm run build:prod` → guard → chunk comparison → `wrangler deploy`) → PROD verification → Owner PROD visual QA.
4. Approve Git commit of exactly the export's scope via a temporary index (§7.6 of the 2026-11-26 section), push, then update and commit these four docs.
5. Decide: delete the unused migration file `202611270001_stock_list_mappings.sql`; whether to fix the pre-existing RAM/storage tidy-on-save behaviour.

### 8. Rules (unchanged)
Owner = Muhammad Junaid, final decision-maker; every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs explicit Owner approval; DEV first, then PROD; never transfer DEV test data to PROD; the Owner performs functional QA in his own browser (Claude never signs in or enters passwords); Claude deploys only from a clean export (never the working tree) following §7 of the 2026-11-26 section; never expose secrets; do not commit HOLD work or audit artifacts; update all four handover docs after every rollout.

---

## 2026-11-27 FINAL CHECKPOINT — PREVIOUS (historical; superseded by the 2026-11-28 checkpoint above where they differ — the Android List Formatter it describes was removed)

> Written for a completely fresh Claude Code / ChatGPT (GPT Analyzer) session with no chat history. VERIFIED = checked by Claude on 2026-11-27; OWNER-REPORTED = told by the Owner; UNVERIFIED = reported but not checked. Everything below this section is historical; where it differs, this section wins. **Nothing in this checkpoint was committed, pushed, deployed, migrated or written to any database by Claude.**

### 1. State at a glance
| Item | Value |
|---|---|
| Git branch / HEAD | `feature/checkout-orders-shipping`; HEAD **`a4cad98`** "docs: 2026-11-26 final checkpoint handover" on code commit **`59c370e`**; **0 unpushed** (VERIFIED 2026-11-27). This 2026-11-27 handover update is itself uncommitted (the four docs are modified in the working tree). |
| PROD baseline | **Unchanged since 2026-11-26** (no deploy, no migration on 2026-11-27): Worker `isolutions-pakistan-test` **`bf9ca546-0fba-4835-9461-13931d7a6126`**, rollback **`31e32421-f0a1-4323-b35d-378ce1b278ee`**, PROD-live source `E:\iso-export-editors-1126-src` (ONLY baseline for the next deploy). Git `59c370e` = PROD code. |
| DEV hosting | Unchanged since 2026-11-26 (Firebase `isolutions-development-cb1ea`, same source as PROD). The 2026-11-27 work exists on **localhost only**. |
| Migrations | Recorded on 2026-11-26: local = DEV = PROD = **83** applied. Local folder now has **84** files: the extra one is `202611270001_stock_list_mappings.sql` — **PREPARED, NOT APPLIED on DEV or PROD.** |
| DEV migration-history discrepancy | **UNVERIFIED.** An older note says the DEV remote migration history stops at `202609110001` and that `supabase db push` against DEV could replay a destructive reset; the 2026-11-26 checkpoint instead recorded DEV = 83 via `migration list`. Not re-checked on 2026-11-27. **Do not repair, push or apply anything** until a fresh read-only `npx supabase@3.4.0 migration list --remote=acwatgxkcyrdxpcljxjb` is run and the Owner approves a plan. |
| Localhost | `npm run dev` (launch config `vite-dev`, port 5173, `.env.local` = DEV Supabase). **Android List Formatter: http://localhost:5173/admin/android-list-formatter** · Android Stock Update: http://localhost:5173/admin/stock-update (both need the Owner's own sign-in; Claude never signs in). |
| Uncommitted | **49 items** — see §5. |
| Tests | **231 focused tests PASS** (VERIFIED 2026-11-27): `scripts/androidListFormatter.test.mjs` 12/12 (incl. in-memory replay of all 84 migrations), the existing Android Stock Update suites (`androidSmartStockUpdate`, `stockListDelta`, `stockListDraft`, `stockListExcel`, `stockListSpelling`, `stockUpdateApply`, `stockUpdateWording`), `variantEditor*`, `bundleOffers`, `manualProductAllCategories`, `securityRls`. `npx tsc -b` PASS; ESLint 0 errors on changed files. |
| Owner functional QA | **PENDING** — Android List Formatter and the restored Android Stock Update (with the one new rule) on localhost. |

### 2. Android List Formatter (localhost, uncommitted) — `/admin/android-list-formatter`
Workflow: **Paste Raw Supplier List → Generate Clean Data → Resolve Exceptions → Copy Backend-Ready Output → paste into the existing Android Stock Update.** Admin menu item "List Formatter" (just above "Stock Update").
- **Generate** reads (read-only) active brands, the catalog (`loadCatalogForDelta`, same as Stock Update) and the saved mappings. Smart Formatting (`src/lib/androidListFormatter.ts`) tidies WhatsApp text: fancy/fullwidth digits, emojis, `*bold*`/`_italic_`, bullets, prices written `@`, `Rs.`, `PKR`, `= 55,000/-`, `- 39,500`, `45k`; RAM forms `8gb 256gb` → `8/256`; `5G` written after the capacity moves into the model; unknown brand headings are kept as headings. It never invents a model, colour, RAM or price.
- **Engine** (`src/lib/androidListFormatterEngine.ts`): applies saved mappings and this list's corrections, then writes ONE clean line per phone/size/price with the website's **exact** names (e.g. `Samsung A57 12/512 Violet @ 204500`), and re-runs the Stock Update's own comparison (`buildStockDelta`) on that output so the exceptions shown are exactly what the Stock Update will see.
- **Exceptions table** (`src/admin/AndroidBulkReview.tsx`, reused/adapted from the experimental Bulk Review): one compact table, one row per issue (all colours of a supplier line = one row), only the field that fixes it, one **Apply All & Regenerate** button; entered corrections stay in their boxes. Shown only: unknown colour words, credible colour-name mismatches (Blue vs Sky Blue, Jet Black vs Black — must be decided), misspelt/unknown models, new phones, extended RAM, missing colour/model/RAM/storage/price, unusual prices (>30 % vs website or vs same size, < Rs 3,000, > Rs 2,000,000 — never corrected; must be confirmed or corrected), brands not on the website. A recognised colour clearly different from the phone's colours (Black vs Silver, Light Green) is a new variant without a question. Exact existing colours are written with the website's spelling without a question.
- **Saved permanently** (table `public.stock_list_mappings`): colour decisions (same as existing / new colour / different colour / typed name), model decisions (same as website phone / new phone / typed name), RAM decisions (physical RAM for an extended "8+8"), and the rule "8+8 = 8 GB physical RAM". **Never saved: prices, stock, availability** (the table has no such column). Prices, missing colours, typed sizes and skips apply to the current list only.
- **Never reversed:** a "same as existing colour" decision is applied only while that colour still exists on the phone. Example (VERIFIED in tests): the Owner-approved website rename **Volt → Violet** — an older decision "Cobalt Violet = Volt" is not applied any more; the line becomes a question offering "Violet"; "Volt" is never written back. A "same as website phone" decision is likewise applied only while that phone exists.
- **Writes from this page:** saving/forgetting mappings (Owner only, names and decisions only) and **Add brand** (writes the `brands` table immediately after its own Confirm; the dialog says so). No product, variant, price, stock, image, specification or order is written here — Android Stock Update stays the only stock writer, with all its existing safeguards. Colour renaming of existing variants is NOT offered on this page (Catalog / Variant Editor only).
- **Before the migration is applied** the page reports "saved-mappings table not installed" and keeps decisions in **that browser only** (localStorage key `isolutions.android-list-formatter.mappings.v1`).
- Other files: `src/lib/stockListMappingsDb.ts` (read / upsert on `(kind, match_key)` / delete), `src/lib/androidStockReview.ts` (grouping, credible-mismatch rule), `src/lib/androidStockReviewDb.ts` (Add brand; also contains an unused Variant-Editor-based colour rename helper), route + menu hunk in `src/admin/AdminApp.tsx`.

### 3. Android Stock Update — restored + ONE Owner-approved rule (localhost, uncommitted)
- `src/admin/StockListUpdate.tsx` is the **committed version plus one rule** (Owner decision 2026-11-27, `src/lib/exactColourMatch.ts`): a colour the parser flags only because of its wording (e.g. multi-word "Light Blue") is not a question when it is **exactly** a colour the matched phone already has; such rows get an automatic "colour accepted as written" for that check only (never saved with the list). Unknown colours, colours the phone does not have, and every other problem are held exactly as before. All existing gates, both update modes and the confirmation dialog are unchanged.
- Why: without it, clean formatter output with multi-word website colours would still need a manual click per line.
- Still asked once in Stock Update (by design): creating a confirmed **new phone**, and a new multi-word colour accepted as new (until that variant exists on the website); "All Colours" lines.
- `src/lib/stockListDraft.ts` is back to its committed version.
- **Preserved experimental work (not used by the app):** `experimental/android-stock-update-bulk-review-2026-11-27/` — the 2026-11-26/27 in-page Bulk Review versions of `StockListUpdate.tsx`, `stockListDraft.ts`, `AndroidBulkReview.tsx`, `androidStockReview.ts`, their diffs vs HEAD (`*.patch`), the old test `androidStockSimplify.test.mjs` (moved out of `scripts/`, so `npm test` does not run it) and a README. Do not delete; do not deploy.

### 4. Migration prepared, NOT applied — `supabase/migrations/202611270001_stock_list_mappings.sql`
Additive only: one table `public.stock_list_mappings` (`kind` colour|model|ram, `match_key`, `product_slug`, `listed_value`, `website_value`, `decision` same|rename|new|distinct, `approved_by`, timestamps; unique `(kind, match_key)`; `set_updated_at` trigger). RLS: **Owner only** (`public.is_site_owner()`) for select/insert/update/delete; anon has no access; Admin staff see nothing and cannot write (VERIFIED in the in-memory replay). No price/stock/availability column. Applying it needs explicit Owner approval, DEV first, using the §7 method of the 2026-11-26 section — and only after the DEV migration-history discrepancy (§1) is checked read-only.

### 5. Uncommitted work — 49 items (do NOT commit without the Owner's approval of that specific work)
- **2026-11-27 Android List Formatter (11):** `src/admin/AndroidListFormatter.tsx`, `src/admin/AndroidBulkReview.tsx`, `src/lib/androidListFormatter.ts`, `src/lib/androidListFormatterEngine.ts`, `src/lib/androidStockReview.ts`, `src/lib/androidStockReviewDb.ts`, `src/lib/stockListMappingsDb.ts`, `src/lib/exactColourMatch.ts`, `scripts/androidListFormatter.test.mjs`, `supabase/migrations/202611270001_stock_list_mappings.sql`, and the modified `src/admin/StockListUpdate.tsx` (one rule).
- **Shared file with mixed hunks:** `src/admin/AdminApp.tsx` — the formatter route + menu hunk (new) AND the older excluded `/admin/specs-images` hunk (deliberately NOT deployed). Split hunks when committing/deploying.
- **Preserved experimental work:** `experimental/` (one folder, see §3).
- **Previously excluded 37 items (unchanged):** HOLD colour aliases — `src/lib/colourAliases.ts`, alias hunks in `src/lib/stockListDelta.ts` + `scripts/androidSmartStockUpdate.test.mjs` (files untouched since 22–23 Nov, VERIFIED); deprecated/one-off tooling — official-source files (`scripts/fetch-official-sources.mjs`, `src/admin/Official*.tsx`, `src/lib/official*.ts`, `src/data/officialSourceSnapshots.json`, `scripts/official*.test.mjs`), Realme C75x tools (`*realmeC75x*`, `scripts/fetch-realme-c75x-specs.mjs`, `src/data/realmeC75xOfficialSpecs.json`), `src/lib/robotsTxt.ts`, the `scripts/specificationBulkUpload.test.mjs` hunk; audit artifacts `audit-reports/`.
- Run `git status --short` (49 lines) to confirm. Git-ignored local files: `.env.local`, `.env.production.local`, `.claude/launch.json`, `dist/`, `scratch/` — never deploy the working tree or its dist.

### 6. Owner-reported catalog work and pending items (2026-11-27)
- **Owner-approved supplier-list corrections, brand additions and completed PROD colour renames: see §6a–§6c below (OWNER-REPORTED).** Claude made **no** database write, rename or brand addition.
- **PENDING — PROD Android stock update** with the current supplier list (Owner action through Android Stock Update; not done by Claude).
- **Acceptance criteria still open for the formatter:** (a) process the Owner's **current supplier list** on localhost and save the approved mappings; (b) process the same list again → zero repeated matching corrections; (c) verify saved mappings in a second browser/device — **needs the migration applied on DEV** (until then decisions are browser-only). Sample-data equivalents of (a)–(c) PASS in tests.
- **Limitations:** first sight of a new supplier wording needs one approval; new phones and new multi-word colours are confirmed once in Stock Update; unusual prices, missing information, possible renames and "All Colours" are always asked; catalog reading needs the Owner's sign-in.
- **FUTURE TASK — Realme Gift Box (Rs. 750) website image** (OWNER-REPORTED; excluded from the Android Stock Update; not started).

### 6a. Confirmed Owner decisions for the current supplier list (OWNER-REPORTED 2026-11-27; Claude made none of these database changes)
- **Supplier list type:** a **complete recurring stock list** (use Android Stock Update mode "Complete stock list" for it; that mode hides Android variants not in the list — review the hide list before confirming).
- **Approved prices (PKR) — THIS supplier list only** (price and availability confirmations are never saved as permanent mappings):
  | Phone | Price |
  |---|---|
  | Samsung Flip 5 | 228,000 |
  | Samsung Tab A11 4/64GB WiFi | 45,000 |
  | Xiaomi 17T | 225,000 |
  | Realme Note 60x | 32,900 |
  | Realme C100x 6/128GB | 61,500 |
  | Tecno Camon 50 Pro | 104,000 |
- **Approved colours:** Honor 20c — Forest Green, Sunrise Gold, Midnight Black · Vgotel Smart 9 Pro — Blue, Gold, White · itel A200 — supplier "Titn" = **Titanium** · **Volt → Violet** (website rename; never reverse) · **Preserve as separate, existing names: Light Violet, Ice Blue, Cobalt Violet, Sky Blue** (never merge or rename them).
- **Approved physical RAM:** Realme Note 60x = **4/64GB** · ZTE A36 = **4/64GB**.
- **Approved separate models (never merge with similar names):** Samsung A17 5G · Vivo V80 · itel A200 · itel City 200s.
- **Excluded:** Realme Gift Box (Rs. 750) — not part of the Android Stock Update; its website image is a FUTURE task.
- **Formatter note:** these colour / RAM / model decisions are the kind the Android List Formatter saves permanently once approved in its table (after migration `202611270001` is applied; until then browser-only). The approved prices above are list-only and must be entered/confirmed for this list, never saved.

### 6b. Completed PROD changes (OWNER-REPORTED 2026-11-27; not performed or re-verified by Claude)
- **Brands:** **Villaon, Sego, Dcode** created on PROD as **active real brands**.
- **Oppo A6k:** variants **MB161, MB163, MB165** renamed **Volt → Violet**.
- **Oppo Reno 16 5G:** **MB176**, and **Oppo Reno 16f 5G:** **MB174**, renamed **Volt → Violet** — supported by the subsequent PROD preview showing **five fewer new and hidden variants**.
- **Infinix Hot 70:** no existing Volt variant; **no manual change required**.
- Renames were in place (same variants), so SKUs, images, stock and order history are kept.

### 6c. Still PENDING
- **PROD Android stock update** with this supplier list (Owner action in Android Stock Update, complete-list mode; apply the approved prices / colours / RAM above; Realme Gift Box excluded).

### 7. OPEN / HOLD / CLOSED (carried forward + 2026-11-27)
- **OPEN (Owner):** functional QA of the Android List Formatter + restored Stock Update on localhost; the formatter acceptance criteria (§6); approval (or not) to apply `202611270001` on DEV, then PROD; the PROD Android stock update (§6c, complete-list mode, approved decisions §6a); PROD visual QA of the six 2026-11-26 features; first real PROD use of the Banner / Bundle editors; PROD visual QA of the PDP canvas + 12 % inset.
- **OPEN:** Android catalog audit staff verification (2026-11-24 audit, `audit-reports/`) and the Owner decisions that follow; DEV migration-history discrepancy (UNVERIFIED).
- **PENDING (decision):** Gaming category mapping (PlayStation/Xbox pages are title-search only).
- **HOLD:** colour aliases (`colourAliases.ts` + hunks — never merge blindly; the formatter's saved mappings are the intended replacement) · Gmail order-notification QA · other Website Editor modules (Announcement Bar, existing-section editing, + Add Section).
- **FUTURE:** Realme Gift Box website image requirement.
- **KNOWN / no development requested:** Pistachio thumbnail / low-res source; opaque off-white uploads show a light rectangle on the PDP; PlayStation/Xbox title search may list accessories.
- **CLOSED:** everything closed in the 2026-11-26 and earlier checkpoints (incl. Homepage Banner Editor HOLD lifted 2026-11-26). The in-page Android Stock Update Bulk Review experiment (2026-11-26/27) is **superseded** by the separate formatter (preserved, not used).

### 8. Rules for the next session (unchanged)
Owner = Muhammad Junaid, final decision-maker; every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs explicit Owner approval; DEV first, then PROD; never transfer DEV test data to PROD; the Owner performs functional QA in his own browser (Claude never signs in or enters passwords); Claude deploys only from a clean export (never the working tree) following §7 of the 2026-11-26 section; never expose secrets; do not commit HOLD work or audit artifacts; update all four handover docs after every rollout.

---


## 2026-11-26 FINAL CHECKPOINT — PREVIOUS (historical; superseded by the 2026-11-27 checkpoint above where they differ)

> Written for a completely fresh Claude Code / ChatGPT (GPT Analyzer) session with no chat history. VERIFIED = checked by Claude on 2026-11-26; OWNER-REPORTED = told by the Owner. Everything below this section is historical; where it differs, this section wins.

### 1. State at a glance (VERIFIED 2026-11-26)
| Item | Value |
|---|---|
| Git branch | `feature/checkout-orders-shipping` (upstream `origin/feature/checkout-orders-shipping`) |
| Git HEAD | the **docs commit "docs: 2026-11-26 final checkpoint handover"** (pushed), directly on top of code-sync commit **`59c370e`** (pushed). Run `git log --oneline -3` to confirm. **0 unpushed.** |
| PROD-live code commit | **`59c370e`** — its code tree is file-for-file identical to the PROD-live source `E:\iso-export-editors-1126-src` (export-only files differ: `wrangler.jsonc`, `.env.production.local`, docs). **Git = PROD.** |
| PROD Worker | `isolutions-pakistan-test` version **`bf9ca546-0fba-4835-9461-13931d7a6126`** (100%) — entry `index-DWDDvP5a.js`, CSS `index-7jUc88ED.css`, Admin `AdminApp-DZ-2e3MF.js` (live files byte-identical to the export's `dist`) |
| PROD rollback | **`31e32421-f0a1-4323-b35d-378ce1b278ee`** → `npx wrangler@4.150.0 rollback 31e32421-f0a1-4323-b35d-378ce1b278ee` (run from a clean export folder). Note: a frontend rollback does NOT undo the two 2026-11-26 migrations; both are additive and safe to keep with the older frontend. |
| Earlier Workers (newest first) | `31e32421` Gadgets Smart List Formatter · `1e4d040c` Gadgets GPT sheet + Excel fallback · `c7387874` PDP product inset · `4322b232` typed-confirmation dialogs · `8a7c9159` PDP canvas |
| DEV hosting | Firebase `isolutions-development-cb1ea` — entry `index-CX5ZrGfx.js`, CSS `index-7jUc88ED.css`, Admin `AdminApp-Da_xqnP2.js` (same source as PROD, built with DEV Supabase) |
| Migrations | local **83** = DEV `acwatgxkcyrdxpcljxjb` **83** = PROD `nlxfwppywxumymbjkvwt` **83**; 0 pending. Newest: `202611250001_product_fast_delivery_badge`, `202611250002_site_content_bundle_offers` (both applied DEV then PROD on 2026-11-26; read-only data fingerprints identical before/after on both). Check: `npx supabase@3.4.0 migration list --remote=<ref>` (read-only). |
| Edge Functions | `cloudinary-upload-signature` with the Owner-only `siteAsset` target is **already deployed on DEV and PROD** (deployed source downloaded and compared on 2026-11-26: identical to the repo, `_shared/admin.ts` + `_shared/cors.ts` identical). No Edge Function deploy was needed. |
| PROD-live source folder | **`E:\iso-export-editors-1126-src`** — the ONLY baseline for the next deploy (its `node_modules` is a junction to `E:\iso-export-s26fe-final-1124-src\node_modules`; do not delete that folder). Previous baseline `E:\iso-export-listformatter-1125-src` = rollback source for Worker `31e32421`. |
| Uncommitted | **37 items, all intentionally excluded** (4 modified + 33 untracked) — see §5 |

### 2. Completed 2026-11-26 — DEV + PROD LIVE, committed in `59c370e` (Owner DEV QA PASS, OWNER-REPORTED)
1. **Fast Delivery badge + Admin toggle.** Column `products.is_fast_delivery boolean not null default false` (migration `202611250001`; OFF for every existing and new product). PDP: fixed compact pink/yellow "Fast Delivery" badge on the right of the price row (design and text fixed, not editable); OFF = not rendered. Admin → Catalog → product editor → **Product Badge → Fast Delivery ON/OFF**: saves that one column immediately (publication status and other edits untouched); disabled for unsaved new products. The storefront reads the flag with a public `products` select (RLS: published products only); any failure = OFF. The localhost-only `?fastDeliveryPreview=1` override was removed before deployment. Display only — shipping fees/rules unchanged. Files: `src/lib/catalog.ts`, `src/admin/AdminCatalog.tsx`, PDP hunk in `src/StorefrontApp.tsx`, CSS in `src/styles.css`.
2. **Product image hover.** Shop / Category product cards (`ProductCard`) show the product's next existing image on mouse hover with a 0.35 s fade and restore on leave; no second image = unchanged; pointer devices only (`@media (hover:hover)`), so phones/tablets keep the primary image. Homepage cards already had this. PROD check: 295 of 335 shop cards have a second image.
3. **Product model names.** Dark Navy `#003459`, Poppins SemiBold 600, underline on hover only — Shop/Category cards and Homepage Flash Sale / Featured / Accessories cards. Font sizes stay on the existing responsive rules. Poppins 600 is loaded from Google Fonts in `index.html` (only weight 600). The CSS block sits just before the `/* PDP main image auto-fit` section of `styles.css` (not at end of file — several PDP source-check tests slice the stylesheet from their marker to EOF).
4. **"Tablets, MacBooks & Gaming" menu.** Desktop mega menu: four equal top-aligned columns iPad · Android Tablets · MacBooks · **Gaming** (plain heading → PlayStation, Xbox); right-side image kept. Mobile drawer: same items with a small "GAMING" label. Links `/collections/laptops-tablets?type=playstation|xbox` are **title-search pages** (`filters.search`), because no gaming category exists. Existing URLs unchanged. **Gaming category mapping is PENDING** — do not create categories or move products without separate Owner approval.
5. **Homepage Banner Editor** (Admin → Homepage → **Homepage Banners**, `/admin/homepage-banners`, Owner only). See §3.
6. **Bundle Offers Editor** (Admin → Homepage → **Bundle Offers**, `/admin/bundle-offers`, Owner only). See §3.

**QA (actual):** export checks — `tsc -b` PASS; ESLint 0 errors (5 known warnings); 791 focused tests, only the 3 failures that also fail on the untouched previous PROD source (`phase4` ×2 Cartesian/featured, `pdpSpecifications` ×1 "component"); new `scripts/bundleOffers.test.mjs` 8/8 (includes an in-memory replay of all migrations: Owner-only writes, validation, other scopes untouched). DEV: frontend byte-identical, routes 200, storefront checks (titles, hover, menu) PASS; **Owner performed the functional DEV QA in his own browser and approved all six features (OWNER-REPORTED)** — Fast Delivery ON/OFF, Banner Editor and Bundle Offers Editor flows. PROD (technical, anonymous): assets byte-identical; `/`, `/shop`, PDP, PlayStation collection, `/collections/bundle-offers`, `/checkout`, `/admin/login`, `/admin/homepage-banners`, `/admin/bundle-offers`, `robots.txt`, `sitemap.xml` all 200; `www` → root 301; homepage shows the built-in banners and the built-in four bundle tiles + banner (nothing published on PROD); menu, navy Poppins titles, hover live; PDP badge hidden (all products OFF), flag read 200; no console errors. No PROD content was published and no DEV test data was copied to PROD. **PROD Owner visual QA of the six features: OPEN (Owner's own browser).**

### 3. Website editors — Owner workflow (Admin Studio → Homepage)
Both editors use the shared Website Editor tables (`site_content_versions`, `site_assets`), Owner-only RPCs (`save_site_content_draft`, `publish_site_content`, `restore_site_content_version`, `get_site_content_admin`) and the published-only public read `get_published_site_content(scope)`. Nothing published / read failure / unusable data = the built-in content (today's look). Uploads: signed direct Cloudinary upload (Edge Function `cloudinary-upload-signature` with `{ siteAsset: true }`, Owner only) into `<root>/site/<uuid>`, then `register_site_asset`; JPG, PNG, WebP or AVIF up to 25 MB. Replaced images are kept in Cloudinary (needed for Restore); no automatic cleanup.

**Homepage Banners** (`scope = homepage`): built-in default = the 7 existing slides. Per banner: desktop image (**2000 × 839 px recommended**), optional mobile image (**1122 × 1402 px**; desktop image used when empty), alt text (required), optional heading / button text / internal link, enable/disable, Up/Down order, add (max 12) / remove. Live Desktop/Mobile preview (real homepage in a scaled frame) and "Preview on homepage" (`/?bannerPreview=1`, this browser only). Save Draft → Publish (goes live) → "Restore a published version" copies an older version into the draft (live only after Publish). "Load built-in banners" resets the editor to the 7 originals (nothing saved until Save Draft). PROD: nothing published = built-in 7 slides.

**Bundle Offers** (`scope = bundle_offers`, migration `202611250002`): four fixed tiles (titles fixed) + the large promotional banner. Per tile: image (**1456 × 1080 px, 4:3 recommended**) and a required internal destination link (defaults = today's `/collections/bundle-offers?bundle=…` links). Promotional banner: image (**1315 × 1196 px recommended**) and an optional internal link (empty = not clickable, as before). "Remove" on a custom image = back to the built-in image. Preview panel with the homepage proportions; Save Draft / Publish / Discard / Load built-in / Restore a published version. Links must start with `/` (same rule as banner links; checked in the browser and by the database). Delivery: Cloudinary `c_limit` resize (tiles 900 px, promo 1400 px), never cropped. PROD: nothing published = built-in tiles, links and banner.

DEV note: DEV already had a published homepage-banner version and a published promo popup before 2026-11-26 (Owner/earlier testing); left as found.

### 4. Android catalog audit (read-only, 2026-11-24) — PENDING STAFF VERIFICATION (unchanged)
428 findings (306 Confirmed / 122 Uncertain) across 124 PROD products. Staff HTML `C:\Users\User\Desktop\PROD-Android-Catalog-Audit-2026-11-24.html` (per-device status Issue Confirmed / No Issue / OK / Pending, Excel/PDF export); repo copies in `audit-reports/` (untracked on purpose — never commit). **Status: staff verification not yet reported.** Each correction afterwards is a separate Owner-approved task; never act on the audit automatically.

### 5. Remaining uncommitted work (37 items — do NOT commit unless the Owner approves that specific work)
- **HOLD — colour aliases:** `src/lib/colourAliases.ts`, alias hunks in `src/lib/stockListDelta.ts` + `scripts/androidSmartStockUpdate.test.mjs`.
- **Deprecated / one-off tooling (not live):** the `/admin/specs-images` route hunk in `src/admin/AdminApp.tsx` (deliberately NOT deployed), official-source tooling (`scripts/fetch-official-sources.mjs`, `src/admin/Official*.tsx`, `src/lib/official*.ts`, `src/data/officialSourceSnapshots.json`, `scripts/official*.test.mjs`), Realme C75x tools (`*realmeC75x*`, `scripts/fetch-realme-c75x-specs.mjs`, `src/data/realmeC75xOfficialSpecs.json`), `src/lib/robotsTxt.ts`, and the `scripts/specificationBulkUpload.test.mjs` hunk.
- **Audit artifacts:** `audit-reports/`.
- Git-ignored local files: `.env.local`, `.env.production.local`, `.claude/launch.json`, `dist/` — **never deploy the working tree or its dist.**

### 6. OPEN / HOLD / KNOWN
- **OPEN (Owner):** PROD visual QA of the six 2026-11-26 features in the Owner's own browser; first real PROD use of the Banner / Bundle editors (publish only what the Owner wants live).
- **OPEN:** Android audit staff verification (§4) and the Owner decisions that follow.
- **OPEN (Owner):** PROD visual QA of the PDP canvas + 12% inset (from 2026-11-24/25; not reported).
- **PENDING (decision):** Gaming category mapping (PlayStation/Xbox pages are title-search only; no category/product moves without approval).
- **HOLD:** colour aliases · Gmail order-notification QA (SKIPPED/HOLD, not CLOSED) · other Website Editor modules (Announcement Bar, existing-section editing, + Add Section — not started).
- **KNOWN / no development requested:** Pistachio colour thumbnail; low-res Pistachio source (330×330); opaque off-white product uploads show a light rectangle on the PDP; PlayStation/Xbox title search may also list accessories whose names contain those words.
- **CLOSED (2026-11-26):** Homepage Banner Editor HOLD is lifted — it is now LIVE.

### 7. How to deploy safely (method used 2026-11-26 — follow exactly)
1. Copy the PROD-live export (`E:\iso-export-editors-1126-src`) to a new `E:\iso-export-<name>-<mmdd>-src` (robocopy, exclude `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`; recreate the `node_modules` junction to `E:\iso-export-s26fe-final-1124-src\node_modules`), add ONLY the approved files (whole files, or the working-tree file minus unapproved hunks), then confirm `git --work-tree=<export> diff --ignore-cr-at-eol --stat HEAD` shows only the approved scope.
2. Checks in the export: `npx tsc -b`, ESLint on changed files, the focused tests for changed files; compare any failure with the same test on the previous baseline export (3 known pre-existing failures listed in §2).
3. Migrations: `npx supabase@3.4.0 migration list --remote=<ref>` → read-only data fingerprint (`db query --remote=<ref> --read-only -f <file>`) → `db push --remote=<ref> --dry-run` → `db push --remote=<ref> --yes` → fingerprint again. DEV `acwatgxkcyrdxpcljxjb` first, PROD `nlxfwppywxumymbjkvwt` after.
4. DEV frontend: copy `.env.local` in → `npm run build:dev` → delete `.env.local` → guard `GCLOUD_PROJECT=isolutions-development-cb1ea node scripts/check-hosting-environment.mjs` (must pass; PROD target must fail) → `npx firebase deploy --only hosting --project isolutions-development-cb1ea --non-interactive` → live assets byte-identical + routes 200.
5. PROD frontend: `npx wrangler@4.150.0 deployments status` (record rollback) → `npm run build:prod` → guard `GCLOUD_PROJECT=isolutions-pakistan-production …` (must pass; DEV target must fail) → compare chunks with the previous export's `dist` (only expected chunks change; other chunks may differ only by renamed export aliases) → `npx wrangler@4.150.0 deploy --message "…"` → verify `isolutionspakistan.com` assets byte-identical, routes 200, `www` 301.
6. Git: commit exactly the export's approved files through a temporary index (`GIT_INDEX_FILE=.git/index-sync-<mmdd>`, `git read-tree HEAD`, `git hash-object -w <export file>` + `git update-index --cacheinfo`, commit, then `git reset -q` so the real index matches HEAD and excluded hunks stay uncommitted), push, then update these four handover docs and commit/push them.

### 8. Roles, approvals and QA rules
- **Owner = Muhammad Junaid** — final decision-maker. Every DB write, migration, Edge Function deploy, frontend deploy, commit and push needs explicit Owner approval in chat (one approval may cover a named, scoped rollout). DEV first, then PROD. Never transfer DEV test data to PROD.
- **Owner performs manual/functional QA in his own browser** (Owner sign-in is never done by Claude; Claude never enters passwords). Claude does technical verification only: builds, guards, migration counts, data fingerprints, byte-identical assets, routes, anonymous storefront checks.
- **ChatGPT = GPT Analyzer / QA reviewer:** reads these handover docs, reviews plans and results, writes Claude prompts only when the Owner asks; never claims a deployment or QA result that the docs or the Owner have not reported.
- **Claude Code = developer:** implements on localhost first, keeps changes focused, preserves unrelated uncommitted/HOLD work, deploys only from a clean export (never the working tree), stops on unexpected failure/risk, and updates all four handover docs (`PROJECT_HANDOVER.md`, `GPT_PROJECT_BRIEF.md`, `GPT_ANALYZER_HANDOFF.md`, `CLAUDE_HANDOFF.md`) after every rollout.
- Never expose service-role keys, database passwords or secrets; Cloudinary secrets live only in Edge Function secrets. Read-only PROD SQL: `npx supabase@3.4.0 db query --remote=nlxfwppywxumymbjkvwt --read-only -f <file>` (the CLI link in the repo points at PROD). Do not commit HOLD work or audit artifacts. Do not reopen CLOSED features.

---

## 2026-11-25 FINAL CHECKPOINT — PREVIOUS (historical; superseded by the 2026-11-26 checkpoint above where they differ)

> Written for a completely fresh Claude Code / GPT Analyzer session with no chat history. Everything below this section is historical; where it differs, this section wins. VERIFIED = checked read-only on 2026-11-24/25 by Claude; OWNER-REPORTED = told by the Owner.

### 1. State at a glance (VERIFIED)
| Item | Value |
|---|---|
| Git branch | `feature/checkout-orders-shipping` (upstream `origin/feature/checkout-orders-shipping`) |
| Git HEAD | the **docs commit "docs: 2026-11-25 final checkpoint handover"** (pushed), directly on top of code-sync commit **`67d61b1`** (pushed). Run `git log --oneline -3` to confirm. 0 unpushed after push. |
| Git ↔ PROD | **SYNCHRONIZED.** The code tree of `67d61b1` is file-for-file identical to the PROD-live source `E:\iso-export-listformatter-1125-src` (only export-only files differ: `wrangler.jsonc`, `.env.production.local`, docs). |
| PROD Worker | `isolutions-pakistan-test` version **`31e32421-f0a1-4323-b35d-378ce1b278ee`** (100%) — entry `index-BbjmCRTf.js`, Admin `AdminApp-DV_bwIJm.js` |
| PROD rollback | **`1e4d040c-00f8-42ef-bb11-30d0f6c0b0cc`** → `npx wrangler@4.150.0 rollback 1e4d040c-00f8-42ef-bb11-30d0f6c0b0cc` (run from a clean export folder) |
| Earlier Workers (newest first) | `1e4d040c` Gadgets GPT sheet + Excel fallback · `c7387874` PDP product inset · `4322b232` typed-confirmation dialogs · `8a7c9159` PDP canvas · `caa43461` S26 FE parser |
| DEV hosting | Firebase `isolutions-development-cb1ea` — entry `index-DiZPwuk0.js`, Admin `AdminApp-QfvtiYWg.js` (same source as PROD, DEV Supabase) |
| Migrations | local **81** = DEV `acwatgxkcyrdxpcljxjb` **81** = PROD `nlxfwppywxumymbjkvwt` **81**; 0 pending; latest `202611240001_product_variant_editor` (`npx supabase@3.4.0 migration list --remote=<ref>`, read-only) |
| PROD-live source folder | **`E:\iso-export-listformatter-1125-src`** — the ONLY baseline for the next deploy (its `node_modules` is a junction to `E:\iso-export-s26fe-final-1124-src\node_modules`; do not delete that folder) |
| Uncommitted (after the docs commit) | **42 items, all intentionally excluded** — see §4 |

### 2. Completed and CLOSED in the 2026-11-24/25 sessions (all Owner QA PASS, DEV + PROD LIVE, committed)
1. **Typed confirmations removed — CLOSED** (was OPEN). Variant Editor `SAVE N CHANGES`, Android Stock Update `UPDATE N CHANGES`, Single Product Spec Upload `APPLY N SPECS` → a Confirm/Cancel dialog showing the change count. All validation, Owner-only and environment checks unchanged (the Confirm click passes the exact phrase to the unchanged gates). Files: `VariantManager.tsx`, `StockListUpdate.tsx`, `SpecificationBulkUpload.tsx` + 4 tests. Worker `4322b232`.
2. **PDP product inset (~12%) — CLOSED.** Main PDP image of a product cut-out is shown at 88% (CSS `scale`, `--pdp-product-scale`) with even space around it; box size, 4:5 Cloudinary canvas and `#DCEAF9` background unchanged. Decided from a 32 px copy of the ORIGINAL upload: transparent background or plain white edge ⇒ cut-out; opaque/busy (lifestyle/studio photo) ⇒ never scaled. Files: `src/lib/pdpProductInset.ts`, PDP hunks in `StorefrontApp.tsx`, one rule in `styles.css`, `scripts/pdpProductInset.test.mjs`. Worker `c7387874`. Known limit: a full-bleed photo on an opaque non-white background (e.g. pink iPhone 13 image) is treated as a photo.
3. **Gadgets Stock Excel "GPT Instructions" sheet — CLOSED.** Export adds a 3rd sheet with a ready ChatGPT prompt (research reliable sources, fill only blank Description cells, never invent, keep structure, return .xlsx). The upload still reads the FIRST sheet ("Gadgets"). File: `src/lib/gadgetStockUpdate.ts`. Worker `1e4d040c`.
4. **Gadgets Excel fallback reader — CLOSED.** ChatGPT-saved workbooks failed in ExcelJS (`Cannot read properties of undefined (reading 'sheets')`). `readGadgetFile` tries ExcelJS first, then the shared `src/lib/xlsxTableReader.ts` (same reader as Single Product Spec Upload); same first-sheet rule and `readGadgetSheet` validation. Files: `gadgetStockUpdate.ts`, `GadgetStockUpdate.tsx`. Worker `1e4d040c`.
5. **Gadgets Smart List Formatter — CLOSED.** Panel above Paste List: rough supplier list → `Product Name - Rs 16,500` lines (moves the `@`/Rs/PKR price to the end; names, colours, models, prices kept; never splits/guesses; ambiguous lines listed for review); editable result + Copy button. Pure text rules, no AI/network; stock parser and import/export unchanged. Files: `src/lib/gadgetListFormatter.ts`, `src/admin/GadgetListFormatter.tsx`, mount line in `GadgetStockUpdate.tsx`. Worker `31e32421`.
6. **Git synchronization — CLOSED.** `4283583` (sync to Worker `c7387874`) and `67d61b1` (Gadgets features, sync to Worker `31e32421`), both pushed.

### 3. Android catalog audit (read-only, 2026-11-24) — PENDING STAFF VERIFICATION
- **What:** PROD catalog vs the Owner's latest Android supplier WhatsApp list: missing phones/variants, missing/additional colours, price differences, low-resolution images, unwanted white/coloured backgrounds, duplicates. Read-only SQL (`supabase db query --read-only`) + public Cloudinary 32 px samples. **No data was changed.**
- **Result:** **428 findings** (306 Confirmed / 122 Uncertain) across 124 products — Missing phone 46 (28 not on the website at all, 11 exist only as DRAFT), Missing variant 4, Missing colour 32, Additional colour 44, Additional variant 6, Price difference 77 (6 flagged as probable supplier typos: Flip 5 Rs 2,280,000; Camon 50 Pro Rs 1,040,000; C100x 6/128 Rs 615,000; Note 60x Rs 329,000; A6k 6/128 Rs 6,750; Xiaomi 17T Rs 22,500), Low-resolution image 102, Unwanted background 117, Duplicate listing 0. Colours compared literally (no aliases); lifestyle photos not flagged; "blurry" covered only by resolution.
- **Files:** staff HTML **`C:\Users\User\Desktop\PROD-Android-Catalog-Audit-2026-11-24.html`** (standalone, offline, mobile-friendly; shared via WhatsApp). Copies: `audit-reports/PROD-Android-Catalog-Audit-2026-11-24.html` and `.xlsx` in the repo folder (**untracked on purpose — never commit**). The HTML has per-finding status **Issue Confirmed / No Issue / OK / Pending** (saved in each browser's localStorage, per device), status filter, progress bar, and **Export Excel** (.xlsx built in the page) / **Export PDF** (print → Save as PDF) with the three statuses.
- **Pending:** staff review of all 428 findings, then Owner decisions (publish drafts, add missing phones/colours, price updates, image replacements). Each correction is a separate Owner-approved task; never act on the audit automatically. The audit was a snapshot of 2026-11-24 PROD data.

### 4. Remaining uncommitted work (42 items — do NOT commit unless the Owner approves that specific work)
- **HOLD — Homepage Banner Editor:** `src/admin/BannerManager.tsx`, `src/lib/homepageBannersDb.ts`, `scripts/homepageBanners.test.mjs`, banner hunks in `src/StorefrontApp.tsx` + `src/admin/AdminApp.tsx`, `scripts/homepagePerformance.test.mjs`.
- **HOLD — colour aliases:** `src/lib/colourAliases.ts`, alias hunks in `src/lib/stockListDelta.ts` + `scripts/androidSmartStockUpdate.test.mjs`.
- **Deprecated / one-off tooling (not live):** official-source specs tooling (`scripts/fetch-official-sources.mjs`, `src/admin/Official*.tsx`, `src/lib/official*.ts`, `src/data/officialSourceSnapshots.json`, `scripts/official*.test.mjs`), Realme C75x one-off tools (`*realmeC75x*`, `scripts/fetch-realme-c75x-specs.mjs`, `src/data/realmeC75xOfficialSpecs.json`), `src/lib/robotsTxt.ts`, and the `specificationBulkUpload.test.mjs` hunk that depends on the deprecated page.
- **Audit artifacts:** `audit-reports/` (HTML + XLSX).
- Git-ignored local files (never committed): `.env.local`, `.env.production.local`, `.claude/launch.json`, `dist/` (a local QA build — **never deploy the working tree or its dist**).

### 5. OPEN / HOLD / KNOWN
- **OPEN:** staff verification of the Android audit (§3) and the Owner decisions that follow.
- **OPEN (Owner):** PROD visual QA of the PDP canvas + 12% inset on PROD (localhost QA PASS; PROD visual not reported).
- **HOLD:** Homepage Banner Editor (UI, homepage reader, Edge Function `siteAsset` target not deployed; its tables are inert) · colour aliases · Gmail order-notification QA (SKIPPED/HOLD, not CLOSED).
- **KNOWN / no development requested:** Pistachio colour thumbnail (data association; Owner declined an Admin warning) · low-res Pistachio source image (330×330) · opaque off-white product uploads show a light rectangle on the PDP.

### 6. How to deploy safely (unchanged method — follow exactly)
1. Copy the PROD-live export (`E:\iso-export-listformatter-1125-src`) to a new `E:\iso-export-<name>-<mmdd>-src` (robocopy, exclude `node_modules dist .wrangler .firebase *.tsbuildinfo .env.local`; recreate the `node_modules` junction), add ONLY the approved files, diff it against the baseline.
2. DEV: copy `.env.local` in → `npm run build:dev` → delete `.env.local` → guard `GCLOUD_PROJECT=<project> node scripts/check-hosting-environment.mjs` (must pass for DEV, block PROD) → `npx firebase deploy --only hosting --project isolutions-development-cb1ea --non-interactive` → verify live assets byte-identical + routes 200.
3. PROD: `npx wrangler@4.150.0 deployments status` (record rollback) → `npm run build:prod` → guard (must pass PROD, block DEV) → compare chunks vs the live export's `dist` (only expected chunks change) → `npx wrangler@4.150.0 deploy --message "..."` → verify `isolutionspakistan.com` assets byte-identical, routes 200, `www` 301.
4. Then a focused Git sync commit (temporary index for mixed files), push, and update these four handover docs.

### 7. Rules that still apply
Owner = Muhammad Junaid (final decision-maker). Every DB write, migration, deploy, commit and push needs explicit Owner approval in chat. Never expose service-role keys or secrets. DEV first, then PROD. Read-only PROD SQL uses `npx supabase@3.4.0 db query --linked --read-only -f <file>` (the CLI link points at PROD). Do not transfer DEV test data to PROD. Do not commit HOLD work or audit artifacts.

---

**Prepared:** 2026-10-18 · **Updated 2026-11-24 FINAL SESSION HANDOVER** (PROD Worker `8a7c9159`, rollback `caa43461`; DEV = PROD = 81 migrations; HEAD `2c9ea43`, 0 unpushed, 88 uncommitted; S26 FE combined-line parser fix LIVE + PROD QA PASS (Owner) — S26 FE issue CLOSED; PDP product canvas LIVE; Pistachio thumbnail KNOWN / no development; typed-confirmation UX OPEN; Banner Editor + colour aliases HOLD; §6, §7) · **Updated 2026-11-23 FINAL HANDOVER** (PROD Worker `6d4dbecc`; DEV = PROD = 81 migrations; HEAD `2c9ea43`, 0 unpushed, 82 uncommitted; Variant Editor, Single Product GPT upload, PDP Specs, GPT row limits, Discount % LIVE; S26 Ultra specs saved; S26 FE stock-update OPEN (priority tomorrow); `APPLY N SPECS` simplification pending; Banner Editor + colour aliases HOLD; §6, §7) · **Updated 2026-11-22 FINAL SESSION HANDOVER** (PROD Worker `bdfbd8a1`; DEV/PROD 79; `#DCEAF9` published CLOSED; Same Model / Category Search PASS; Auto-Fit APPROVED; Warranty + Smart Parser CLOSED; Banner Editor HOLD; Gmail QA SKIPPED/HOLD; git 73; §6) · **Updated 2026-11-21 DEV → PROD ROLLOUT** (approved scope LIVE; DEV 79 / PROD 79; PROD Worker `57bf2522`, rollback `584d37bb`; Banner Editor HOLD not deployed; `#DCEAF9` not yet published; no commit; §6) · **Updated 2026-11-21 End-of-Day** (localhost only: Same Model Specs iPhone + Android — final approval = ChatGPT-verified final sheet, one Apply click, no tick/typed phrase, Spec Upload tabs, PDP Auto-Fit + white-gap matching, Global PDP Background — Admin simplified to Solid Colour only, default `#DCEAF9` (Owner-selected), Owner final QA + DEV/PROD rollout pending, label removed; tests 1366/1367; git 71, HEAD `4a11c9f`) · **Updated 2026-11-20 End-of-Session** (Banner Editor localhost complete, deployment HOLD; iPhone Model Shared Specs localhost complete, `202611200002` NOT applied; git 66, HEAD `4a11c9f`; §6, §7) · **Updated 2026-11-19 Final Checkpoint** (iPhone Warranty Optional fix PROD LIVE — `202611190001` applied DEV + PROD, 77/77; Worker `584d37bb`, rollback `aaae9f19`) · **Updated 2026-11-18 End-of-Day** (iPhone Warranty Optional fix LOCALHOST ONLY, NOT PROD LIVE — migration `202611190001` file only; Simple Website Editor planning completed, not started; §6) · **Updated 2026-11-18** (iPhone Stock Smart Parser fix PROD DEPLOYED, Worker `aaae9f19`; uncommitted; §6) · **Updated 2026-11-17** (Admin New Order Gmail Alert + retry scheduler PROD DEPLOYED; Commits `46c9958`, `4a11c9f`; §6) · **Fully updated 2026-10-26** · **Updated 2026-10-29** · **Updated 2026-10-30** · **Updated 2026-10-31** · **Updated 2026-11-01** · **Updated 2026-11-02** · **Updated 2026-11-04** (Bulk Product Image Upload Phase A analysis) · **Updated 2026-11-05** (Product Image Corrections CLOSED; Admin Media fixes; Samsung S26 display + colour data; Gadgets PDP WhatsApp overlap + Bundle Offers alignment; DEV + PROD run `43101a6`) · **Updated 2026-11-06** (16 Watches/Bands GD010–GD031 published by the Owner; shown only in Mobile Accessories — `216e7dd` + `2ca289f`; DEV + PROD run `2ca289f`) · **Updated 2026-11-07** (accessories warranty optional — migration `202611060001` DEV + PROD; 5 new PROD brands; 47 Accessories AC001–AC049 imported as Draft; 61 image candidates collected; 24 approved images uploaded to 17 products by the Owner; 17 Ready / publishing Owner-reported; remaining 30 HOLD) by Claude Code (Developer) for the Owner. · **Updated 2026-11-08** (Multiple Image Upload `6bf7aee` live DEV + PROD; 13 Accessories / 41 images Owner-uploaded + published; 17 HOLD) · **Updated 2026-11-09** (end-of-day: HEAD `4549626`, 16 commits not pushed; PROD `4549626`, DEV `1231ea1`; Piyave 192 imported / 190 published / 1,269 images; Home Gadgets subcategories plan HOLD; new Admin tools) · **Updated 2026-11-10** (HEAD `d712c58`, 22 commits not pushed; PROD `d712c58`, DEV `1231ea1`; PROD migration `202611090001` — Home Gadgets 10 subcategories; Piyave 178/178 assigned by the Owner, 14 Owner-review; mega menu final design; card Add to Cart / Buy it Now; Sale badges; PDP compare-at alignment; Flash Sale & Deals checkbox) · **Updated 2026-11-11** (Firebase PROD HTTP 509; Cloudflare Workers Static Assets test PASS + Owner Admin QA PASS; Cloudflare Free zone with 12 DNS records, nameserver cutover PENDING; nameservers currently Afternic; Piyave tasks 1–3 CLOSED by the Owner) · **Updated 2026-11-12** (documentation only: Cloudflare migration CLOSED (Owner-reported); GoDaddy Professional Email verification PENDING; Marketing Integrations — free tools, planning only — PENDING; Supabase Usage Monitor HOLD) · **Updated 2026-11-13 — Session Handover** (documentation only: GoDaddy Professional Email CLOSED; GTM + GA4 accounts created, not installed; GTM/GA4 and Order Notifications/Invoice read-only reviews completed; Cookie Consent planning approved; O4 Staff Order Management — Option A recorded, details deferred) · **Updated 2026-11-14 (end)** (Two-Vendor Order Management on localhost; migrations as files only — handover §4N) · **Updated 2026-11-14 — Session Handover** (Order Management Phase 1 Admin Orders UI + Bulk Actions and Phase 2 Staff Orders Dashboard implemented on localhost, uncommitted; DEV migrations `202611090001`, `202611140001`, `202611140002` applied — DEV 70, post-verification PASS; Staff Test Account + real QA pending; PROD untouched) · **Updated 2026-11-15 — End-of-Day Handover** (Order Management PROD LIVE, QA CLOSED; Email Notifications localhost, PROD pending; notification decisions)
**Source of truth:** `PROJECT_HANDOVER.md` (updated **2026-11-15 — PROD Gmail Notifications rollout**; status in §0; **rollout record in §4O.8**; earlier: updated 2026-11-15 — End-of-Day Handover; status in §0; **Email Notifications in §4O**; Two-Vendor design in §4N; earlier: updated 2026-11-14 — Session Handover; status in §0; **Order Management Phase 1 + 2 in §4M**; earlier: updated 2026-11-13 — Session Handover; status in §0; Order Management Enhancement O1–O4 in §4L; GTM / GA4 / Cookie Consent in §4K; Professional Email CLOSED in §4J; earlier: updated 2026-11-12; Cloudflare migration in §4I (CLOSED); GoDaddy Professional Email in §4J; Marketing Integrations in §4K; subcategories + 2026-11-10 storefront features in §5H; Piyave in §5F, new Admin tools in §5G; Multiple Image Upload in §7E; 47 Accessories record in §5E, Watches/Bands record in §5D, image correction record in §7B/§7C) wins on any conflict. Items marked **(Owner-reported)** were done or seen by the Owner, not by Claude.
**Purpose:** complete context for ChatGPT to act as **Analyzer / QA reviewer** in a fresh chat.

---

## 1. Roles and working rules (MANDATORY)

| Role | Who | Responsibility |
|---|---|---|
| **Owner** | Muhammad Junaid | Final authority. Approves every phase, DB write, migration, commit, push, deploy and PROD action. |
| **Developer** | Claude Code (sole developer) | Writes all code, migrations and tests; runs builds/tests and read-only checks; executes only what the Owner approves. |
| **Analyzer / QA** | ChatGPT | Analyzes requirements, reviews Claude's plans and reports, finds risks and gaps, and writes precise Claude prompts **only when the Owner asks**. Does not write production code. |

**Rules for the Analyzer**
1. **Short Roman Urdu, one step at a time.** Ask one useful question at a time.
2. **The Owner decides.** Give a recommendation, then wait. No Claude prompt until the Owner asks for one.
3. **Never guess product facts** (price, PTA, condition, SIM, warranty, specs, images, battery). Blank stays blank (NULL). No similar-model matching.
4. **Don't invent codebase details.** Claude's latest verified report wins over memory.
5. Safety gates every Claude prompt must keep:
   - **localhost → Owner approval → DEV → PROD**; never skip.
   - **Explicit Owner approval for every DB write, migration, upload, commit, push and deployment** (the Owner may approve several named actions in one message).
   - Read-only snapshot/dry-run before a write; read-back verification after.
   - Preserve uncommitted changes (no cleanup/reset/stash/discard); never delete catalog data.
   - Deploy only committed code from a clean export; commit mixed files through a temporary Git index.
   - Never request or expose secrets; Claude never signs in as the Owner and never clicks Update Website / Save / Publish / Create.
   - If a Claude safety check or tool policy blocks a command: stop and report, never bypass.
6. Preserve the approved design and business rules; don't propose redesigns or unnecessary features.
7. **Don't ask Claude to repeat completed work, audits or tests** (§4, §6).
8. **Don't save project information in long-term memory**; use these files.
9. Output format: (a) short summary, (b) risks/gaps, (c) recommendation, (d) one question for the Owner, (e) Claude prompt only if the Owner asked.

---

## 2. What the project is

**iSolutions Pakistan** — e-commerce site for a Karachi mobile phone and gadget retailer: new and used phones (Android + iPhone), iPads/tablets, Apple MacBooks (no Windows laptops), gadgets and accessories. Checkout: Cash on Delivery / Bank Transfer. The Owner manages everything in a custom **Admin Studio**. Fresh build; the old Shopify store is reference only.

---

## 3. Architecture (locked)

- React + Vite + TypeScript (storefront + `/admin`), Firebase Hosting (DEV + PROD), Supabase (PostgreSQL + Auth + RLS + Edge Functions), Cloudinary images (metadata only in Postgres). No Cloudflare/OpenNext/Vercel.
  - **2026-11-10/11 Owner exception:** after the Firebase PROD 509, the Owner approved testing **Cloudflare Workers Static Assets** (static files only, no OpenNext, no Worker script) and planning the PROD migration (handover §4I). `AGENTS.md` is unchanged; a permanent rule change needs a separate Owner decision.
  - **2026-11-12 (OWNER-REPORTED):** `isolutionspakistan.com` (root + `www`) is now served by the Cloudflare Worker `isolutions-pakistan-test` — migration CLOSED (handover §4I). `AGENTS.md` still unchanged.
- DEV Supabase `acwatgxkcyrdxpcljxjb`, PROD `nlxfwppywxumymbjkvwt`. Hosting: DEV `isolutions-development-cb1ea.web.app`, PROD `isolutions-pakistan-production.web.app`.
- Storefront reads only through security-definer RPCs that return published, real, active data.
- Money in paisa; stock = ledger; server SKUs by category (`MB` phones, `AC` accessories, `GD` gadgets, `IP` tablets, `MC` MacBooks); DEV and PROD SKUs independent. Publishing needs a valid primary image and resolved variant facts.
- Categories: `gadgets` (top level) with children `tablets` and `laptops`; `mobile-phones`; `mobile-accessories`. Slugs are not renamed.
- `npm run build:dev` / `build:prod`; a predeploy guard checks the bundle matches the Firebase target.

---

## 4. Phase history

| Work | Status |
|---|---|
| Phases 0–3B, Phase 4 real catalog (Owner-approved facts only) | Done / ongoing catalog work |
| Checkout & Orders + Shipping | Implemented and locked |
| Android Stock Update | **Complete DEV + PROD** (`5ad4a4d`) |
| iPhone New + Used Stock Management | **Complete DEV + PROD** |
| Used iPhone warranty rule | **Complete DEV + PROD** (migration `202610220001`) |
| Manual image upload | **Live DEV + PROD** (`9f73bd6`) |
| Global Excel/CSV Spec Upload | **Live DEV + PROD** (`f43d936`) |
| iPhone PDP Product Information + WhatsApp Ask Seller | **Live DEV + PROD** (`4c17c0b`) |
| All 9 Used iPhones published on PROD; iPhone 13 image fixes; PDP colour ↔ image alignment | **Done** |
| Bulk Import simplification (Excel Create-only) | **Live DEV + PROD** (`7968015`) |
| **Gadgets Stock Update + Gadgets PDP V3 + Home Gadgets collection** | **Live DEV + PROD, writes DEV + PROD** (`1463f8d` … `d3dd1de`, migration `202610260001`) |
| **Tablets & MacBooks Stock Update + "Tablets & MacBooks" collection** | **Live DEV + PROD, writes DEV + PROD** (`1e0add3`, `2dd05bd`, migration `202610270001`); **Owner DEV real-write QA PASS** |
| **Tablets & MacBooks Smart Paste parser** (natural supplier/WhatsApp lists) | **CLOSED — live DEV + PROD** (`228553e`, no migration); Owner PROD real-data QA PASS for MacBook and Tablets (Owner-reported) |
| **Tablet / MacBook specifications** (MacBook Air M5 8, Samsung A11 7, Samsung Tab S10 Lite 10 = 25 on PROD) + S10 Lite RAM correction | **CLOSED** — Claude read-only verified 2026-10-30; Owner screenshots checked (Owner-reported). No repeat research or upload |
| **Admin Catalog Bulk Publish** (all categories) | **CLOSED — live DEV + PROD** (`704dc83`, no migration); Owner DEV + PROD QA PASS (Owner-reported) |
| **Primary images + publishing for 5 PROD gadgets** (GD005–GD009) | **CLOSED** — 5/5 images uploaded and verified on PROD, 5/5 Ready, 5/5 published, 0 failed; Home Gadgets collection checked (Owner-reported 2026-10-31). No repeat |
| **Premium Mobile PDP** (Android, New iPhone, Used iPhone) | **CLOSED — live DEV + PROD** (`e63e639`, frontend only, no migration); Owner desktop + real Android mobile review PASS; real PROD Android mobile PDP OK (Owner-reported). No repeat development, audit or deployment |
| **Mobile footer + YouTube icon + Feedback-4** (payment cards, Policies layout, footer spacing, WhatsApp safe area, YouTube play symbol, corrected Feedback-4 branding image) | **CLOSED — live DEV + PROD** (`5b32024`, frontend only, no migration); Owner real Android footer QA PASS, Owner confirmed everything looks good (Owner-reported). Do not reopen or repeat its QA |
| **Custom domain `isolutionspakistan.com`** (GoDaddy → Firebase PROD) | **Root domain CONNECTED** (2026-11-01) — §6. Intermittent DNS / NXDOMAIN issue on HOLD. `www` still Shopify (pending Owner decision) |
| **Mobile Phones Brand Collections** (Owner decision **Option B**: all 14 configured brands — Samsung, Infinix, Oppo, Vivo, Tecno, iPhone, Xiaomi, Motorola, Honor, Nothing, Google, Realme, itel, OnePlus) | **CLOSED — live DEV + PROD** (`4a32f22`, frontend only). Brands open `/shop?brand=<slug>&category=mobile-phones`; **iPhone keeps its New / Used collection** |
| **Premium Collection Headers** (collection pages + Mobile Phones brand pages: breadcrumb, "<Brand> Phones", product count) | **CLOSED — live DEV + PROD** (`ec00985`); Owner visually approved (Owner-reported) |
| **Homepage Performance Phase 1** (27 optimized WebP assets — 14 banners, logo, 12 category images, PNG originals kept — and a reliable banner carousel) | **CLOSED — live DEV + PROD** (`1c1819c`, test fix `31f24ca`); Owner confirmed performance and visuals satisfactory (Owner-reported) |
| **PROD Android status check + published image-quality audit** (read-only) | **Done 2026-11-02 — do not repeat** (§6) |
| **Product Image Corrections** (one-time, existing Admin Media workflow) | **CLOSED 2026-11-05** — 40-product visual review: 7 confirmed + 12 pending cases, all resolved (Owner-confirmed). Phase A analysis (§6A) preserved — do not repeat. Source images: `E:\product-images-bulk` (122 files, outside the repo) |
| **Admin Media fixes** (action buttons, primary labels, primary hover) | **CLOSED — live DEV + PROD** (`f8b19e1`, `24de477`) |
| **Samsung S26** PDP single-colour name + cart RAM/storage/colour + selected-variant image; PROD colour associations; **Volt → Violet** (MB042, MB038) | **CLOSED — live DEV + PROD** (`2b64fa0`; data via Admin Studio). Investigation: the wrong variant was never added to cart — display only |
| **Gadgets PDP mobile WhatsApp overlap** | **CLOSED — live DEV + PROD** (`43101a6`) |
| **Homepage Bundle Offers alignment** (cards + banner tops/bottoms aligned on ≥821 px) | **CLOSED — live DEV + PROD** (`43101a6`) |
| **16 Watches/Bands** (GD010–GD031, 22 variants, 35 images) — import (Bulk Import Excel v2), image upload (Media → Missing Images) and publishing (Catalog Bulk Publish) | **CLOSED** — done by the Owner in PROD Admin (Owner-reported; Claude read-only verified: 16 published, category `gadgets`) |
| **Accessories storefront inclusion** — the 16 shown in Mobile Accessories collection + homepage Accessories section by product ID; card label "Accessories"; Xiaomi tab includes the 4 Mi/Redmi (no DB brand) | **CLOSED — live DEV + PROD** (`216e7dd`, frontend only) |
| **Home Gadgets exclusion** — the 16 hidden from Home Gadgets (main + type pages); 9 original gadgets remain | **CLOSED — live DEV + PROD** (`2ca289f`, frontend only) |
| **Accessories warranty optional** (`mobile-accessories`, real data) | **CLOSED** — migration `202611060001` applied DEV + PROD (67/67); gadgets exemption and all other checks unchanged; localhost focused tests 63/63 PASS; no deployment needed |
| **5 new PROD brands** (Huawei, Kieslect, Amazfit, JBL, WHOOP) | **CLOSED** — created by the Owner in PROD Admin (Owner-reported); Claude read-only verified active + real; PROD 21 active real brands; Xiaomi and Nothing reused |
| **47 Accessories import** (AC001–AC049, 49 variants, Draft) | **CLOSED — do not reimport.** Owner ran PROD Bulk Import (Owner-reported: no errors); Claude read-back verified all values; duplicate check vs 136 pre-import products PASS |
| **Accessories image collection** (61 official candidates, review PDF/CSVs) | **CLOSED** — 26 Ready / 14 Needs Review / 7 No Suitable Image; 24 selected for upload |
| **Accessories PROD image upload** (24 images, 17 products / 19 SKUs) | **CLOSED (Owner-reported)** — Owner uploaded in Admin Media: 24 uploaded, 0 failed, 0 partial, 17/17 screenshot-verified by the Owner. Do not upload again |
| **Accessories publishing** | **Owner-reported:** 17 Ready to Publish; live storefront screenshot shows new accessories. Not Claude-verified; no 17/17 publish proof |
| **Remaining 30 Accessories** | **HOLD** — need suitable primary images; Owner instruction required |
| Customer accounts, card/installment gateways, promotions, commerce at scale, internal live chat | Not authorized |

---

## 5. Locked business rules

- **Checkout:** server-side `create_storefront_order`; COD and Bank Transfer only.
- **Shipping:** below Rs 10,000 → Standard Rs 200, Fast Rs 400; Rs 10,000+ → Standard free, Fast Rs 200.
- **Delivery:** mobile phones Karachi only; **iPads, tablets and MacBooks Karachi only**; gadgets/accessories nationwide; any cart with a Karachi-only item becomes Karachi-only.
- **Android:** PTA Approved, Brand New, 1 Year warranty, Karachi only. Stock Update: latest list is the truth; listed variants → list price, visible, stock 30; missing variants hidden (never deleted).
- **iPhone Stock:** New and Used separate products (`… (Used)` title); exact-title matching, else held. New variants/phones stock 20 (drafts); existing variants price only; missing variants untouched. Condition/PTA only from the Owner; grade/battery/cycles/warranty/RAM NULL.
- **Gadgets Stock:** category `gadgets` only; Excel Product Name / Price / Description (Owner's text); existing gadget → price and/or description, stock never changes; new gadget → draft, stock 20, nationwide. Gadgets publish without PTA, condition or warranty.
- **Tablets & MacBooks Stock:** Owner chooses Product Type (iPad / Tablet / MacBook), New/Used and Connectivity (WiFi / Cellular PTA Approved / Cellular Non-PTA; not for MacBooks). iPad → `tablets` + Apple; Tablet → `tablets` (non-Apple); MacBook → `laptops` + Apple. **Windows laptops never added; a non-Apple laptop cannot be published.** New/Used separate (`(Used)` title); exact-title matching; variant = RAM + storage + colour + PTA + condition; new variants/products: draft, stock 20, Karachi only, warranty NULL; existing: price / show again, stock kept; missing untouched. PTA: WiFi and MacBook → Not Applicable; Cellular → Owner-chosen. Unclear connectivity, unknown brands, ambiguous price pairing → Needs Review. **Smart Paste** (`228553e`): the Owner pastes supplier text as-is — model + RAM/storage heading then one colour + price per line; one-line entries followed by more storage lines of the same model; `@`, `-`, `;`, `:`, `Rs`, commas, blank lines. Ambiguous lines still go to Needs Review; unknown colours still need the Owner's "Keep".
- **Warranty:** Used iPhones — none (NULL allowed). New iPhones — **optional since 2026-11-19 (DEV + PROD, migration `202611190001`)**: a stated warranty (1 or 2 years, Owner/supplier-confirmed) is kept; blank = NULL, no default; publishing not blocked. **Tablets/iPads/Apple MacBooks — optional (New + Used).** **Mobile Accessories — optional (NULL allowed; confirmed warranties stored; `202611060001`).** Gadgets — not required. Android rules unchanged.
- **Images (all categories):** official manufacturer image = Primary; Owner's actual photos = Secondary; exact model/colour; usage rights verified; manual upload only; original-resolution files. An image's colour comes only from its stored variant association in Admin Media.
- **Specifications:** Owner-approved facts from verified official sources only; missing stays blank; Stock Updates never create specs; Spec Upload is the only spec workflow.
- **SIM values:** physical_sim, esim, physical_plus_esim, dual_esim, dual_physical_sim; blank = NULL.
- **iPhone PDP:** Product Information block (Condition, PTA, SIM, Battery Health, Warranty) + WhatsApp **Ask Seller** to **923132344912**.
- **Gadgets PDP V3:** "About This Product" (Owner's text exactly), **Order on WhatsApp** (product, variant, quantity, price, link; no customer data, no website order), delivery card from the stored scope and checkout constants.
- **PDP image browsing never changes storage, variant or price.**
- **Bulk Import = Excel Create-only:** drafts; existing products never updated; PROD typed phrase `CREATE <n> PRODUCTS`.
- **Bulk Publish (Admin → Catalog, all categories):** checkboxes on Draft rows only; Select all drafts; **Validate Selected** runs the existing server validator and never writes (Ready to Publish / Needs Review with exact reason); **Publish Selected** only Ready products, after a current validation, with a confirmation naming environment, count and products (PROD typed `PUBLISH <n>`). Each product is re-validated server-side right before its write (only `publication_status` changes; the `products_enforce_publication` trigger enforces it again); failures stay Draft and never block others. All category publishing rules come from the server validator.
- **"100% Authentic — Official Product"** card wording stays unchanged on all products.
- **Premium Mobile PDP (`e63e639`):** styling scoped to `mobile-phones` only (class `pdp-page--phone`); Gadgets PDP V3 and Tablets & MacBooks unchanged. On phones Frequently Bought Together sits after Add to Cart / Buy Now (visual = keyboard order); discount badge only from a valid compare-at price higher than the price, hidden when it rounds to 0 %; mobile floating WhatsApp is a slim edge tab on phone PDPs (same link). Prices, stock, variants, colour ↔ image alignment, cart, checkout and backend unchanged.
- **Catalog operations are the Owner's (decision 2026-10-31):** routine uploads, stock updates, specifications, images and publishing are done by the Owner in Admin Studio (Stock Update pages, Media, Spec Upload, Bulk Publish). They are not development tasks; those modules stay CLOSED. **Android Mobiles is the first category selected for product uploading** (Owner decision 2026-11-01). Product information is never guessed; missing stays NULL.
- **Mobile Phones navigation (`4a32f22`, Option B):** one shared list of 14 brands for the desktop dropdown and mobile drawer, shown with or without published products; brand empty state names the brand; iPhone → `/collections/mobile-phones/iphone` (New / Used tabs). Brand availability is never invented.
- **Homepage images (`1c1819c`):** banners, logo and Shop By Category use WebP copies; the original PNGs stay in the repo; favicon unchanged. Carousel switches only to a banner that has loaded and decoded; failed banners are skipped.
- **Storefront footer (`5b32024`):** on mobile (≤600 px) the Bank Transfer / Cash on Delivery cards are equal 52 px with contained artwork, Policies spans the full row, the copyright area keeps space (incl. safe area) above the floating WhatsApp button, which respects the right safe area; YouTube icon shows a cut-out play symbol (same link and label); `Feedback-4.png` is the Owner's corrected image with the official logo. Desktop and the phone-PDP WhatsApp edge tab unchanged.

---

## 6. Current state (2026-11-21 End-of-Day; Claude-verified unless marked Owner-reported)

**2026-11-24 FINAL SESSION HANDOVER (LATEST — authoritative; supersedes everything below; detail in `PROJECT_HANDOVER.md` §0 top row + §4W):**

- **Git (VERIFIED read-only):** branch `feature/checkout-orders-shipping`, HEAD `2c9ea43`, **0 unpushed / 0 behind**, **88 uncommitted (25 M / 63 ??)**, nothing staged. **Migrations (VERIFIED):** local 81 = **DEV 81 = PROD 81**, 0 pending (latest `202611240001`).
- **Deployments (VERIFIED):** **PROD Worker `8a7c9159-961e-4984-902c-898f336486c5`** (entry `index-BJh8N2pL.js`, Admin `AdminApp-BPy7v7yI.js`; source `E:\iso-export-pdp-canvas-1124-src`); **rollback `caa43461-b96a-4840-9423-ede6853e40b5`** → then `6d4dbecc`. **DEV** Firebase released 2026-11-24 00:50:48 (`index-Bl07qAi1.js` / `AdminApp-ChDnV_k8.js`, same source). **Git ≠ PROD** — never deploy the working tree (it holds HOLD Banner Editor + colour-alias code and a local QA `dist/`); next deployment starts from `E:\iso-export-pdp-canvas-1124-src`.
- **1. Android Stock Update — S26 FE: CLOSED.** Root cause: RAM/storage + comma-separated colours + price on ONE line under a model-only heading (`8/256 GB - Pistachio, Graphite, Blueberry - Rs 235,000`) was not supported by `expandSupplierBlocks`. Fix in `src/lib/supplierListBlocks.ts` (rewrites that line in place; anything unclear left as before). Tests PASS; Owner localhost QA PASS; DEV + PROD (Worker `caa43461`); **PROD browser QA PASS (OWNER-REPORTED)**. Owner updated the two Graphite prices and created **MB402–MB405** (OWNER-REPORTED; read-only public data matches: MB292/MB402/MB403 Rs 235,000, MB295/MB404/MB405 Rs 299,000, qty 30). Existing variants and stock history preserved (OWNER-REPORTED). Colour aliases stay HOLD. Do not repeat the parser investigation.
- **2. PDP product canvas: LIVE (DEV + PROD Worker `8a7c9159`).** Cloudinary conditional trim + transparent 4:5 canvas for product cut-outs (padded only when a margin was really trimmed); lifestyle photos unchanged; stable colour switching. Localhost desktop/mobile + category QA PASS (S26 FE, white JPG, transparent PNG, lifestyle, iPhone 13 Used). `#DCEAF9` and PDP design unchanged. **Owner PROD visual QA not yet reported.** Limitation: Pistachio source 330×330 (soft).
- **3. Pistachio colour thumbnail: KNOWN / NO DEVELOPMENT REQUESTED.** Root cause CONFIRMED: the Pistachio image had no colour association (Graphite/Blueberry correct). No code/DB change by Claude; fix path = Admin Media "Color association". Owner declined an Admin warning. Read-only 2026-11-24: the Pistachio image now has 2 associations (set outside this session; not visually verified).
- **4. Typed confirmation UX: OPEN (pending Owner instruction).** Owner complained about `UPDATE N CHANGES` (Android Stock Update) and `SAVE N CHANGES` (Variant Editor); screenshots given; nothing implemented. Same family as the earlier pending `APPLY N SPECS`. If resumed, keep validation and permissions.
- **HOLD:** Homepage Banner Editor, colour aliases. **Gmail QA SKIPPED/HOLD (not CLOSED).** **Pending:** typed-confirmation UX; Owner PROD visual QA of the PDP canvas; focused commit(s) so Git matches Worker `8a7c9159` + push (separate approval, exclude HOLD); optional better Pistachio image.
- No commit, push, stash, reset, migration or Claude DB write this session.

**2026-11-23 FINAL HANDOVER (previous — historical where 2026-11-24 differs; its OPEN S26 FE issue is now CLOSED):**

- **Git (VERIFIED read-only):** branch `feature/checkout-orders-shipping`, HEAD `2c9ea43` ("docs: 2026-11-22 final session handover"; previous `6ebd77e` = Git synced with PROD Worker `bdfbd8a1`), upstream `origin/feature/checkout-orders-shipping`, **0 unpushed**, **82 uncommitted (19 M / 63 ??)**, nothing staged. **Migrations (VERIFIED read-only):** local **81** files = **DEV `acwatgxkcyrdxpcljxjb` 81 = PROD `nlxfwppywxumymbjkvwt` 81** applied (latest `202611240001_product_variant_editor`; `202611230001_site_content_promo_popup` + `202611240001` are applied but still untracked files in Git), 0 pending. Supabase CLI still linked to PROD — always pass `--remote=<ref>`.
- **Deployments (VERIFIED):** **PROD Worker `6d4dbecc-03b1-4573-a14e-bcc44034aae2`** (entry `index-BPhnx2dn.js`, Admin `AdminApp-DJZ-KX7N.js`; rollback `30500e66-0b6e-4c4e-8fb1-f32c659ea07f` → `d92d789f-45f4-4fb7-bcdd-6b16e5775fe9`); **DEV** Firebase entry `index-8AZ_iKXJ.js` / `AdminApp-DoPzcPRa.js` (released 2026-11-23 01:08). Built from clean export `E:\iso-export-s26fe-final-1124-src` — **Git ≠ PROD again** (today's PROD work is uncommitted; the working tree also holds HOLD colour-alias changes, so never deploy the working tree or a plain `git archive`).
- **Latest completed work (2026-11-23):**
  1. **Fully Editable Variant Editor — PROD LIVE** (Admin Catalog; `apply_product_variant_edits`, migration `202611240001` applied DEV + PROD; Worker `5722aedb`).
  2. **Single Product GPT Excel Spec Upload — PROD LIVE**: choose the product in the page; internal ID / slug in the file optional; Open XML SDK fallback reader (Worker `a310e5b8`).
  3. **Samsung S26 Ultra specifications saved to PROD** — Owner-reported 49 saved; read-only PROD count today: `samsung-s26-ultra` has **57** specification rows in total (8 variants) — difference not investigated.
  4. **PDP Specifications — PROD LIVE**: Top 7 by default, Show more up to 25, compact 2-per-row horizontal cards, 1000px block (Worker `1e13f4f3`).
  5. **GPT Excel Instructions — PROD LIVE**: GPT Instructions worksheet (text only, never imported) + concise section row limits (Workers `b89f53c9`, `1e13f4f3`).
  6. **Discount % column — PROD LIVE** in the variant editor for all product categories (Price = Compare-at × (1 − %), derived, not stored; Worker `d92d789f`).
  7. **Android Stock Update — S26 FE parser fixes deployed** (frontend only, no DB change): multiline grouping of a model-only heading + RAM/storage sub-headings, and in "Only products in this list" a phone missing from the catalog is held as **New Phone — Review Required** (created as a draft only after the Owner's "New phone" confirmation) — Worker `30500e66`; then model-heading association through list decoration (`*bold*`, emoji/bullet, trailing colon) and `8GB/256GB`, `8/256`, `8+256` sub-headings — Worker `6d4dbecc`.
  8. Also deployed today (navigation / tools): Admin menu simplification + final nav fix (Workers `ce6781fc`, `cc9875fe`), Catalog live variant editor Option A (`e3b120b7`).
- **OPEN ISSUE — PRIORITY FOR TOMORROW: Samsung S26 FE Android Stock Update still fails in the actual PROD browser** (OWNER-REPORTED screenshot): heading "Samsung S26 FE" → not recognised as a phone; 6 variants → Needs Attention "brand / phone name missing"; 0 matched products / 0 price updates.
- Expected: existing `samsung-s26-fe` (6 variants, read-only verified today: MB291–MB296, 256 GB + 512 GB × Green / Graphite / Blue) → Graphite 256 GB (MB292) Rs 235,000, Graphite 512 GB (MB295) Rs 299,000; Pistachio + Blueberry stay unresolved (colour aliases HOLD). **No S26 FE price/stock update has been performed.**
- Preserved findings (do NOT repeat): the deployed code (export `E:\iso-export-s26fe-final-1124-src`) run in Node against a read-only PROD catalog copy gives 6 rows, 1 matched product, 2 price changes (MB292, MB295), 4 colour holds — for the plain list and for bold / emoji / colon / `8GB/256GB` / `8/256` / `8+256` spellings. The Owner's screenshot equals the OLD (pre-`30500e66`) behaviour. `Samsung Galaxy S26 FE` would instead show "New Phone — Review Required" (not this symptom). The page re-parses the saved draft text on every Check (saved drafts store text, not results). DEV `index.html` is cached up to 1 hour (`max-age=3600`); PROD is `max-age=0, must-revalidate`. Saved browser-local "Your fixes" are keyed by line text + colour — fixes saved against the old split lines cannot match the new grouped lines, but they have affected previews before (Owner).
- **Not yet confirmed: browser/cache issue vs a discrepancy between the actual pasted input and the parser.** Tomorrow: start with the browser-vs-deployed-code discrepancy (which Admin chunk the Owner's browser loads vs `AdminApp-DJZ-KX7N.js`, and the exact pasted text incl. invisible characters) — do NOT repeat earlier investigations, parser rewrites, tests or deployments.
- **Pending:** (1) **S26 FE browser-vs-deployed-code discrepancy** (priority, above). (2) **Simplify Single Product Spec Upload's `APPLY N SPECS` typed confirmation** — not yet implemented. (3) Focused commit(s) so Git matches PROD Worker `6d4dbecc` + push — Owner approval (exclude HOLD colour-alias / Banner Editor changes). (4) Gmail QA — SKIPPED/HOLD; (5) Homepage Banner Editor — HOLD; (6) colour aliases (Pistachio → Green, Blueberry → Blue, etc.) — HOLD; (7) optional DEV parity.
- **HOLD:** Homepage Banner Editor, colour aliases. Gmail QA SKIPPED/HOLD (not CLOSED).
- No code fix, test, browsing, deployment, migration, commit, push, stash or reset in this handover session (docs only; read-only Git / Wrangler / Supabase queries). All earlier CLOSED features stay CLOSED and documented below.

**2026-11-22 FINAL SESSION HANDOVER (previous; historical where 2026-11-23 differs):**

- **Git (VERIFIED):** HEAD `4a11c9f`, 25 unpushed, 73 uncommitted, nothing staged; migrations **DEV 79 = PROD 79**, 0 pending.
- **Live:** **PROD Worker `bdfbd8a1-7550-4366-809e-3b73fa6412d5`** (rollback `57bf2522`); DEV entry `index-BseYczYw.js`; Git does NOT match PROD.
- **Owner-confirmed PROD QA:** `#DCEAF9` **PUBLISHED — CLOSED**; Same Model Specs (iPhone 18 Pro Max, both products 29 specs, future sharing) **PASS**; Admin Category + Subcategory Search **PASS**; PDP Auto-Fit/Zoom **APPROVED**; iPhone Warranty + Smart Parser **CLOSED**.
- **HOLD / SKIPPED:** Homepage Banner Editor **HOLD**; Gmail QA **SKIPPED/HOLD (not CLOSED)**. Mobile Menu, `HK Approved`, PTA localhost issue removed from pending (Owner).
- **Remaining:** focused commit + push (Owner approval); Gmail QA when resumed; Banner Editor when released; optional DEV parity.

**2026-11-22 PROD Owner role + preview wording (previous; detail in `PROJECT_HANDOVER.md` §0):**

- **Root cause:** PROD Owner account was `admin` (no `owner` profile) → Owner-only RPCs refused it → Publish disabled. **Fixed** by an Owner-approved one-row update to **`owner`** (VERIFIED; other profiles unchanged).
- **Wording/messages fix LIVE** on DEV + PROD; **PROD Worker `bdfbd8a1-7550-4366-809e-3b73fa6412d5`** (rollback `57bf2522`).
- **Owner next:** Publish `#DCEAF9` (DEV then PROD).

**2026-11-21 DEV → PROD ROLLOUT (previous; detail in `PROJECT_HANDOVER.md` §0 rollout row, §4V):**

- **LIVE on DEV + PROD (VERIFIED):** Global PDP Background (Solid Colour only, default `#DCEAF9` — **not yet published**); PDP Image Auto-Fit + white-gap matching + responsive fixes; Same Model Specs (final verified sheet workflow; no approved specs yet); Spec Upload tabs; Admin Catalog Category + Subcategory filter.
- **Database:** `202611200001` + `202611200002` → **DEV 79 / PROD 79**; data fingerprints identical before/after; nothing published.
- **Frontend:** **PROD Worker `57bf2522-6acc-40d0-9de5-78cd40500a30`** (rollback `584d37bb`), entry `index-C6BpcY8H.js`; DEV entry `index-Mkbq-BY5.js`; live checks PASS (routes, homepage unchanged, PDP desktop + 375 px, no console errors).
- **Excluded:** Banner Editor HOLD (UI/reader/Edge Function not deployed; tables inert); PTA variant issue SKIP; Gmail/Smart Parser/CLOSED modules.
- **No commit/push**; Git ≠ PROD (focused commit needs separate Owner approval).
- **Owner next:** signed-in Admin QA; Publish `#DCEAF9`; first final verified sheet.

**2026-11-21 End-of-Day (previous — superseded by the rollout above where it differs; detail in `PROJECT_HANDOVER.md` §0, §4U, §11, §14):**

- **Git / environments (VERIFIED read-only):** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), **nothing staged**, `git status --short` = **71** (the 66 of 2026-11-20 + 5 new: `scripts/pdpMediaSync.test.mjs` modified; `scripts/pdpGalleryBackground.test.mjs`, `src/admin/PdpBackgroundSetting.tsx`, `src/lib/pdpGalleryBackground.ts`, `src/lib/pdpGalleryBackgroundDb.ts` untracked). Local migrations **79** files; DB history not re-queried (last verified **DEV 77 / PROD 77**); **`202611200001` + `202611200002` NOT applied** (both edited today as files). PROD Worker unchanged **`584d37bb`** (rollback `aaae9f19`; not re-checked, no deployment); DEV frontend not redeployed. Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`. **No commit, push, migration, deployment, database write or cleanup.**
- **PROD LIVE vs LOCALHOST:** PROD unchanged since the 2026-11-19 iPhone Warranty fix. **Localhost only:** Banner Editor (HOLD), Same Model Specifications, Spec Upload tabs, PDP Image Auto-Fit + white-gap colour matching, Global PDP Background, label removal.
- **Same Model Specifications — iPhone + Android (LOCALHOST COMPLETE):** same model = same common specs; PTA / `(Used)` / storage / trailing colour / brand / Galaxy-Moto series words ignored; Pro, Pro+, Plus, Max, Ultra, Lite, FE, 5G keep models apart. Owner approval (tick + typed phrase) saves the approved list (`model_common_specifications`) and adds missing specs to every product of the model (add-only); **future products** get approved specs automatically (deferred trigger); **unverified specs never copied**; **corrections** only when the Owner ticks them (only products still showing the old approved value follow). RPC `apply_model_common_specifications` (Owner only). Migration `202611200002` edited, NOT applied. The 29 iPhone 18 Pro Max specs still need verification before approval.
- **Spec Upload:** `/admin/spec-upload` now has **Single Product** (existing upload, unchanged) + **Same Model (iPhone + Android)** tabs; separate Model Specs sidebar item removed; old address opens the Same Model tab.
- **PDP Image Auto-Fit + white-gap colour matching (LOCALHOST):** image box follows the image's shape (portrait ~1.85–1.9× larger), never cropped/stretched; even non-white image edges colour the box (tiny cached 32 px sample). **Mobile PDP Owner QA PASS (OWNER-REPORTED).**
- **Global PDP Background (LOCALHOST COMPLETE; Owner QA PENDING):** Admin → Media section: Default / Solid colour / Background image (desktop landscape + mobile portrait), live preview, Preview on Localhost, Reset to Default, Owner-only Publish (typed `PUBLISH PDP BACKGROUND`). Scope `pdp_gallery` added to migration `202611200001` (not applied) → preview-only mode until DEV rollout. **"ISOLUTIONS SELECTED" label removed.**
- **Global PDP Background — OWNER DECISION (2026-11-21, OWNER-REPORTED; latest — wins over the bullet above):** **Solid Colour `#DCEAF9`** selected by the Owner (desktop screenshot visually preferred over `#EDF4FC`). The **Background Image** option stays available (not removed). **Transparent product images** preferred for a clean presentation. **Final Owner approval and DEV/PROD rollout PENDING** — nothing published (migration `202611200001` not applied). Later same-day localhost fixes (Claude-verified, uncommitted, files already in the 71): the background never shows through the product image (normal blending, no multiply); the image box keeps the image's shape at 67 / 100 / 125 % browser zoom; on phones the preview notice is one compact line and a desktop-only background image is cropped from its bottom edge; preview data is per browser + address (the LAN phone address needs its own Admin preview).
- **Global PDP Background — SIMPLIFIED to Solid Colour only (2026-11-21, Owner instruction; LOCALHOST, VERIFIED; latest — wins over both bullets above):** Admin → Media → Global PDP background now offers **only Solid Colour** (colour picker + hex), default **`#DCEAF9`**; **Live preview, Preview on Localhost, Reset to Default (= `#DCEAF9`) and Owner-only Publish kept**. **Removed from the Admin:** Default and Background image choices, Desktop/Mobile image Upload / Replace / Remove (and their unused Admin CSS). An older stored "default"/"image" value opens as a solid colour (its colour, else `#DCEAF9`). **Kept on purpose (not unused):** storefront + `src/lib/pdpGalleryBackground.ts` still read "default"/"image" values and migration `202611200001` is untouched, so an older value never breaks a page. Storefront unchanged: nothing published = built-in look (the Owner must Publish `#DCEAF9` after DEV rollout). Product images, Auto-Fit and gallery unchanged. QA: focused tests 57/57, `tsc -b` + ESLint PASS, Admin section checked in an offline harness, PDP desktop + 375 px with `#DCEAF9`. **Owner final QA PENDING; DEV/PROD rollout PENDING.**
- **Same Model Specifications — FINAL APPROVAL WORKFLOW (2026-11-21, Owner decision; LOCALHOST, VERIFIED; latest — wins over the Same Model bullet above):** the Owner gives the specification Excel/CSV to ChatGPT; ChatGPT verifies it against official sources and returns the **final verified sheet, which is already APPROVED**. Admin → Spec Upload → **Same Model**: choose the exact model → upload the final sheet (reading the file **never writes**) → preview → **one "Apply approved sheet" click** (+ a summary confirm). **Removed:** "I verified…" tick, typed `APPROVE …` phrase, per-correction ticks and the "copy from a product" source (product specs are unverified). **Applied:** existing exact-model products get missing specs (add-only, never overwritten); future exact-model products get the approved list automatically (existing deferred trigger). **Corrections:** a sheet value different from the saved approved value corrects it automatically; only products still showing the old approved value follow; any other stored value is kept (conflict). **Never applied:** rows whose optional **Status** column is not Verified/Approved, blank / `TBD` / `N/A` / `?` values, variant facts; unknown sections and duplicate labels block the sheet; ambiguous titles never match. Server RPC `apply_model_common_specifications` (Owner only, exact model re-checked) and migration `202611200002` **unchanged, NOT applied**. QA: model specs + Spec Upload + security **42/42** (new end-to-end sheet test incl. correction + future product), `tsc -b` + ESLint PASS, page checked in an offline harness (file select = no RPC call). **Owner QA PENDING; DEV/PROD rollout PENDING** (with `202611200002`). **ChatGPT role:** prepares the final verified sheet (Section, Label, Value, optional Status = Verified) for the Owner.
- **Other:** Banner Editor **HOLD**; Mobile Menu **PENDING**.
- **QA (VERIFIED):** focused suites PASS (model specs 18, Spec Upload/security 40, PDP 33, PDP background + banners 48 incl. in-memory migration replay); `tsc -b` PASS; ESLint 0 errors; dev build PASS; **full suite 1366 / 1367** (only the pre-existing `phase4.test.mjs` Cartesian failure).
- **Localhost:** `http://127.0.0.1:5173/` (DEV data); LAN `http://192.168.1.101:5174/` (same Wi-Fi; stop when not needed).
- **Next session (2026-11-22), each step separately approved:** (1) Global PDP Background — Owner final QA of the Solid-Colour-only Admin + approval of `#DCEAF9`; (2) Same Model Specifications — Owner QA of the final-sheet workflow; the 29 iPhone 18 Pro Max specs go through ChatGPT verification as a final sheet; (3) DEV rollout of `202611200001` + `202611200002` + Edge Function + DEV frontend (explicit DEV ref) -> DEV QA -> PROD; (4) Banner Editor HOLD; (5) Mobile Menu scope; (6) older open items (warranty visual QA, focused commit to match Worker `584d37bb`, Smart Parser QA, `HK Approved`, Gmail inbox/retry); (7) push only on Owner instruction.

**2026-11-20 End-of-Session (previous — superseded by 2026-11-21 above where it differs; detail in `PROJECT_HANDOVER.md` §0, §4S, §4T, §11):**

- **Git / environments:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), **nothing staged**, `git status --short` = **66** before and after this documentation update (the 4 handover docs were already modified) = the 50 entries of 2026-11-19 + **16 new**: modified `scripts/homepagePerformance.test.mjs`, `scripts/securityRls.test.mjs`, `src/StorefrontApp.tsx`, `src/styles.css`, `supabase/functions/cloudinary-upload-signature/index.ts`; untracked `scripts/homepageBanners.test.mjs`, `scripts/iphoneModelSpecs.test.mjs`, `src/admin/BannerManager.tsx`, `src/admin/IphoneModelSpecs.tsx`, `src/lib/bannerPreviewStore.ts`, `src/lib/homepageBanners.ts`, `src/lib/homepageBannersDb.ts`, `src/lib/iphoneModelSpecs.ts`, `src/lib/iphoneModelSpecsDb.ts`, `supabase/migrations/202611200001_site_content_homepage_banners.sql`, `supabase/migrations/202611200002_iphone_model_shared_specifications.sql`. Already-modified `src/admin/AdminApp.tsx` and `src/admin/admin.css` gained the two new Admin routes/nav items and their CSS. Local migration folder **79** files; database history **not re-queried** (last verified **DEV 77 / PROD 77**, last `202611190001`); **`202611200001` and `202611200002` are NOT applied anywhere**. PROD Worker unchanged **`584d37bb-06b6-4105-8900-7e0e0c5bf26f`** (rollback `aaae9f19-5ebc-4fac-aa62-27cf290b7679`); DEV frontend not redeployed. Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`. Localhost Vite server `npm run dev` running at `http://127.0.0.1:5173/` (reads DEV). No commit, push, migration, upload, deployment, database write or cleanup in this session.
- **Homepage Banner & Slider Editor (Website Editor Phase 2 + the Phase 1 foundation it needs) — LOCALHOST DEVELOPMENT COMPLETE; DEPLOYMENT HOLD.** Admin route `/admin/homepage-banners` (nav "Homepage Banners"), Owner only (server-side). Existing 7 slides = built-in default and fallback (nothing published / read fails / unusable data). Desktop + mobile image upload/replace (signed Cloudinary `<root>/site/<uuid>`), add/remove, Up/Down order, enable/disable, optional heading / button text / internal link, live Desktop/Mobile preview (real homepage in a scaled frame), **Preview on Localhost** (real homepage `/?bannerPreview=1`, browser-local only, survives refresh, labelled "Localhost preview — not published", **Exit Preview**), Save Draft / Publish / Restore-to-draft. Carousel logic, timing, lazy loading and the 7 banners unchanged. Localhost QA fixes done: preview link + exit; editor/preview overlap (sticky preview under the sticky Admin top bar); preview UI (root cause: bare `<header>` tags picked up the storefront `header` rule — replaced by classed divs; no horizontal scrollbar/clipping; verified 1440/1280/390, Banner 7, both modes). Migration **`202611200001` file only** (tables `site_content_versions` + `site_assets`, RLS, Owner-only RPCs, published-only public read `get_published_site_content`, server validator). Edge Function `cloudinary-upload-signature` gained an Owner-only `siteAsset` target — **source only, not deployed**. Until the migration is applied the editor runs in **preview-only mode** (Save/Publish/Restore/upload disabled). Owner final localhost visual QA after the last fix — pending (OWNER-REPORTED items only when the Owner confirms). Details §4S.
- **iPhone Model-Based Shared Specifications — LOCALHOST DEVELOPMENT COMPLETE; migration `202611200002` NOT applied.** Rule: same iPhone model = same common specs, whatever PTA, New/Used, colour, storage or "Apple" in the title. Admin route `/admin/iphone-model-specs` (nav "iPhone Model Specs"): choose model -> give specs once (copy from a product of that model, or one Section/Label/Value CSV/XLSX) -> preview of every exact matching product (add / already present / conflicts kept) -> typed confirmation `APPLY <n> SPECS TO <m> PRODUCTS`. Reuses `product_specifications` storage and the Spec Upload planner; PDP unchanged. Add-only, never overwrites, never renames titles/URLs, variant facts never shared; Owner only and exact model re-checked on the server. Read-only PROD finding: `Apple iPhone 18 Pro Max` (PTA Approved) has **29** specs, `iPhone 18 Pro Max` (Non-PTA, slug `apple-iphone`) has **0**. **Pending:** (1) accuracy verification of those existing 29 specs against an official source before sharing them; (2) Owner decision on automatic sharing for future iPhones (today a newly added product of the model needs the model page re-run; only missing specs are added); (3) DEV apply of `202611200002` -> DEV QA -> PROD. Details §4T.
- **Mobile Menu improvement — PENDING** (Owner-listed; not started in this session; no design or code change made; scope to be defined by the Owner).
- **QA (VERIFIED):** focused tests PASS (homepage banners 24, homepage performance 8, security RLS 7, iPhone model specs 11); `tsc -b` PASS; ESLint 0 errors on changed files (4 pre-existing warnings in unchanged carousel/collection code); `build:dev` PASS; full suite **1350 / 1351** — the only failure is the pre-existing, unrelated `phase4.test.mjs` "variants remain explicit rows without Cartesian generation".
- **Completed modules stay CLOSED** (no reopening).

**2026-11-19 Final Checkpoint (LATEST — supersedes everything below where it differs; full detail in `PROJECT_HANDOVER.md` §0, §4R, §4R.1, §11):**
- **iPhone Warranty Optional fix — PROD LIVE (Owner-approved rollout, VERIFIED unless marked).** New + Used iPhone warranty optional: supplied/existing warranty kept exactly (no backfill, clear or overwrite); absent → NULL/blank, no default, no Needs Review; a missing warranty no longer blocks publishing; PDP hides the warranty row when none exists; Android and all other categories unchanged.
- **Migrations DEV 77 / PROD 77 / local 77** (last `202611190001`, applied with explicit `--remote` project refs after dry-runs listing only that file; validator md5 `f2f1e4ff…` on both; before/after data fingerprints identical on both).
- **PROD Worker** `isolutions-pakistan-test` **`584d37bb-06b6-4105-8900-7e0e0c5bf26f`** · **rollback `aaae9f19-5ebc-4fac-aa62-27cf290b7679`** (clean export `E:\iso-export-iphone-warranty-prod` = `4a11c9f` + live parser file + the 3 warranty files). **PROD deployment verification PASS** (live HTML, entry and Admin chunk byte-identical; key routes 200; `www` 301).
- **Pending visual QA:** PDP warranty row and signed-in Add Product screen. **DEV frontend not redeployed.** Behavioural validator call not run (read-only role lacks EXECUTE; not bypassed).
- **Git:** before the documentation update `git status --short` = **50**, HEAD **`4a11c9f`**, nothing staged, **no commit, no push**; after it = **50** (the 4 handover docs were already modified). Git does **not** match PROD Worker `584d37bb`. Supabase CLI still linked to PROD.
- **Agent iPhone data checklist:** `PROJECT_HANDOVER.md` §4R.1 — mandatory: model, storage, colour, price, New/Used, PTA (page choice or list words); optional: SIM (`Physical Dual` only); not read: warranty, RAM, grade, battery, cycles, quantity.
- **Next (each separately approved):** (1) visual QA on PROD; (2) focused Git commit (warranty files + `src/lib/iphoneStockUpdate.ts` + tests + migrations `202611060001` / `202611190001`); (3) DEV frontend redeploy; (4) Smart Parser PROD Check Changes QA; (5) optional supplier-warranty wording parsing (Owner sample needed); (6) `HK Approved` preservation — pending; (7) Admin Gmail inbox check + first retry — pending; (8) Website Editor — HOLD; (9) push of 25 local commits — Owner instruction only. Mandatory DEV step stays in force.

**2026-11-18 End-of-Day checkpoint (PREVIOUS — warranty item superseded 2026-11-19; otherwise supersedes everything below where it differs; full detail in `PROJECT_HANDOVER.md` §0, §4R, §4S, §11):**
- **Git (VERIFIED read-only 2026-11-19):** branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`**, upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), **nothing staged**, `git status --short` = **50** (44 + 6 iPhone-warranty entries). Local migrations **77**; DB history last verified **DEV 76 / PROD 76**. PROD Worker unchanged `aaae9f19` (rollback `1babe760`). Supabase CLI still linked to PROD.
- **iPhone Warranty Optional fix — LOCALHOST ONLY, NOT PROD LIVE.** Owner rule: New and Used iPhone warranty optional; supplied warranty kept; absent → NULL, no default; never blocks parsing, manual entry or publishing; PDP shows no placeholder; existing warranties unchanged; Android and other categories unchanged. Root cause: the publication validator required a warranty for New iPhones (only Used exempt) and Add Product marked it required. Changed on localhost (uncommitted): `src/lib/manualProduct.ts`, `src/admin/AddProduct.tsx`, `src/admin/AdminCatalog.tsx` (help text), new `scripts/publicationNewIphoneWarranty.test.mjs`, updated tests `manualProductAllCategories`, `publicationUsedIphoneWarranty`, `publicationAccessoriesWarranty`, `gadgetStockProductRpc`; **migration `202611190001_publication_new_iphone_warranty_optional.sql` — file only, NOT applied**. QA: focused **129/129 PASS**, `tsc -b` + ESLint PASS, full suite **1315 / 1316 PASS** (VERIFIED re-run 2026-11-19; the only failure is the unrelated pre-existing `phase4.test.mjs` "variants remain explicit rows without Cartesian generation"). No deployment or migration authorized. Supplier warranty wording in iPhone stock lists is not parsed (shown as "Lines not understood") — separate follow-up.
- **Simple Website Editor — PLANNING COMPLETED, IMPLEMENTATION NOT STARTED (HOLD).** Owner direction: simple editor in Admin Studio (not a Shopify clone): Announcement Bar (text, background/gradient, colours, speed, direction, links, show/hide), homepage banners, existing section editing/reordering, **+ Add Section** with six templates (Image + Text, Promotional Banners, Product Collection, Text Section, Category Cards, Special Offer), desktop/mobile preview, Draft / Publish / Restore, **Owner-only access**, existing design preserved, product/stock/checkout/order rules protected. Four-phase Master Plan prepared and reviewed. Pending Owner decisions: Bundle Offers, external links, announcement pause button.
- **Deployment workflow:** Owner prefers localhost QA → direct PROD; **the mandatory DEV step remains** until a formal, scoped exception and safety procedure are approved — not deployment authorization.
- **Owner-reported (not checked by Claude):** WiFi DNS fixed with Google DNS `8.8.8.8` / `8.8.4.4`; iPhone image zoom concern **CLOSED**; an existing iPhone title manually edited and republished by the Owner.
- **Still pending:** Smart Parser PROD Check Changes QA / commit / DEV deploy (unchanged PROD deploy of 2026-11-18); preservation of supplier wording such as `HK Approved`; Admin New Order Gmail inbox check + first real automatic retry.

**2026-11-18 checkpoint (Smart Parser; historical where it differs from the block above; full detail in `PROJECT_HANDOVER.md` §0 and §4Q):**
- **Git:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), nothing staged, `git status --short` = **44** before this documentation update (the 42 entries of 2026-11-17 + `src/lib/iphoneStockUpdate.ts` + `scripts/iphoneStockUpdate.test.mjs`, both **uncommitted**); still **44** after it (the 4 handover docs were already modified). Migrations unchanged (DEV 76 / PROD 76).
- **Status:** **iPhone Stock Smart Parser fix — PROD DEPLOYED (2026-11-18, Owner-approved, VERIFIED).** The iPhone Stock Update parser now reads the supplier block format: colour line (above or below the model) + model without storage + one `storage @ price` line per storage; flexible spacing, case, storage and price notation. Original input `HK -Approved Burgundy` / `IPhone 18Pro Max` / `256Gb @578,500` / `512Gb @567,400` → Apple iPhone 18 Pro Max, Burgundy, 256 GB Rs 578,500 + 512 GB Rs 567,400. **`HK Approved` is kept as a note only — never mapped to PTA Approved / Non-PTA**; PTA still comes from the page choice or a PTA word. Missing colour/storage, two storages, clashing PTA or a bare `Approved` → Needs Review (never guessed). New/Used matching, stock rules and the plan are unchanged. **Localhost QA PASS; 65/65 focused tests PASS** (`iphoneStockUpdate` + `iphoneStockPhoneRpc`). **PROD:** clean export `E:\iso-export-iphone-parser-prod` = `4a11c9f` + only `src/lib/iphoneStockUpdate.ts` (`wrangler.jsonc` + `.env.production.local` copied from `E:\iso-export-admin-alert-prod`) → `npm ci` → `build:prod` → guard OK for PROD, blocked for DEV → `npx wrangler@4.150.0 deploy` → Cloudflare Worker `isolutions-pakistan-test` **version `aaae9f19-5ebc-4fac-aa62-27cf290b7679`** (rollback **`1babe760-cd9d-43eb-8c2f-e314ef4c6839`** = `4a11c9f`). Only the Admin chunk changed in content (`AdminApp-DD1fGwSS.js`, entry `index-Dvk9D_9p.js`). **PROD verification PASS (read-only):** live entry + Admin chunk + root HTML byte-identical to the build; `/`, `/shop`, `/admin/iphone-stock-update`, `/admin/orders`, `/staff`, `/checkout` → 200 on the root domain and `workers.dev`; `www` → 301 root. **Pending:** actual PROD Admin **Check Changes** QA (needs Owner sign-in; Check Changes only, never Update Website); **DEV parser deployment** (DEV still runs the old parser); **Git commit of the parser + test files** (Owner approval — Git does not yet match PROD Worker `aaae9f19`). **No database write, migration, stock update, commit or push.**
- **Next:** Owner signs in to PROD Admin → iPhone Stock Update → pastes the original HK Approved input → **Check Changes only** (QA); then, each separately approved: commit `src/lib/iphoneStockUpdate.ts` + `scripts/iphoneStockUpdate.test.mjs` (temporary index, nothing else), DEV parser deployment, push. The 2026-11-17 pending items (PROD Admin New Order Alert inbox check on the next genuine order) still stand.

**2026-11-17 checkpoint (supersedes the 2026-11-15 text below where it differs; full detail in `PROJECT_HANDOVER.md` §0 and §4P):**
- **Git:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`**, upstream `a61eb43`, **25 local commits not pushed** (Git push NOT approved), **nothing staged**, `git status --short` = **42** (all preserved). **Commit A `46c9958`** = Vendor Gmail Notifications (12 files). **Commit B `4a11c9f`** = Admin New Order Alert + retry scheduler (10 files). Migrations **DEV 76 / PROD 76** (last `202611180001_admin_order_notification_retry_schedule.sql`). PROD Cloudflare Worker `isolutions-pakistan-test` version **`1babe760-cd9d-43eb-8c2f-e314ef4c6839`** (rollback **`a0a36ed7-74bc-4891-932b-771ab84e3d72`**). Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`.
- **Status:** Order Management: **PROD LIVE, QA CLOSED**. Vendor Gmail Notifications: **PROD inbox delivery PASS (OWNER-CONFIRMED 2026-11-16)**. Admin New Order Gmail Alert: **PROD DEPLOYED**; DEV inbox delivery **PASS (OWNER-CONFIRMED; first landed in Spam, marked Not Spam)**; **PROD actual inbox delivery PENDING** (next genuine order). Automatic retry scheduler: **PROD LIVE**, runs every minute, idle verification PASS; an actual retry delivery is **not yet verified**. No PROD test order was created during this rollout. GTM/GA4 and all existing HOLD/CLOSED decisions are unchanged.
- **Emails:** sender `ordersisolution@gmail.com` (Gmail API, `gmail.send`). Admin New Order Alert → `isolutionpakistan89@gmail.com` on every committed storefront order (deferred trigger at commit; storefront keepalive call + Admin Orders backup drain + pg_cron every minute). Vendor emails → iSolutions `ordersisolution@gmail.com`, Piyavey `isolutionspiyave@gmail.com`, only after Confirm & Release, one per vendor, no prices/customer data.
- **Retry:** backoff 1/5/15/60/240 min, max 6 attempts, 5-min lease, `skip locked` (no duplicate drains; rare at-least-once duplicate possible). Scheduler idle = no HTTP call.
- **Security:** Gmail credentials only in Edge Function secrets + a private local file; public admin function takes no input; service role used server-side only; RLS Admin-only; no customer personal data in the Admin alert.
- **Off switches:** delete secret `ADMIN_ORDER_EMAIL_PROVIDER` (Admin alert) / `VENDOR_EMAIL_PROVIDER` (vendor); `cron.unschedule('admin-order-notifications-retry')` (approval); Worker rollback `a0a36ed7…`. Checkout is never affected.
- **Test orders:** DEV `ISP-ORD-000010` (mixed, alert sent in 2 s, not released — keep). No PROD test order in this rollout. PROD data before = after.
- **Export folder** `E:\iso-export-admin-alert-prod` contains `.env.production.local` — do not expose or delete without Owner instruction.
- **Next step:** PROD Admin inbox verification on the next genuine order (Owner). Git push not approved.

**Historical (2026-11-15) state follows.**

### 6.0 Current state as of 2026-11-15 — PROD Gmail Notifications rollout (HISTORICAL)

**Status labels:** VERIFIED (Claude checked) · OWNER-REPORTED (Owner did/saw it; not independently checked) · CLOSED (do not reopen) · HOLD (waits for Owner instruction).

**Latest checkpoint (2026-11-15 — PROD Gmail Notifications rollout; supersedes the End-of-Day checkpoint below where they differ):**
- **Gmail Staff Email Notifications — PROD DEPLOYED (VERIFIED).** Gmail API (OAuth refresh token, `gmail.send` only), sender `ordersisolution@gmail.com`; one email per vendor (iSolutions Pakistan → `ordersisolution@gmail.com`, Piyavey → `isolutionspiyave@gmail.com`). **Migrations DEV 74 / PROD 74** (PROD dry-run listed only `202611160001`). PROD secrets set (names only: `VENDOR_EMAIL_PROVIDER`, `GMAIL_OAUTH_CLIENT_ID`, `GMAIL_OAUTH_CLIENT_SECRET`, `GMAIL_OAUTH_REFRESH_TOKEN`, `GMAIL_SENDER_ADDRESS`, `PUBLIC_SITE_URL=https://isolutionspakistan.com`). Edge Function `vendor-order-notifications` ACTIVE, `verify_jwt=false`, server-side Admin check. Frontend: clean export of `066ea1a` + 3 notification UI files → **Cloudflare Worker version `a0a36ed7-74bc-4891-932b-771ab84e3d72`** (rollback `f3374f81-55f1-4e63-b313-dc3d19536435`); Admin email status + Retry live. PROD orders/stock snapshot unchanged; outbox 0 rows. **DEV actual inbox delivery PASS for both vendors (OWNER-REPORTED, `ISP-ORD-000009`)**; DEV function still sends the older layout. **PROD actual inbox delivery: PENDING.** No email sent, no order touched, no Firebase deploy, no commit.
- **Operational:** every future PROD Confirm & Release sends real vendor emails; kill switch = remove secret `VENDOR_EMAIL_PROVIDER`.
- **Git:** HEAD `066ea1a`, 23 local commits not pushed, `git status` **54**; the deployed email files are still uncommitted.
- **Tomorrow's pending decisions (NOT authorized):** (1) first real PROD email verification; (2) focused Git commit of the email-notification files.

**Checkpoint (2026-11-15 — End-of-Day Handover; historical where it differs from the checkpoint above; supersedes the 2026-11-14 checkpoints below where they differ):**
- **Order Management — PROD LIVE; further QA CLOSED by Owner instruction.** Two-vendor assignment (iSolutions Pakistan + Piyavey), premium Admin Orders + Staff Dashboard, automatic vendor suggestions with manual override, atomic Confirm & Release. **VERIFIED:** PROD **73** migrations; commit **`066ea1a`**; Cloudflare Worker version **`f3374f81-55f1-4e63-b313-dc3d19536435`** (rollback `4e1b0eff-…`). **VERIFIED:** 3 PROD test orders created by Claude through the live storefront checkout (Owner-approved): `ISP-ORD-000002` (AC029, Rs 2,650), `ISP-ORD-000003` (GD120, Rs 348), `ISP-ORD-000004` (AC029 + GD120, Rs 2,798); read-back after creation: New, not released, stock AC029 10 → 8 and GD120 30 → 28, `ISP-ORD-000001` unchanged, no external call at checkout. **OWNER-REPORTED:** both PROD Staff accounts created and login verified; mixed-order release + per-vendor Staff visibility PASS (not re-queried by Claude). **Preserve** the real order and all test-order records.
- **Email Notifications — LOCALHOST IMPLEMENTED, PROD PENDING** (handover §4O): vendor-specific email outbox (migration `202611160001` — file only), Edge Function `vendor-order-notifications` (not deployed, no provider transport), Admin per-vendor email status + Retry. One email per released vendor part (UNIQUE per fulfilment), queued inside the release transaction, never blocks release; content = order number, vendor name, own items only, Staff Dashboard link — no prices, no customer data, never the other vendor's items; retry backoff 1/5/15/60/240 min, max 6. **Claude-reported:** 79/79 focused tests, `tsc`, ESLint, build PASS. **Actual email delivery NOT verified.** No email migration or Edge Function deployed. **Sending provider NOT finalized.**
- **Notification decisions (Owner):** Email Notifications approved, implementation in progress · **Web Push HOLD** · **WhatsApp Notifications removed from plan** · **Gmail preferred** for sending · existing `support@isolutionspakistan.com` available · **no new sender address approved** · Gmail API vs SMTP feasibility pending.
- **Git (VERIFIED read-only):** HEAD `066ea1a`, upstream `a61eb43`, **23 local commits not pushed**, nothing staged, `git status --short` = **51**; Supabase CLI still linked to PROD.
- **Next session:** select the simplest reliable Gmail-based automatic email sending approach (security, Edge Function compatibility, free-tier limits) — analysis only; no Gmail account, credentials, DNS change or email activation without Owner approval.

**Checkpoint (2026-11-14 end — Two-Vendor Order Management, localhost; historical — went PROD LIVE on 2026-11-14):**
- Owner-approved two vendors `isolutions` / `piyavey` implemented on **localhost only** (handover §4N): Admin assigns every item (category suggestion, Watches/Bands → iSolutions, Admin confirms), **Release to vendors** creates one vendor part per vendor; each vendor's staff see only their own items + item subtotal on `/staff` and move their own part; parent = earliest active stage; partial cancellation shown; vendor stock returned exactly once; split orders cannot be bulk-changed. Migrations `202611150001` + `202611150002` are **files only — not applied to DEV or PROD**. Tests 1256/1257 (unrelated `phase4` failure); tsc/eslint/build:dev PASS. Git status **60**, nothing staged, HEAD `d712c58`, CLI still PROD. No commit/push/deploy, no staff account, no test order. **Next:** Owner review → DEV migration approval (§4N.9).

**Checkpoint (2026-11-14 — Session Handover):**
- **Git (VERIFIED 2026-11-14):** branch `feature/checkout-orders-shipping`, HEAD `d712c58`, origin `a61eb43`, 22 local commits not pushed, nothing staged, `git status --short` = **55** (43 earlier + 12 uncommitted Order Management entries — handover §0). Supabase CLI still linked to **PROD** (never re-linked). **No commit, push or deployment.**
- **Order Management Phase 1 — Admin Orders UI + Bulk Actions (localhost, uncommitted; PROD pending):** status chips with counts, cleaner list, row checkboxes + Select all visible, bulk toolbar, confirmation (Cancel = red, final, stock returned once), accurate per-order feedback, mobile cards; cancelled orders skipped; RLS unchanged.
- **Order Management Phase 2 — Staff Orders Dashboard + Admin integration (localhost, uncommitted):** `/staff` mobile-first (own login; Active / History; per-staff **seen/unseen** New Orders badge independent of status; Call + WhatsApp; forward-only In Process → In Transit → Delivered; Cancel with confirmation; history; 30 s polling). Admin: labels **Received / In Process / In Transit / Delivered**, Release to staff, status history, Staff updates badge. **Shared staff pool — no individual assignment** (Owner 2026-11-14; supersedes O4 Option A). **Cancelled-order restore HOLD.**
- **Status mapping:** `new` = New; `confirmed` = **Received** (releases to staff; `released_at` set once; **no backfill** of historical orders); `processing` = In Process; **`in_transit` (new)**; `completed` = Delivered; `cancelled` final (stock restored once, existing trigger).
- **Security design:** `staff` role is not an Admin role (`is_catalog_admin` unchanged); staff read only released orders/items via RLS; **no staff UPDATE policy**; status only via `staff_set_order_status` (SECURITY DEFINER, active staff, server-side transitions, status column only); history `order_status_events` written only by trigger; per-staff `order_staff_seen`; Admin `admin_release_orders_to_staff`. Local tests **37/37 PASS** incl. negative security tests.
- **DEV migrations (VERIFIED 2026-11-14):** `202611090001`, `202611140001`, `202611140002` applied **on DEV only** (`db push --remote=acwatgxkcyrdxpcljxjb --yes`, Owner-approved) → **DEV 70**. Post-verification PASS (staff role, in_transit, released_at, new tables with RLS, read-only staff policies, no anon access, definer search_path pinned, triggers preserved); DEV's 8 orders (all cancelled) + stock fingerprints identical. **PROD 68 — untouched.**
- **Tests:** full suite 1243/1245 — 2 unrelated pre-existing failures (`phase4` Cartesian text test; `securityRls` stale authenticated RPC allowlist — update needs approval).
- **Pending:** DEV Staff Test Account (Owner), DEV test orders, real Staff/Admin QA, allowlist update, commit (temporary Git index), push, DEV deploy, PROD migrations + deploy — each separately approved.
- **Next session:** **DEV Staff Test Account creation — Owner approval pending** (handover §4M.9).

**Checkpoint (2026-11-13 — Session Handover, historical — O4 Option A and the staff discussion were superseded on 2026-11-14):**
- **Git (VERIFIED 2026-11-13):** unchanged — branch `feature/checkout-orders-shipping`, HEAD `d712c58`, origin `a61eb43`, 22 local commits not pushed, nothing staged, `git status --short` = 43. Supabase CLI still linked to **PROD** (`nlxfwppywxumymbjkvwt`). Only the 3 handover docs were edited; no code, build, test, deploy, database, DNS or Cloudflare change.
- **Live hosting (VERIFIED read-only HTTP 2026-11-13):** `isolutionspakistan.com` → 200 via Cloudflare, entry `index-BF-3Bly0.js` (= `d712c58` PROD build); `www` → 301 to root. DEV `web.app` serves a different entry `index-BCfx3AbY.js` — `1231ea1` per earlier docs, **not re-verified**. **Migrations not re-queried** — last verified PROD 68 / DEV 67 (historical, 2026-11-10).
- **GoDaddy Professional Email — CLOSED (OWNER-REPORTED):** `support@isolutionspakistan.com`; domain setup, Titan Webmail login, incoming Gmail → Titan and outgoing Titan → Gmail all PASS. **Automated transactional SMTP sending NOT verified** (matters for O2).
- **GTM — account created (OWNER-REPORTED, screenshots):** account `iSolutions Pakistan`, web container `isolutionspakistan.com`, **`GTM-59XZD4R2`** — **not installed, nothing published**.
- **GA4 — account created (OWNER-REPORTED):** property/stream `iSolutions Pakistan - Website` (`https://isolutionspakistan.com`), **`G-C3Z346B0ND`**, stream ID `16331127235`, Karachi timezone, PKR, Shopping, Enhanced Measurement ON — **no tracking code installed; data collection pending.** DigiKhata tracking untouched.
- **GTM + GA4 read-only review — COMPLETED:** no existing tracking code/dependencies; mostly full-page-reload navigation; `/admin` must be excluded; high risks = duplicate `purchase` and customer PII; `/shop?q=` search text in URLs; Enhanced Measurement duplicate safeguards; DEV/PROD drift; PROD hosting = Cloudflare Worker. **Recommended first phase T1 = GTM + GA4 page views only**; e-commerce events = separate approved phase.
- **Cookie Consent Banner — Owner planning approval; implementation NOT approved:** free; Accept / Reject; analytics + marketing denied by default; Google Consent Mode v2; Privacy Policy update; change/revoke option; future Meta Pixel + Clarity compatible. Consent/privacy safeguards come **before** any analytics activation.
- **Order Notifications + Invoice read-only review — COMPLETED:** O1 admin new-order alerts (frontend-only, no migration); O3 invoice View / Print / Save as PDF from stored snapshots (no migration; payment method only — never invent Paid/Unpaid or tax; wording + business address = Owner decisions); O2 automatic email (outbox + trigger + Edge Function; Titan SMTP NOT verified; email failure must never block orders). **Owner correction: `status = new` is NOT a notification "unread" state.** No stored payment-status field.
- **O4 Staff Order Management — Owner decision: Option A, Manual Staff Assignment.** Proposed: Owner/authorized Manager assigns orders; individual secure staff accounts; staff see only assigned orders; internal notes, processing updates, assignment/activity history; Owner monitors/reassigns; role-based permissions; invoice visibility by authorization. **Not decided:** staff status-update permissions, Owner/Manager-only statuses, final roles/access boundaries, workflow — **deferred to the next Owner session**. No development or migration authorized.
- **Next session:** resume the Owner discussion on staff roles, status-update permissions and the combined Order Management Enhancement. Marketing implementation stays pending.

**Checkpoint (2026-11-12, historical — Professional Email CLOSED and marketing progressed on 2026-11-13):**
- **Git (VERIFIED):** unchanged — HEAD `d712c58`, origin `a61eb43`, 22 local commits not pushed, nothing staged, `git status --short` = 43. Only the 3 handover docs were edited (documentation only).
- **Cloudflare migration — CLOSED (OWNER-REPORTED):** Free zone Active; tested Worker **`isolutions-pakistan-test`**, version **`4e1b0eff-cd70-4871-9bea-d4982c5dd8d7`**, serves production; root + `www` custom domains connected; `www` → root **301**; SSL certificates Active; Always Use HTTPS enabled. **Owner QA PASS:** root website, `portal`, `iphone18`, cart, checkout, Admin Studio. No further migration changes requested — **do not reopen**. Claude did not re-verify the live state after cutover.
- **GoDaddy Professional Email — VERIFICATION PENDING (OWNER-REPORTED):** records added in Cloudflare. Owner confirmed saved: ownership TXT `T9147989`, DMARC TXT, DKIM CNAME 1, email CNAME, Autodiscover SRV. **No explicit save confirmation recorded:** SPF TXT `v=spf1 include:secureserver.net -all`, DKIM CNAME 2, MX priority 0, MX priority 10. None independently verified. Next: GoDaddy **Check My Settings** → review; if it fails, focused **read-only** DNS verification before proposing any change. **No automatic DNS modifications** (handover §4J).
- **Marketing Integrations — PENDING (planning only):** free tools only — Google Tag Manager, Google Analytics 4, Meta Pixel, Microsoft Clarity; no paid subscriptions/upgrades; nothing integrated or deployed. Next: check the existing GTM account before creating anything. Reference `Airkart_and_iSolutions_Integrations_Report.docx` (handover §4K).
- **Supabase Usage Monitor — HOLD:** Owner selected a separate private dashboard; planning/development deferred.
- **DEV catch-up — PENDING** (unchanged).

**Checkpoint (2026-11-11, historical — the migration was CLOSED on 2026-11-12) — Cloudflare hosting migration:**
- **Git (VERIFIED):** unchanged — HEAD `d712c58`, origin `a61eb43`, 22 local commits not pushed, `git status --short` = 43. No commit, push or code change for the Cloudflare work.
- **Firebase PROD returns HTTP 509** (Spark bandwidth quota: 10.63 GB of 10 GB, OWNER-REPORTED; 509 VERIFIED). Not a working rollback target.
- **Cloudflare Workers Static Assets test deployment — PASS (VERIFIED):** Worker **`isolutions-pakistan-test`**, URL **`https://isolutions-pakistan-test.growthifyedge.workers.dev`**, version **`4e1b0eff-cd70-4871-9bea-d4982c5dd8d7`**; assets-only (no Worker script; SPA fallback via `not_found_handling`); clean `d712c58` PROD build byte-identical to the Firebase PROD build; PROD Supabase only. The Worker config exists only in the clean export folder `E:\iso-export-d712c58-cf\wrangler.jsonc`. (Cloudflare Pages creation had failed with API error `8000000`.)
- **Owner authenticated Admin QA PASS; performance better than Firebase (OWNER-REPORTED).**
- **Cloudflare Free zone `isolutionspakistan.com` created with 12 DNS records (OWNER-REPORTED)** — status Pending. `portal` (A `76.76.21.21`), `iphone18` (CNAME Vercel) and `_domainconnect` are **DNS only**; root A (Firebase) and `www` CNAME (Shopify) currently Proxied; Shopify verification CNAME + TXT, 3 CAA and other TXT preserved. **GoDaddy and Cloudflare DNS backups saved (OWNER-REPORTED).**
- **GoDaddy/Afternic sale listing removed (OWNER-REPORTED).** Registry still shows nameservers **`ns3.afternic.com` / `ns4.afternic.com`** (VERIFIED, changed 2026-11-10 19:43 UTC); every hostname incl. `portal` and `iphone18` currently resolves to Afternic parking (VERIFIED via Google DNS).
- **Cloudflare nameserver cutover — PENDING** (Owner approval). Worker Custom Domains attach only after the zone is Active (official docs). Plan + STOP conditions in handover §4I.
- **DEV catch-up — PENDING** (DEV `1231ea1`, lacks migration `202611090001`).
- **Supabase Usage Monitor — PENDING after the migration** (Supabase Free 5 GB egress; Cloudinary 25 credits).
- **Piyave tasks 1–3 (descriptions, 14 subcategory decisions, GD115/GD152 images) — CLOSED by the Owner; do not reopen.**

**Checkpoint (2026-11-10, VERIFIED; hosting superseded by the 2026-11-11 block above):**
- **Git:** branch `feature/checkout-orders-shipping`, **HEAD `d712c58`**. **Not pushed:** origin = `a61eb43`, with **22 local commits** (the 16 of 2026-11-09 + `8fa72ad`, `e34cbab`, `a7d7fc1`, `893f669`, `a206489`, `d712c58`; list in handover §3). `git status --short` = **43** (unchanged: 36 unrelated + 3 handover docs + 4 accessories-warranty files); nothing staged.
- **Hosting:** **PROD runs `d712c58`** (`index-BF-3Bly0.js`, `index-B-gvVaUT.css`, `AdminApp-9-mP_bsk.js`; byte-identical on both PROD hosts). **DEV unchanged at `1231ea1`** — all later commits went to PROD only (Owner-approved; DEV skipped).
- **Migrations:** **PROD 68**, last `202611090001` (Home Gadgets subcategories, PROD only); **DEV 67**, last `202611060001`.

**CLOSED and PROD LIVE (2026-11-09/10; handover §5H):**
- **Home Gadgets 10 subcategories** (`8fa72ad` + migration `202611090001`): subcategory table + `products.subcategory_id`, catalog filter, Admin dropdown + bulk page `/admin/subcategory-upload`, storefront menu / drawer / filter chips; Watches/Bands stay excluded; Drafts never shown.
- **Piyave 178/178 subcategory assignments — done and verified by the Owner (OWNER-REPORTED)** via the Admin bulk page. **14 need an Owner decision:** GD040, GD045, GD065, GD076, GD079, GD081, GD092, GD104, GD121, GD152, GD168, GD181, GD195, GD200.
- **Home Gadgets mega menu final design** (`e34cbab`): Mobile Accessories layout, 4 columns, links weight 400 `#808080`, orange hover.
- **Add to Cart / Buy it Now on product cards, all categories** (`a7d7fc1`): hover on desktop, always visible on touch / mobile; single variant → existing cart / checkout; multi-variant → PDP ("Choose options"), no auto-selection; out of stock → disabled.
- **Sale badges + broken-image fix** (`893f669`) and **PDP compare-at alignment** (`a206489`: crossed-out original price beside the selling price, Save %).
- **Flash Sale & Deals checkbox** (`d712c58`): the existing Admin "Flash Sale" checkbox (`products.is_flash_sale`) is now "Flash Sale & Deals". ON → product in `/collections/deals`, Sale badge, homepage Flash Sale eligible; OFF → none of these. Badge shows "Sale · X%" only with a valid single discount level, otherwise "Sale". Compare-at price stays independent (crossed-out price + Save % whenever valid). No migration.
- **PROD now (read-only 2026-11-10):** 0 products ticked, 0 compare-at prices → Deals, badges and homepage Flash Sale are empty until the Owner configures them.

**Checkpoint of 2026-11-09 (historical):**
- **Git:** branch `feature/checkout-orders-shipping`, **HEAD `4549626`**. **Not pushed:** origin = `a61eb43`, with **16 local commits** (`f8b19e1` … `4549626`, list in handover §3). `git status --short` = **43** (the same 36 unrelated + 3 handover docs + 4 accessories-warranty files, incl. the uncommitted migration file `202611060001`); nothing staged.
- **Hosting:** **PROD runs `4549626`** (`index-eKDdU3Sb.js`, byte-identical on both PROD hosts). **DEV runs `1231ea1`** (`index-BCfx3AbY.js`); `c38d02a`, `5a7155f`, `c9eda3a`, `9e381a2` and `4549626` went to PROD only (Owner-approved).
- **Migrations:** DEV 67 / PROD 67, last `202611060001`; no migration since 2026-11-06.
- **PROD catalog:** 375 products, 339 published, 1,648 media, 0 orders.

**Piyave Home Gadgets — publishing CLOSED (2026-11-08/09):**
- **Done:** 192 imported (GD032–GD223, `gadgets`, Owner Bulk Import); **190 published**; **1,269 images** (Owner, Bulk Image Upload by SKU). Read-only: every published one has exactly 1 primary.
- **Draft:** **GD115** (watermarked images only) and **GD152** (overlay image only) — no usable primary.
- **Pending:** **product descriptions** (0 of 192).
- **Files:** `E:\iSolutions-Piyave-Gadgets\`.

**Home Gadgets 10 subcategories — plan for review, HOLD (2026-11-09 morning, historical — implemented and CLOSED 2026-11-09/10, see above):**
- **Subcategories:** Kitchen & Dining, Storage & Organizers, Home & Living, Bathroom Essentials, Health & Beauty, Gadgets & Accessories, Bags & Travel, Laundry & Cleaning, Sports & Outdoors, Kids & Toys.
- **Plan:** `product_subcategories` table + nullable `products.subcategory_id` (category stays `gadgets`), catalog RPC filter, Admin dropdown + bulk SKU assignment, storefront menu/drawer + filter chips. Existing six types and the Watches/Bands exclusion are kept, and the Piyave mapping is reused. The Owner rejected the specifications-row workaround.
- **Status:** migration + implementation need separate Owner approval; nothing applied.

**New tools (2026-11-08/09):**
- **DEV + PROD:** Accessories PDP V3 (`1f73d0a`); Save description (`2094d27`); Descriptions Bulk Upload (`1231ea1`).
- **PROD only:**
  - **Manual Add / Edit Product, all categories** (`c38d02a`, `5a7155f`, `c9eda3a`; `/admin/products/add`). Live phones/tablets/MacBooks: server-safe columns only.
  - **Bulk Image Upload by SKU** (`9e381a2` + range-box fix `4549626`; `/admin/media`). Range required on PROD; never deletes, replaces or publishes; retry checked against the database.
- **Known limitation:** live Gadget/Accessory variant edits are not one atomic server check.

**Checkpoint of 2026-11-08 (historical):** branch `feature/checkout-orders-shipping`, **HEAD `6bf7aee`** ("feat: multiple image upload in Admin Media", on `2ca289f`). **Not pushed** (origin = `a61eb43`; **7 local commits**). `git status --short` = **43** (unchanged: 36 unrelated entries + 3 handover docs + 4 accessories-warranty files); nothing staged. **DEV and PROD both run `6bf7aee`** — DEV `index-QnkDVw3c.js` / `AdminApp-BZhcBUAD.js`, PROD `index-A9JzGUpX.js` / `AdminApp-yYCVLo4b.js` (same on `isolutionspakistan.com`), from clean `git archive` exports, guards OK, live files byte-identical. **Migrations:** no migration since 2026-11-06 — last verified DEV 67 / PROD 67, last `202611060001`.

**Admin Media Multiple Image Upload (`6bf7aee`) — LIVE DEV + PROD:** multi-select upload with per-image progress/status, duplicate skip, add-only (never replaces), partial failure keeps successes, retry failed only; single upload, Replace, Delete, reorder, Make primary and colour association unchanged; no migration/Edge Function/permission change. Technical QA PASS (focused tests, typecheck, builds, mocked localhost harness, live bundle checks). **Authenticated Media UI not independently verified by Claude.**

**Accessories (2026-11-08):**
- **13 products / 41 images — CLOSED (OWNER-REPORTED):** Owner approved 41 images (incl. commercial usage, these 41 only), Claude prepared them in `_upload-ready-candidates\` (+ `upload-ready-manifest-remaining-13.csv`); the Owner uploaded and published them via PROD Admin. No Claude read-back. Products: AC017, AC024, AC025, AC029, AC032, AC034, AC035, AC036, AC038, AC039, AC046, AC047, AC048.
- **Total published: 30 (OWNER-REPORTED)** = 17 earlier (CLOSED; publishing evidenced only by the Owner's report + screenshot, no 17/17 verification) + 13 now.
- **Remaining 17 — HOLD:** 14 decisions (AC002–AC009, AC022, AC023, AC026, AC027, AC028, AC049) + 3 no suitable image (AC013, AC040, AC041). Review PDF: `Accessories-30-Remaining-Owner-Image-Review.pdf`.
- **Limitations (keep):** AC017 image is the black puck, not the box; AC029 dock = Xiaomi Watch Charging Dock M2249ACD1 from official research, not Owner stock data; AC048 Obsidian with default SuperKnit Obsidian band, Pakistan bundle contents unconfirmed. All-colour products have no colour variants (extra colours = gallery only).
- Preserve all files in `E:\iSolutions-Accessories-47-Images\` (both PDFs, CSVs, manifests, worklists, `_upload-ready-candidates\`).

**Previous checkpoint (2026-11-07, historical):** branch `feature/checkout-orders-shipping`, **HEAD `2ca289f`** (unchanged). **Not pushed** (origin = `a61eb43`; 6 local commits). `git status --short` = **43** = the 36 unrelated entries + the 3 edited handover docs + 4 accessories-warranty files (untracked migration `202611060001_publication_accessories_no_warranty.sql`, untracked `scripts/publicationAccessoriesWarranty.test.mjs`, modified `scripts/gadgetStockProductRpc.test.mjs` and `scripts/publicationUsedIphoneWarranty.test.mjs`); nothing staged or committed. **DEV and PROD still run `2ca289f`; no application deployment after it.** **Migrations DEV 67 / PROD 67**, last `202611060001` (validator md5 `e6af078e…`).

**47 Accessories (handover §5E):**
- **VERIFIED (Claude read-back after the Owner's import):** 47 Draft products in `mobile-accessories`, 49 variants AC001–AC049, PTA Not Applicable, Brand New, Nationwide, stock 10 each, prices/colours/warranties = Owner Excel, missing warranties NULL, no specs; PROD 183 products; other catalog and GD010–GD031 fingerprints unchanged. Multi-colour: JBL Tune 530BT (AC042 Black, AC043 Blue), JBL Tune 730BT (AC044 Blue, AC045 White).
- **Images (local, VERIFIED):** `E:\iSolutions-Accessories-47-Images\` — 61 official candidates, `accessories-47-image-manifest.csv`, `Accessories-47-Owner-Image-Review.pdf`, `Accessories-47-Review-Summary.csv`, `Accessories-47-Image-Disposition.csv` (per-SKU source of truth), `_upload-ready-candidates\` (24 images + manifest). Preserve all files.
- **OWNER-REPORTED:** 24 images uploaded to 17 products (AC001, AC010, AC011, AC012, AC014, AC015, AC016, AC018, AC019, AC020, AC021, AC030, AC031, AC033, AC037, JBL 530BT, JBL 730BT), 0 failed; 17 Ready to Publish; live `isolutionspakistan.com/collections/mobile-accessories` screenshot shows e.g. Redmi Watch 6 Lite Rs 18,900, Redmi Watch 6 Active Rs 14,000, Redmi Buds 8 Rs 12,500, Mi Band 10 Rs 15,000. Claude did not read back the media or publish state.
- **Usage rights:** Owner confirmed commercial permission for the 24 uploaded images only — not for the HOLD images.
- **HOLD (30):** colour/config (AC017, AC024, AC035–036, AC038–039, AC046–047, AC048); model/variant/quality (AC002–AC009, AC022–023, AC029, AC032, AC034, AC049); no suitable image (AC013, AC025–028, AC040–041).

**Previous checkpoint (2026-11-06, historical):** branch `feature/checkout-orders-shipping`, **HEAD `2ca289f`** (on top of `216e7dd` and `43101a6`). **Not pushed** (origin = `a61eb43`; 6 local commits; push deferred). `git status --short` = **39** (the same 36 unrelated entries + the 3 locally edited handover docs); no staged changes. **DEV and PROD both run `2ca289f`** (DEV `index-DM_Wn5QZ.js`, PROD `index-De93SuSn.js`, also on `isolutionspakistan.com`; clean exports, preview + predeploy guards OK, PASS). **No pending application deployment.** No migration (last `202610270001` on DEV and PROD, queried 2026-11-05). **PROD (read-only 2026-11-06): 136 products, 119 published, 0 orders.**

**16 Watches/Bands (handover §5D):** PROD SKUs GD010–GD031, all published, database category `gadgets`, stock 10, nationwide, PTA/condition unknown, compare-at NULL, "6 Month Warranty" only on the 4 Mi/Redmi Official products. Storefront: only in Mobile Accessories (16, label "Accessories"; homepage All / Samsung / Xiaomi tabs work), hidden from Home Gadgets (9 original gadgets). DEV has none of these products. The database category stays `gadgets` because a category move needs PTA/condition/warranty for `mobile-accessories`, an SKU-prefix decision (GD vs AC; SKUs are immutable) and a validating RPC — the Admin editor's Save always unpublishes. Files: Shopify export `C:\Users\User\Downloads\products_export_1 (3).zip`; import Excel, image reference and `approved-images\` (35 originals) in `scratch\accessories-16-import\`.

**Previous checkpoint (2026-11-05, historical):** branch `feature/checkout-orders-shipping`, **HEAD `43101a6`**. New commits since `a61eb43`: `f8b19e1` + `24de477` (Admin Media fixes), `2b64fa0` (S26 PDP/cart display), `43101a6` (Gadgets PDP WhatsApp overlap + Bundle Offers alignment). **Not pushed** (origin = `a61eb43`; push deferred). `git status --short` = **39** (the same 36 unrelated entries + the 3 locally edited handover docs). **DEV and PROD both run `43101a6`** (DEV `index-Bngx0MBl.js`, PROD `index-po3IQY1x.js`; clean exports, guard OK, PASS). **No pending application deployment.** No migration (history still 66/66).

**Earlier state (2026-11-02, historical):** **Git:** branch `feature/checkout-orders-shipping`, HEAD **`31f24ca`** (homepage performance test line-ending fix). Since the 2026-11-01 handover-docs commit `870be80`: `4a32f22` brand navigation, `ec00985` collection headers, `1c1819c` homepage performance, `31f24ca` test fix. Pushed — local and origin both `31f24ca`; no staged changes; not merged to `master` (verified 2026-11-02). **36 uncommitted entries** (deprecated official-source scraping, Realme C75x scaffolding, old `CLAUDE_HANDOFF.md`, deprecated `/admin/specs-images` notice in `AdminApp.tsx`, deprecated admin styles, two old test lines) — the same 36; preserve them. The 2026-11-02 handover doc edits are uncommitted until the Owner approves a commit.
**Supabase CLI:** linked to **PROD** (verified 2026-11-02). **Migration history:** **DEV 66 and PROD 66** (last `202610270001`, last queried 2026-10-30; 66 files in the repo). All work since 2026-10-26 was frontend only.
**Hosting (2026-11-02, historical):** **DEV and PROD both ran `31f24ca`** — DEV entry `index-D5pupWYm.js`, PROD entry `index-B0j9aueV.js`, same CSS `index-Bt18bEgZ.css` (re-checked live 2026-11-02). Clean `git archive` exports, environment guard PASS, DEV verified before PROD, each wired only to its own Supabase. **No pending application deployment.**
**Custom domain — root CONNECTED:** `isolutionspakistan.com` (GoDaddy DNS) → Firebase PROD `isolutions-pakistan-production`. **Claude-verified 2026-11-01:** root A `199.36.158.100`; HTTPS serves the PROD build; `www` CNAME → `shops.myshopify.com` (still Shopify); `portal` A `76.76.21.21`. **Owner-reported:** Firebase status Connected, SSL issued. **Intermittent DNS / NXDOMAIN stability issue — HOLD** (Owner reviews later). `www` migration = separate pending Owner decision; never change DNS without explicit approval.

**PROD Android catalog (Claude read-only, 2026-11-02):** **99 Android products = 82 published + 17 draft.** All 17 drafts have no primary image and no specifications; **0/17 Ready to Publish**. Exact draft titles: Infinix Note 60 · itel A100c SE · Motorola Edge 50 Ultra · Motorola Edge 70 · Motorola Razr 50 · Realme C75x · Realme Note 80 · Samsung S26 FE · Tecno Spark 40 Pro Plus · Tecno Spark 50 Pro · VgoTel New 16 Pro · VgoTel New 17 · VgoTel ONYX2 · Xiaomi Note 13 Pro · ZTE A35e · ZTE A36 · ZTE Focus Pro 5G.

**Published product image-quality audit (Claude read-only, 2026-11-02 — done, do not repeat; corrections CLOSED 2026-11-05):** 103 published products, 293 images. **22 Poor / Blurry + 67 Needs Improvement = 89 products** need image review/correction; 13 Poor primary images and 9 watermarked images. A product's grade is its weakest image — its primary image is not necessarily poor. Full numbered list: `PROJECT_HANDOVER.md` §7A. Owner-facing working list (exact PROD names, no SKUs, Poor and Needs Improvement not separated):
- **Mobile Phones (82):** Apple iPhone 13 (Used), Apple iPhone 13 Pro (Used), Apple iPhone 13 Pro Max (Used), Apple iPhone 14 (Used), Apple iPhone 14 Pro (Used), Apple iPhone 14 Pro Max (Used), Apple iPhone 15 Pro (Used), Apple iPhone 15 Pro Max (Used), Honor T10, Honor X5c, Honor X5c+, Honor X6c, Honor X8D, Honor X9D, Infinix GT 50 Pro, Infinix Hot 70, Infinix Hot 70 Pro, Infinix Note 60 Pro, Infinix Note Edge, Infinix Smart 20, itel A100c, itel A200+, itel A50c, itel City 200, Motorola Edge 70 Fusion, Motorola G77, Nothing Phone 1, Nothing Phone 2 Pro, Nothing Phone 3A Lite, Nothing Phone 3A Pro, Nothing Phone 4A, Nothing Phone 4A Pro, Oppo A6, Oppo A6c, Oppo A6k, Oppo A6s, Oppo A6s Pro, Oppo Reno 15 5G, Oppo Reno 15 Pro 5G, Oppo Reno 16 5G, Oppo Reno 16f 5G, Realme 15 Pro 5G, Realme 16 5G, Realme C100, Realme C100i, Realme C100x, Realme Note 60x, Samsung A07, Samsung A17, Samsung A27, Samsung A37, Samsung A56, Samsung A57, Samsung Flip 5, Samsung Flip 6, Samsung Fold 5, Samsung Fold 6, Samsung Fold 8 Ultra, Samsung S23 Ultra, Samsung S24 Ultra, Samsung S26, Samsung S26 Plus, Samsung S26 Ultra, Tecno Camon 50, Tecno Camon 50 Pro, Tecno Camon 50 Ultra, Tecno Go 3, Tecno Spark 50, Vivo V70 FE, Vivo X300 FE, Vivo Y05, Vivo Y05e, Vivo Y11d, Vivo Y500, Xiaomi A5, Xiaomi A7 Pro, Xiaomi Note 14 Pro, Xiaomi Note 15, Xiaomi Note 15 Pro, Xiaomi Note 15 Pro+, Xiaomi Poco C85, Xiaomi Redmi 15.
- **Tablets (2):** Samsung A11, Samsung Tab S10 Lite.
- **MacBooks (1):** Apple MacBook Air M5.
- **Gadgets (4):** Baby water play mat, Hair straightener, Mini Fan Y05, USB Dynamic Water Pattern Lamp 16 Colours with Remote.
**Known baseline test failures (outside scope, don't re-investigate):** in a clean export exactly 3 fail, identical before and after `704dc83` — the stale `securityRls.test.mjs` authenticated RPC list (lacks gadget + tablet RPCs; not a security regression) and two CRLF-only failures (`androidStockPhoneRpc.test.mjs`, `homepage_featured_products` in `phase4.test.mjs`).

**PROD catalog (Claude read-only, 2026-10-30):** 120 products = 98 published + 22 draft (17 Android + 5 gadgets); 0 orders. **Since then:** GD005–GD009 published (Owner-reported 2026-10-31) → **103 published products, confirmed read-only 2026-11-02.**
- **Apple MacBook Air M5** — published; MC001 Skyblue Rs 397,000 · MC002 Silver Rs 402,000 · MC003 Midnight Rs 397,000; all **16 GB / 512 GB** (Owner correction confirmed); stock 20 each; **8 specs**.
- **Samsung A11** (exact PROD title) — published; IP001 8 GB / 128 GB Rs 59,000; stock 20; **7 specs**.
- **Samsung Tab S10 Lite** (exact PROD title) — published; **IP002 6 GB / 128 GB** Rs 98,500 · **IP003 8 GB / 256 GB** Rs 115,000; stock 20 each; **10 specs**.
- Compared with a read-only snapshot taken before the Owner's changes: prices, stock, media, SKUs and status unchanged; only the S10 Lite RAM values and the 25 specs changed. **Owner-reported:** Admin read-back and screenshots of the PROD variants and customer-facing spec sections checked. **Specifications task CLOSED.**
- **5 gadgets** (Owner-added 2026-10-29 via Gadgets Stock Update): GD005 PU Leather Passport Holder Rs 400 · GD006 Baby water play mat Rs 350 · GD007 Hair straightener Rs 900 · GD008 USB Dynamic Water Pattern Lamp 16 Colours with Remote Rs 950 · GD009 Kitchen Oil filter Pot 1.4 liter Rs 800 — each 1 variant, stock 20, nationwide. Drafts with 0 images on 2026-10-30 (Claude-verified); **images uploaded and 5/5 published on 2026-10-31 (Owner-reported) — CLOSED.**

**Bulk Publish QA (Owner-reported):** DEV — 136 Drafts selected → 55 Ready, 81 Needs Review; separate 3-product check → all 3 blocked (missing Primary Image). PROD — 3 new gadgets → 0 Ready, 3 Needs Review (missing Primary Image); Publish Selected (0) correctly disabled. No product published during QA.
**DEV:** 4 published gadgets; 4 old tablet drafts with condition `unknown` (held, untouched); Owner QA MacBook Air M5 draft (MC001, Owner-reported).

**Verification limits (be accurate):**
- Claude's built-in browser pane worked on the live `web.app` hosts on 2026-11-04/05 (earlier it was blocked); if blocked again Claude does not bypass it and uses bundle comparisons, public RPC/HTTP checks and local previews. Admin actions there use the Owner's own sign-in; Claude never enters passwords.
- Owner visual checks still useful on PROD with real data (optional): Tablets & MacBooks page/collection, iPhone Product Information block, colour-image alignment. Premium Mobile PDP: real PROD Android mobile PDP checked OK by the Owner (Owner-reported).

---

## 6A. Bulk Product Image Upload — Phase A (Claude read-only, 2026-11-04) — historical record; image corrections CLOSED 2026-11-05

**2026-11-05:** the one-time Product Image Corrections are **CLOSED** — 7 confirmed defects + 12 pending cases from the focused 40-product review were resolved (Owner-confirmed; handover §7C). The pending decisions listed below are superseded. The folder now lives at **`E:\product-images-bulk`** (outside the repo), so the blocking risk below no longer applies. Keep this section as the record — do not repeat it.

Full product → colour → file table, file inventory and reasons: **`PROJECT_HANDOVER.md` §7B** (authoritative). Summary with complete lists (as written 2026-11-04):
- **Folder:** originally `public/assets/product-images-bulk` (now `E:\product-images-bulk`) — 122 files, ~186 MB, no subfolders, all open correctly. **121 are AI-generated** (signed C2PA: ChatGPT / gpt-image, `trainedAlgorithmicMedia`, created 2026-11-02). `Samsung S23 ultra (Cream).png` is a 559×512 JPEG named .png (source unknown). Exact duplicate: `Tecno Camon 50 (Black).png` = `TECNO Camon 50 pro (Black).png`. Upload transformation `fl_force_strip` removes the C2PA data.
- **Environments (read-only 2026-11-04):** PROD `nlxfwppywxumymbjkvwt` 0 orders / 103 published / 293 images (only 1 published product has colour-linked images); DEV `acwatgxkcyrdxpcljxjb` 8 orders / 7 published / 220 images.
- **Owner decisions (2026-11-04):** AI-generated images allowed in principle; only verified model + colour uploaded; wrong images excluded; uncertain = Needs Review; AI disclosure required (method undecided); existing products only; no duplicates, silent replacements or auto-publishing. **Upload ON HOLD.**
- **Uploadable candidates — 73 files, 40 products:** Honor X6c Black, Cyan · Honor X8D Black · Infinix Hot 70 Orange · Hot 70 Pro Blue, Orange · Note Edge Titanium · Smart 20 Blue, Orange · itel A100c Black · itel A50c Black · itel City 200 Purple · Oppo A6c Brown, White · Oppo A6s Pro Forest · Realme C100x Blue, Gold · Realme Note 60x Green · Samsung A07 Green · A17 Black · A27 Black, Blue · A37 Charcoal, Lavender · A57 Grey, Lilac, Navy · Flip 5 Graphite, Mint · Fold 5 Black, Cream · Fold 6 Navy, Silver · Fold 8 Ultra Green · S23 Ultra Black, Green, Lavender · S24 Ultra Purple, Yellow · S26 Volt, White · S26 Plus Volt, White · S26 Ultra Black, Blue, Volt, White · Tecno Go 3 Black, Grey, Purple · Tecno Spark 50 Blue, Grey, Purple · Vivo V70 FE Blue · X300 FE Green · Y05 Black, Blue · Y05e Black · Y11d Black · Y500 Blue, White · Xiaomi A7 Pro Black, Blue, Green, Orange · Note 14 Pro Blue, Purple · Poco C85 Black, Green, Purple · Redmi 15 Purple · Apple MacBook Air M5 Midnight, Skyblue.
- **Rejected — 7 (never upload):** Realme C100 Purple (Redmi branding) · Xiaomi Redmi 15 (Grey) (2) (a blue TECNO phone) · Oppo Reno 16 5G Volt (purple Reno16 F) · Nothing Phone 1 Green (CMF by Nothing) · Nothing Phone 3A Blue (product outside the 89 scope) · Honor T10 Blue (no Blue colour in PROD) · Realme C100 Grey (no Grey colour in PROD).
- **Needs Review — 42 (hold):** Honor X9D Brown, Samsung A07 Volt, Vivo V70 FE Silver, Vivo X300 FE Black, Vivo Y05e Blue, Vivo Y11d Gold, Xiaomi Redmi 15 (Grey) (1) (colour looks different) · Samsung A37 Green (PROD "Grey Green") · Fold 8 Ultra Violit + violet (PROD Purple; two shades), Black (PROD Graphite), cream (black background) · Tecno Camon 50 ×3 and Camon 50 Pro ×3 (models indistinguishable; Black files identical) · Xiaomi Note 15 ×3, Note 15 Pro ×2, Note 15 Pro+ ×1 (models indistinguishable) · S23 Ultra Cream (low-res JPEG), S26 Black (AT&T on screen), S26 Plus Black and Vivo Y05 Platinum (checkerboard background), Oppo A6 Blue and Realme 16 5G White (spec text on image) · Honor T10 Black, Honor X5c+ Black and Cyan, Tecno Spark 50 Black, MacBook Air M5 Silver (model/design doubt) · Motorola Edge 70 Fusion (variant has no colour) · Nothing Phone 4 A (no colour in name) · Samsung Tab A11 Grey/White and Tab S10 Lite black/Red/white (products have no colour stored).
- **No local file at all — 32 products:** 8 Used iPhones (13, 13 Pro, 13 Pro Max, 14, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max), Honor X5c, Infinix GT 50 Pro, Infinix Note 60 Pro, itel A200+, Motorola G77, Nothing Phone 2 Pro, 3A Lite, 3A Pro, 4A Pro, Oppo A6k, A6s, Reno 15 5G, Reno 15 Pro 5G, Reno 16f 5G, Realme 15 Pro 5G, Realme C100i, Samsung A56, Samsung Flip 6, Tecno Camon 50 Ultra, Xiaomi A5, and the 4 gadgets (Baby water play mat, Hair straightener, Mini Fan Y05, USB Dynamic Water Pattern Lamp 16 Colours with Remote).
- **Colours with no file:** Honor T10 Silver · Honor X6c White · Honor X8D Grey · Infinix Hot 70 Black · Hot 70 Pro Black, Green, Purple · Note Edge Black · Smart 20 Titanium · itel A100c Blue, Gold · itel A50c Grey · itel City 200 Black, Silver · Nothing Phone 1 Black · Nothing Phone 4A White · Oppo A6 Gold · Oppo A6s Pro Blue · Realme C100 Brown, White · Samsung A07 Black · A17 Blue, Grey · A57 Light Blue · Flip 5 Cream, Lavender · Tecno Go 3 Blue · Xiaomi Note 15 Pro Titanium. Only a rejected file exists: Nothing Phone 1 Green, Oppo Reno 16 Volt, Realme C100 Purple.
- **Workflow limits:** the per-product **Media tab** works as-is (one file at a time, added as a gallery image, colour dropdown, Make Primary keeps the old primary; **Replace/Delete are destructive — never use**; no duplicate check or batch read-back). The **Bulk Product Images** page has strong safeguards but can only target products **without** a primary (all 89 have one) and has no colour linking. No AI / image-type field or visible label exists; only the editable alt text (not visible to customers).
- **Blocking risk:** the folder is not ignored by Git and Vite copies `public/` into `dist/` — a working-tree build + Firebase deploy would publish it; safe today only via clean `git archive` deploys and temporary-index commits.
- **Pending Owner decisions (none approved):** (1) move the folder outside the repo; (2) gallery-only vs making selected images Primary; (3) visible AI disclosure (development) vs alt-text only; (4) final upload method / any development; (5) DEV rehearsal and PROD batch approvals. Proposed (not approved): folder move → DEV rehearsal on 1 product via Media tab → PROD batches of ~10 with Claude read-only read-back after each.

---

## 7. Pending work

**FINAL pending (2026-11-24 — authoritative; replaces every pending list below):** (1) **Typed confirmation UX** — `UPDATE N CHANGES` (Android Stock Update), `SAVE N CHANGES` (Variant Editor) and `APPLY N SPECS` (Single Product Spec Upload) — OPEN, waiting for the Owner's instruction; keep validation and permissions. (2) Owner PROD visual QA of the PDP product canvas (Worker `8a7c9159`). (3) Focused commit(s) so Git matches PROD Worker `8a7c9159` + push — separate Owner approval (exclude HOLD Banner Editor / colour aliases). (4) Optional: better Pistachio source image (330×330). **HOLD:** Banner Editor, colour aliases, Gmail QA. **KNOWN / no development:** Pistachio colour thumbnail (data association; Owner declined an Admin warning). **CLOSED:** S26 FE stock-update issue.

**Previous pending (2026-11-23 — historical; item 1 CLOSED 2026-11-24, item 2 merged into the typed-confirmation item):** (1) **S26 FE browser-vs-deployed-code discrepancy** (priority, above). (2) **Simplify Single Product Spec Upload's `APPLY N SPECS` typed confirmation** — not yet implemented. (3) Focused commit(s) so Git matches PROD Worker `6d4dbecc` + push — Owner approval (exclude HOLD colour-alias / Banner Editor changes). (4) Gmail QA — SKIPPED/HOLD; (5) Homepage Banner Editor — HOLD; (6) colour aliases (Pistachio → Green, Blueberry → Blue, etc.) — HOLD; (7) optional DEV parity. Banner Editor + colour aliases HOLD. CLOSED features below stay CLOSED.

**Previous pending (2026-11-22):** (1) focused commit(s) so Git matches PROD Worker `bdfbd8a1` + push of the 25 unpushed commits — Owner approval; (2) Gmail QA (Admin Gmail inbox + first real retry) — SKIPPED/HOLD until the Owner resumes it; (3) Homepage Banner Editor — HOLD until released; (4) optional DEV parity (`#DCEAF9` publish + approved specs on DEV). CLOSED / PASS: Global PDP Background `#DCEAF9`, Same Model Specs, Category Search, PDP Auto-Fit/Zoom, iPhone Warranty, Smart Parser. Removed by Owner: Mobile Menu, `HK Approved`, PTA localhost issue.

**Historical pending (2026-11-21 End-of-Day; each step needs separate Owner approval):** (1) Global PDP Background — Owner selected Solid Colour `#DCEAF9` (OWNER-REPORTED); Admin simplified to Solid Colour only (localhost); Owner final QA + DEV/PROD rollout pending; (2) Same Model Specifications — final approval = ChatGPT-verified final sheet uploaded by the Owner, one Apply click (localhost); Owner QA pending; the 29 iPhone 18 Pro Max specs go through ChatGPT verification as a final sheet; (3) DEV rollout of `202611200001` + `202611200002` + Edge Function `cloudinary-upload-signature` + DEV frontend (explicit DEV ref) -> DEV QA -> PROD; (4) Banner Editor HOLD; (5) Mobile Menu PENDING; (6) older open items below; (7) push only on Owner instruction.

**Previous pending (2026-11-20 End-of-Session):** (1) **Banner Editor (HOLD):** Owner final localhost QA -> DEV apply `202611200001` (explicit DEV ref; CLI is linked to PROD) + deploy Edge Function `cloudinary-upload-signature` to DEV + DEV frontend (`build:dev` + guard) -> DEV QA -> PROD; (2) **iPhone Model Specs:** verify the 29 existing iPhone 18 Pro Max specs; decide future automatic sharing; DEV apply `202611200002` -> DEV QA -> PROD; (3) **Mobile Menu improvement** — pending, scope from the Owner; (4) still open from 2026-11-19: PROD visual QA (PDP warranty row + signed-in Add Product); focused Git commit so Git matches PROD Worker `584d37bb`; DEV frontend redeploy; Smart Parser PROD Check Changes QA; `HK Approved` preservation; Admin Gmail inbox check + first real retry; (5) Git push of 25 local commits — Owner instruction only. The mandatory DEV step stays in force. CLOSED modules stay CLOSED.

**Previous pending (2026-11-19 Final Checkpoint):** (1) PROD visual QA — PDP warranty row + signed-in Add Product; (2) focused Git commit so Git matches PROD Worker `584d37bb` (warranty files + `src/lib/iphoneStockUpdate.ts` + tests + migrations `202611060001` / `202611190001`); (3) DEV frontend redeploy; (4) Smart Parser PROD Check Changes QA; (5) optional supplier-warranty wording parsing; (6) `HK Approved` preservation; (7) Admin Gmail inbox check + first retry; (8) Website Editor HOLD; (9) push — Owner instruction only.

**Previous pending (2026-11-18 End-of-Day; iPhone Warranty DEV/PROD steps DONE 2026-11-19):** (1) iPhone Warranty fix: DEV dry-run + apply `202611190001` → DEV QA → focused commit → PROD; (2) Smart Parser: PROD Check Changes QA, commit, DEV deploy; `HK Approved` wording preservation; (3) Website Editor Phase 1 — HOLD until approved; decisions: Bundle Offers, external links, announcement pause; (4) Admin Gmail inbox + first real retry verification; (5) Git push — Owner instruction only.

**Current pending (2026-11-15 — after the PROD Gmail rollout; NOT authorized):** (1) first real PROD email verification (outbox row, Admin status, both inboxes — no test orders/manual sends without approval); (2) focused Git commit of the email-notification files; then unchanged: Git push (23 commits), keep PROD test orders `ISP-ORD-000002/3/4`. The provider analysis, transport and DEV rollout items of the End-of-Day list are **DONE**.

**Pending (2026-11-15 — End-of-Day Handover, historical where it differs; supersedes the 2026-11-14 list below), each only on Owner instruction and approval; the list order is NOT an authorization:**
1. **Next session:** Gmail-based email sending approach — analysis only (Gmail API vs Gmail SMTP vs Titan `support@isolutionspakistan.com`; security, Edge Function compatibility, free-tier limits).
2. Email transport implementation (localhost) after provider approval → DEV migration `202611160001` + Edge Function + secrets (Owner) + DEV test → commit → PROD (handover §4O.7).
3. DEV catch-up of `202611150001/2/3`.
4. Git push (23 local commits).
5. PROD test orders `ISP-ORD-000002/3/4`: keep; cancel/cleanup only on separate approval.
6. Web Push — HOLD. WhatsApp Notifications — removed from plan.
7. Earlier items unchanged (O1 new-order alerts, O3 invoice, GTM/GA4, Cookie Consent, HOLD items) — see the lists below.
- **Done:** Order Management PROD rollout + 3 test orders (VERIFIED), Staff accounts + mixed release QA (OWNER-REPORTED), Order Management QA CLOSED, Email Notifications localhost implementation.

**Pending (2026-11-14 — Session Handover, historical):**
1. **Next session:** DEV Staff Test Account creation — Owner approval pending (Owner creates the auth user in the DEV dashboard and sets `profiles.role = 'staff'`; handover §4M.9).
2. DEV test orders + real Staff / Admin QA (separate browser/phone for staff).
3. `securityRls.test.mjs` RPC allowlist update.
4. Commit (temporary Git index; only the 12 Order Management entries + docs) → push.
5. DEV deploy → PROD migrations `202611140001` + `202611140002` (read-only preflight first) → PROD deploy → PROD Staff account. Phase 1 ships to PROD with this step.
6. Cancelled-order restore — HOLD. O1 new-order alerts / O2 emails / O3 invoice and everything in the 2026-11-13 list below — unchanged (DEV catch-up: migration done, hosting redeploy pending).

**Pending (2026-11-13 — Session Handover, historical — item 1 done and O4 superseded on 2026-11-14):**
1. **Next session:** Owner discussion on staff roles, status-update permissions and the combined **Order Management Enhancement** (handover §4L).
2. **O1** Admin new-order notifications — planning complete, implementation pending (read/acknowledgement model to decide).
3. **O2** Automatic order emails — feasibility reviewed, provider decision pending (needs migration + Edge Function when approved).
4. **O3** Professional invoice / PDF / Print — planning complete, implementation pending (wording + business address = Owner decisions).
5. **O4** Manual staff assignment and processing workflow — Option A recorded; further discussion pending.
6. **GTM + GA4 integration** (T1 page views first) — PENDING.
7. **Cookie Consent Banner + Privacy Policy update** — PENDING (planning approved, implementation not approved).
8. **Meta Pixel + Microsoft Clarity** — PENDING.
9. **Supabase Usage Monitor** — HOLD.
10. **DEV catch-up** — PENDING.
11. **Git push** (22 commits) + docs / accessories-warranty-file commits — PENDING.
12. Owner-managed Flash Sale & Deals product selections — PENDING.
13. Remaining 17 Accessories — HOLD.
14. Watches/Bands descriptions and navigation — PENDING.
15. Admin Catalog enhancements — PENDING.
16. Product Image Optimization Phase 2 — PENDING.
17. Security headers and all other previously documented maintenance items — preserved.
- **CLOSED 2026-11-13:** GoDaddy Professional Email. All earlier CLOSED modules stay CLOSED.

**Pending (2026-11-12, historical — item 1 CLOSED and item 2 progressed on 2026-11-13):**
1. **GoDaddy Professional Email verification** — Owner runs **Check My Settings**; if it fails, read-only DNS verification first; no automatic DNS change (handover §4J).
2. **Marketing Integrations** (planning only; free tools: GTM, GA4, Meta Pixel, Microsoft Clarity) — first step: check the existing GTM account (handover §4K).
3. **Supabase Usage Monitor — HOLD** (separate private dashboard; deferred).
4. Security headers (`public\_headers`, committed code change) — separate approval.
5. DEV catch-up: apply migration `202611090001` on DEV, then deploy the current HEAD (DEV `1231ea1`).
6. Git: push of 22 local commits + commit of the 3 handover docs and the 4 accessories-warranty files.
7. The remaining items of the 2026-11-11 list below (from item 7 onward) are unchanged.
- **CLOSED 2026-11-12:** Cloudflare migration (items 1–2 of the 2026-11-11 list below) — do not reopen.

**Pending of 2026-11-11 (historical; items 1–3 superseded on 2026-11-12):**
1. **Cloudflare nameserver cutover** (now Afternic parking → the zone's Cloudflare nameservers; GoDaddy lock may need Owner verification) — highest priority, because root, `www`, `portal` and `iphone18` all resolve to parking.
2. After the zone is Active: attach root + `www` to Worker `isolutions-pakistan-test` (delete the Firebase A + Shopify CNAME at that step), `www` → root 301, Always Use HTTPS, live checks.
3. Supabase Usage Monitor after the migration (Supabase Free egress + Cloudinary credits).
4. Security headers (`public\_headers`, committed code change) — after go-live, separate approval.
5. DEV catch-up: apply migration `202611090001` on DEV, then deploy the current HEAD (DEV `1231ea1`).
6. Git: push of 22 local commits + commit of the 3 handover docs and the 4 accessories-warranty files.
7. Items 6–8 of the 2026-11-10 list below remain open.

**CLOSED by the Owner 2026-11-11 — don't reopen:** Piyave tasks 1–3 (descriptions, 14 subcategory decisions, GD115/GD152 images).

**Pending of 2026-11-10 (historical; superseded by the 2026-11-11 list; items 1–3 CLOSED by the Owner):**
1. Piyave product descriptions (190 published; none yet).
2. 14 Piyave subcategory decisions (GD040, GD045, GD065, GD076, GD079, GD081, GD092, GD104, GD121, GD152, GD168, GD181, GD195, GD200).
3. GD115 / GD152 suitable images (stay Draft).
4. DEV catch-up: apply migration `202611090001` on DEV, then deploy the current HEAD (DEV `1231ea1`, PROD `d712c58`).
5. Git: push of 22 local commits + commit of the 3 handover docs and the 4 accessories-warranty files (migration `202611060001` applied but uncommitted).
6. Flash Sale & Deals / compare-at prices — Owner configures them in Admin (not development).
7. Remaining 17 Accessories — HOLD; 5 remaining accessories descriptions prepared, Owner upload not reported; GD060 design confirmation.
8. Earlier open items: Watches/Bands PDP descriptions; Smart Watches & Bands navigation + homepage card link; Admin Catalog bulk tools (plan only); `www` Shopify → Firebase; DNS / NXDOMAIN (HOLD); Image Optimization Phase 2; large homepage PNGs; stale `securityRls` RPC list (now also lacks `admin_assign_product_subcategories`); clean export folder cleanup — only on instruction.

**CLOSED 2026-11-09/10 — don't reopen:** Home Gadgets 10 subcategories (`202611090001` + `8fa72ad`); Piyave 178/178 assignments (Owner); mega menu final design (`e34cbab`); card Add to Cart / Buy it Now (`a7d7fc1`); Sale badges + broken-image fix (`893f669`); PDP compare-at alignment (`a206489`); Flash Sale & Deals checkbox (`d712c58`).

**Pending of 2026-11-09 (historical; superseded by the 2026-11-10 list):**
1. Home Gadgets 10 subcategories — **HOLD** (migration + implementation approval).
2. Piyave product descriptions (190 published).
3. GD115 / GD152 clean images (stay Draft).
4. DEV hosting catch-up (DEV `1231ea1`, PROD `4549626`).
5. Git: push of 16 local commits + commit of the 3 handover docs and the 4 accessories-warranty files (migration `202611060001` applied but uncommitted) — deferred.
6. Remaining 17 Accessories — HOLD; 5 remaining accessories descriptions prepared, Owner upload not reported.
7. Earlier open items: Watches/Bands PDP descriptions; Smart Watches & Bands navigation + homepage card link; Admin Catalog bulk tools (plan only); `www` Shopify → Firebase; DNS / NXDOMAIN (HOLD); Image Optimization Phase 2; large homepage PNGs.
8. Clean export folder cleanup — only on instruction.

**CLOSED 2026-11-08/09 — don't reopen:** Accessories PDP V3; Save description; Descriptions Bulk Upload; Manual Add / Edit Product; Bulk Image Upload by SKU + fix; Piyave import, image upload and publishing (190/192).

**Pending of 2026-11-08 (historical):**
1. **Remaining 17 Accessories — HOLD** (14 decisions + 3 no suitable image, §6). 2.–9. unchanged from the 2026-11-07 list below. 10. Commit/push deferred: 3 handover docs + 4 accessories-warranty files uncommitted; 7 local commits (incl. `6bf7aee`) not pushed. 11. Clean export cleanup: `E:\iso-export-216e7dd`, `-2ca289f`, `-6bf7aee`, `-6bf7aee-prod` (junction first). 12. Optional authenticated read-only Media check — only if the Owner asks.

**CLOSED 2026-11-08 — don't reopen:** Multiple Image Upload `6bf7aee` (DEV + PROD); 41-image preparation; 13 Accessories upload + publishing (Owner-reported).

**Pending of 2026-11-07 (historical):**
1. Remaining 30 Accessories — HOLD (superseded) (§6): image decisions per `Accessories-47-Image-Disposition.csv`; no automatic sourcing, upload or publishing.
2. PDP Product Description for the 16 Watches/Bands. 3. Smart Watches & Bands navigation section. 4. Homepage Smart Watches & Bands card link correction. 5. Admin Catalog bulk selection / collection change / delete — plan only. 6. `www` Shopify → Firebase migration — Owner decision pending. 7. DNS / NXDOMAIN — HOLD. 8. Image Optimization Phase 2. 9. Large homepage PNG assets. 10. Documentation + accessories-warranty files commit/push — deferred. 11. Clean export folder cleanup — pending.

**CLOSED 2026-11-06/07 — don't reopen:** accessories warranty optional (`202611060001`); 5 PROD brands; 47 Accessories import (no reimport); image collection; 24-image upload (no re-upload).

**Pending list of 2026-11-06 (historical; item 4 superseded by the 47 Accessories work):**
1. **PDP Product Description for the 16 Watches/Bands** — missing information is never guessed.
2. **Smart Watches & Bands section in Mobile Accessories navigation.**
3. **Homepage "Smart Watches & Bands" category card** — replace its old Home Gadgets link (`/collections/home-gadgets?type=smart-watches-bands`, now without watches) with the correct Accessories destination.
4. **Remaining selected accessories — future upload**, only after the `mobile-accessories` validation facts (PTA, condition, warranty) are resolved.
5. **Admin Catalog enhancements — plan only, not implemented:** Draft + Published bulk selection, Change Collection, Delete Selected (needs migrations; separate approval).

**Still pending from earlier:**
6. **`www.isolutionspakistan.com` Shopify → Firebase PROD migration** — DNS change only with explicit approval.
7. **DNS / NXDOMAIN stability issue — HOLD** (Owner reviews later).
8. **Product Image Optimization — Phase 2** (product-card / Cloudinary performance).
9. **Large homepage PNG assets** — separate future Owner decision.
10. **Documentation commit/push — deferred** (3 handover docs edited locally; 6 code commits since `a61eb43` not pushed).
11. **Two clean export folders** `E:\iso-export-216e7dd`, `E:\iso-export-2ca289f` stay on disk (deletion blocked by Claude's safety check); each has a `node_modules` junction — remove the junction first. No cleanup until the Owner says.

**CLOSED 2026-11-05/06 — don't reopen:** 16 Watches/Bands import + images + publishing; Accessories storefront inclusion (`216e7dd`); Home Gadgets exclusion (`2ca289f`).

**CLOSED 2026-11-04/05 — don't reopen:** Product Image Corrections (§6A); Admin Media fixes (`f8b19e1`, `24de477`); Samsung S26 display (`2b64fa0`) + colour data (Volt → Violet); Gadgets PDP mobile WhatsApp overlap and Homepage Bundle Offers alignment (`43101a6`). Don't ask for the image audit, Phase A analysis or 40-product review again.

6. Optional development (approval needed): fix the stale `securityRls.test.mjs` list; Smart Paste typo handling (e.g. `Gbb`); image type/rights/labels; A57 naming; Edge 50 Ultra colours; removal of unmounted legacy Bulk Import files and other deprecated code.

**Not development tasks (Owner decision 2026-10-31):** routine uploads, stock updates, specifications, images and publishing — the Owner does them in Admin Studio (e.g. 17 PROD Android drafts without images/specs, iPhone 13 pink image association, verified SIM / Battery Health, replacing low-resolution iPhone images, DEV tablet drafts with `unknown` condition). Don't list them as pending development work.

---

## 8. Risks to watch

- **2026-11-15:** reject any email plan that (a) puts provider credentials in frontend code, Git or the database; (b) sends from the release transaction or lets an email failure block Confirm & Release; (c) includes prices, customer phone/address or the other vendor's items in a vendor email; (d) creates a Gmail account, sets secrets, changes DNS or activates sending without Owner approval. Unverified: Gmail/Titan automated sending limits and whether Supabase Edge Functions can reach SMTP ports. DEV lacks `202611150001/2/3`. Email is at-least-once (a crash after provider acceptance can resend once). Delivery runs only when Admin Orders triggers it (no scheduled worker).
- **2026-11-14:** reject any plan that (a) gives staff a direct `orders` UPDATE policy or any Admin module access; (b) treats order status as the staff "unseen" state; (c) backfills `released_at` for historical orders without an Owner decision; (d) deploys the Order Management build to an environment without migrations `202611140001/2`; (e) runs a PROD migration without a read-only PROD preflight and explicit project ref; (f) uses the CLI `--yes` flag without the Owner's explicit approval for that exact operation; (g) creates a new table without `revoke all … from anon, authenticated` (DEV default ACL grants TRUNCATE); (h) implements Cancelled-order restore (HOLD).
- **2026-11-13:** reject any plan that (a) activates analytics before Cookie Consent / Privacy Policy safeguards; (b) fires `purchase` on the Place Order click or without dedup; (c) pushes customer name/phone/email/address/notes into `dataLayer`; (d) loads GTM on `/admin`; (e) treats `status = new` as a notification "unread" state; (f) prints Paid/Unpaid or tax on an invoice (no such stored facts); (g) assumes Titan automated SMTP works (NOT verified) or asks for the mailbox password; (h) lets email failure affect order creation; (i) starts O4 staff roles/RLS work before the Owner decides permissions; (j) runs any migration while the CLI is linked to PROD without naming and confirming the project ref.
- **2026-11-12:** Cloudflare migration CLOSED (Owner QA PASS) — reject any plan that reopens it. **Professional Email:** 4 records lack an explicit save confirmation — never treat them as verified; reject any automatic DNS change; watch for a duplicate root SPF TXT (two `v=spf1` records break SPF) and email CNAMEs accidentally Proxied. **Marketing:** reject paid tools/upgrades and any tag/code/deploy step without separate Owner approval; check the existing GTM account first. The Worker config in `E:\iso-export-d712c58-cf` now serves production — never clean it up silently.
- **Hosting migration (2026-11-11, historical):** Firebase PROD 509 is not a rollback target; nameservers are Afternic parking until the Owner-approved cutover; Worker Custom Domains need an Active zone; browsers cached Firebase HSTS (`includeSubDomains`), so certificates must be Active before announcing; never touch the 3 unrelated Cloudflare projects; reject any plan that adds a Worker script, paid feature or payment method.
- **Quota risk after the move:** Supabase Free (5 GB egress; the homepage loads the whole catalog per visit) and Cloudinary Free (25 credits) — Supabase Usage Monitor pending.
- **CLI linked to PROD** — every Claude instruction must name the expected project ref; DEV work uses `--project-ref acwatgxkcyrdxpcljxjb` without relinking.
- **Data guessing** is the biggest risk: reject any plan that infers specs, prices, PTA, SIM, warranty, battery, connectivity, colour associations or images.
- **Environment mix-up:** DEV and PROD SKUs differ; confirm the environment before any write.
- **Mixed uncommitted files:** commit only approved lines through a temporary index; `AdminApp.tsx` still holds an unrelated uncommitted `/admin/specs-images` hunk.
- **Bulk Import** can still create a non-Apple Laptop draft (it cannot be published).
- **Titles:** Stock Updates and Spec Upload match exact titles only (e.g. the PROD titles are "Samsung A11", "Samsung Tab S10 Lite", "Kitchen Oil filter Pot 1.4 liter" — exactly as stored).
- **Bulk Publish on DEV writes the real DEV database** (`npm run dev` and DEV hosting) — Validate Selected is always safe; Publish Selected only with Owner intent. A "Failed" result can also mean the write happened but the read-back failed — Validate again to see the true state.
- **Owner-reported vs verified:** keep the label on every result; the Owner's Bulk Publish QA counts and screenshots are Owner-reported.
- **Claude's safety check or browser policy may block actions** — stop and report, never bypass.
- **DNS:** the root domain is connected to Firebase; never suggest changing `www`, `portal` or any other record without an explicit Owner decision and approval.
- **Brand collections:** CLOSED with Option B (14 brands); don't reopen; don't assume brand mappings or stock.
- **Image work:** corrections are CLOSED; for any future image task a wrong colour/model association or an image without verified usage rights is the main risk; duplicate products must never be created; don't repeat the audit/analysis. Colour shown on the PDP comes only from the stored image ↔ variant link.
- **Bulk image source folder:** now at `E:\product-images-bulk`, outside the repo (resolved). Still forbid `git add -A`/`.` and working-tree deploys.
- **Scope creep on PDPs:** phone PDP styling is scoped to `pdp-page--phone`, gadget PDP mobile WhatsApp rules to `pdp-page--gadget`; other PDP changes need their own approval.
- **Claude's temp disk:** the C: drive filled up on 2026-11-04; Claude now keeps clean exports small (no `artifacts/`) and deletes them after deploy.
- **No Admin session = no catalog writes by Claude:** import, image upload and publishing need the Owner signed in to PROD Admin (RPCs check `is_catalog_admin()`, the Cloudinary signature function needs the user's token). Never accept a plan that uses privileged CLI SQL or Cloudinary secrets instead.
- **Watches/Bands placement is ID-based in the frontend** (§6): new watches would not appear in Accessories automatically; category moves need the facts + SKU decision first.
- **Accessories reporting:** 17-product publishing and the 24-image upload are Owner-reported; never present them as Claude-verified. Usage permission covers only those 24 images; JBL colour associations were not reported.
- **DEV behind PROD:** DEV lacks migration `202611090001` and every commit after `1231ea1`; a DEV catch-up must apply the migration before deploying.
- **Flash Sale & Deals share one flag:** every Deals product is also eligible for the homepage Flash Sale strip; a ticked product without a compare-at price shows "Sale" with no crossed-out price. Never accept a plan that creates discounts or ticks products automatically.
- **Remaining 30 Accessories:** reject any plan that guesses a colour, model generation, plug type, size or uses a doubtful/low-quality image; source websites that rate-limit or block (Amazfit 429, Cloudflare) must not be bypassed.

---

## 9. Standard workflow

1. Owner explains the need → GPT analyzes and asks one question at a time.
2. Owner approves → GPT writes a precise Claude prompt (only when asked).
3. Claude inspects read-only, builds on localhost, runs relevant checks, reports.
4. Owner shares Claude's report → GPT reviews (QA, gaps, risks).
5. Owner approves the named actions → DEV → verify → PROD → verify; commit/push/deploy only as approved.
