# iSolutions Pakistan — Project Handoff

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

**Purpose:** This file is the authoritative continuation reference for the next Claude Code / ChatGPT session on this project. Read this before touching any code.

**Last updated:** 2026-11-24 FINAL SESSION HANDOVER (pointer only: PROD Worker `8a7c9159`, rollback `caa43461`; DEV = PROD = 81 migrations; HEAD `2c9ea43`, 0 unpushed, 88 uncommitted; S26 FE combined-line parser fix LIVE + PROD QA PASS (Owner) — S26 FE issue CLOSED; PDP product canvas LIVE; Pistachio thumbnail KNOWN / no development; typed-confirmation UX OPEN; Banner Editor + colour aliases HOLD — see the top section and `PROJECT_HANDOVER.md` §0 top row + §4W). Previous: 2026-11-23 FINAL HANDOVER (pointer only: PROD Worker `6d4dbecc`; DEV = PROD = 81 migrations; HEAD `2c9ea43`, 0 unpushed, 82 uncommitted; Variant Editor, Single Product GPT upload, PDP Specs, GPT row limits, Discount % LIVE; S26 Ultra specs saved; S26 FE stock-update OPEN (priority tomorrow); `APPLY N SPECS` simplification pending; Banner Editor + colour aliases HOLD — see the top section and `PROJECT_HANDOVER.md` §0 top row). Previous: 2026-11-22 FINAL SESSION HANDOVER (pointer only: PROD Worker `bdfbd8a1`, DEV/PROD migrations 79, `#DCEAF9` published CLOSED, Same Model Specs / Category Search PASS, Auto-Fit APPROVED, Warranty + Smart Parser CLOSED, Banner Editor HOLD, Gmail QA SKIPPED/HOLD; git 73, HEAD `4a11c9f` — see the top section and `PROJECT_HANDOVER.md` §0 top row). Previous: 2026-11-21 DEV → PROD ROLLOUT (pointer only: approved scope LIVE on DEV + PROD, migrations DEV 79 / PROD 79, PROD Worker `57bf2522`, rollback `584d37bb`; Banner Editor HOLD not deployed; `#DCEAF9` not yet published; no commit — see the top section and `PROJECT_HANDOVER.md` §0, §4V). Previous: 2026-11-21 End-of-Day (pointer only: Same Model Specs iPhone + Android — final approval = ChatGPT-verified final sheet, one Apply click, no tick/typed phrase, Spec Upload tabs, PDP Auto-Fit + white-gap matching, Global PDP Background — Admin simplified to Solid Colour only, default `#DCEAF9` (Owner-selected), Owner final QA + DEV/PROD rollout pending, label removed; all localhost; git 71, HEAD `4a11c9f`; see the top section and `PROJECT_HANDOVER.md` §0, §4U). Previous: 2026-11-20 End-of-Session (pointer only: Banner Editor localhost complete, deployment HOLD; iPhone Model Shared Specs localhost complete, migration `202611200002` NOT applied — see the top section and `PROJECT_HANDOVER.md` §0, §4S, §4T) · 2026-11-19 Final Checkpoint (pointer only: iPhone Warranty Optional fix PROD LIVE, migrations 77/77, Worker `584d37bb` — see the top section and `PROJECT_HANDOVER.md` §0, §4R, §4R.1) · 2026-11-18 End-of-Day (pointer only: iPhone Warranty Optional fix LOCALHOST ONLY, migration `202611190001` NOT applied; Simple Website Editor planning completed — see the top section and `PROJECT_HANDOVER.md` §4R, §4S) · 2026-11-18 (pointer only: iPhone Stock Smart Parser fix PROD DEPLOYED, Worker `aaae9f19`, HEAD `4a11c9f` — see the top section and `PROJECT_HANDOVER.md` §4Q) · 2026-11-17 (pointer only: Admin New Order Gmail Alert PROD DEPLOYED, HEAD `4a11c9f` — see the top section and `PROJECT_HANDOVER.md`) · 2026-11-15 (pointer only: PROD Gmail Staff Email Notifications deployed — see the top section and `PROJECT_HANDOVER.md`) · 2026-10-16 later (live official-source Specs & Images workflow DEPRECATED; Specifications Bulk Upload BUILT locally, apply never run, uncommitted) · 2026-10-16 (Realme C75x Specs + Images reference implementation COMPLETE in DEV; reusable system NOT built) · 2026-10-15 (Android Stock Update complete + live at commit 69d8aaa; PROD run verified; Android Specifications & Images audit + proposed architecture, nothing built) · 2026-10-14 (Android Stock Update simplified: Android-only, hide/show planning, Update Website still DISABLED) · 2026-10-13 (Admin Stock List Update preview/plan tool BUILT, no write) · 2026-10-12 (safe PROD specification apply path BUILT, not executed) · 2026-10-11 (PROD bulk images COMPLETED 82/82, 267 images) · 2026-10-10 environment-aware uploader + PROD preflight IMPLEMENTED (no PROD write) · DEV bulk upload VERIFIED + PROD rollout plan (newest section first; older sections below are history — where they conflict with the top section, the top section wins)

---

## 2026-11-24 FINAL SESSION HANDOVER (newest pointer; authoritative) — wins over everything below

- **Git (VERIFIED read-only):** branch `feature/checkout-orders-shipping`, HEAD `2c9ea43`, **0 unpushed / 0 behind**, **88 uncommitted (25 M / 63 ??)**, nothing staged. **Migrations (VERIFIED, `npx supabase@3.0.0 migration list --remote=<ref>`):** local 81 = **DEV 81 = PROD 81**, 0 pending (latest `202611240001`). Supabase CLI still linked to PROD — always pass `--remote=<ref>`.
- **Deployments (VERIFIED):** **PROD Worker `8a7c9159-961e-4984-902c-898f336486c5`** (entry `index-BJh8N2pL.js`, Admin `AdminApp-BPy7v7yI.js`; source `E:\iso-export-pdp-canvas-1124-src`); **rollback `caa43461-b96a-4840-9423-ede6853e40b5`** (source `E:\iso-export-s26fe-combined-1123-src`) → then `6d4dbecc` (source `E:\iso-export-s26fe-final-1124-src`). **DEV** Firebase released 2026-11-24 00:50:48 (`index-Bl07qAi1.js` / `AdminApp-ChDnV_k8.js`, same source as PROD).
- **1. Android Stock Update — S26 FE: CLOSED.** Root cause: RAM/storage + comma-separated colours + price on ONE line under a model-only heading (`8/256 GB - Pistachio, Graphite, Blueberry - Rs 235,000`) was not supported by `expandSupplierBlocks`. Fix in `src/lib/supplierListBlocks.ts` (rewrites that line in place; anything unclear left as before). Tests PASS; Owner localhost QA PASS; DEV + PROD (Worker `caa43461`); **PROD browser QA PASS (OWNER-REPORTED)**. Owner updated the two Graphite prices and created **MB402–MB405** (OWNER-REPORTED; read-only public data matches: MB292/MB402/MB403 Rs 235,000, MB295/MB404/MB405 Rs 299,000, qty 30). Existing variants and stock history preserved (OWNER-REPORTED). Colour aliases stay HOLD. Do not repeat the parser investigation.
- **2. PDP product canvas: LIVE (DEV + PROD Worker `8a7c9159`).** Cloudinary conditional trim + transparent 4:5 canvas for product cut-outs (padded only when a margin was really trimmed); lifestyle photos unchanged; stable colour switching. Localhost desktop/mobile + category QA PASS (S26 FE, white JPG, transparent PNG, lifestyle, iPhone 13 Used). `#DCEAF9` and PDP design unchanged. **Owner PROD visual QA not yet reported.** Limitation: Pistachio source 330×330 (soft).
- **3. Pistachio colour thumbnail: KNOWN / NO DEVELOPMENT REQUESTED.** Root cause CONFIRMED: the Pistachio image had no colour association (Graphite/Blueberry correct). No code/DB change by Claude; fix path = Admin Media "Color association". Owner declined an Admin warning. Read-only 2026-11-24: the Pistachio image now has 2 associations (set outside this session; not visually verified).
- **4. Typed confirmation UX: OPEN (pending Owner instruction).** Owner complained about `UPDATE N CHANGES` (Android Stock Update) and `SAVE N CHANGES` (Variant Editor); screenshots given; nothing implemented. Same family as the earlier pending `APPLY N SPECS`. If resumed, keep validation and permissions.
- **HOLD:** Homepage Banner Editor, colour aliases. **Gmail QA SKIPPED/HOLD (not CLOSED).** **Pending:** typed-confirmation UX; Owner PROD visual QA of the PDP canvas; focused commit(s) so Git matches Worker `8a7c9159` + push (separate approval, exclude HOLD); optional better Pistachio image.
- **Developer notes for the next Claude session (VERIFIED):**
  - **Git ≠ PROD.** Deployed but uncommitted: `src/lib/supplierListBlocks.ts`, `src/lib/cloudinary.ts`, the PDP hunks of `src/StorefrontApp.tsx`, `scripts/androidSmartStockUpdate.test.mjs`, `scripts/pdpMediaSync.test.mjs` (+ everything listed in the 2026-11-23 section). The working tree also holds HOLD work (Banner Editor, colour aliases) and a local PROD QA build in `dist/` — **never deploy the working tree or its `dist/`**. Next deployment: copy `E:\iso-export-pdp-canvas-1124-src`, apply only the approved hunks by script (never copy the whole working-tree `StorefrontApp.tsx`/`AdminApp.tsx`), diff against the baseline, then `build:dev` (temporary `.env.local`, removed afterwards) → `firebase deploy --only hosting --project development` → verify → `build:prod` → `npx wrangler@4.150.0 deploy` from the export → verify byte-identical bundles + routes.
  - The three exports' `node_modules` are a junction to `E:\iso-export-s26fe-final-1124-src\node_modules` — do not delete that folder.
  - Localhost against PROD data: the Vite config refuses a dev server in production mode; the approved route is `npm run build:prod` + `npm run preview:prod` (127.0.0.1:4174, guarded). Signed-in Admin QA needs the Owner's own login — never sign in as the Owner.
  - Read-only helpers used this session live only in the session scratchpad (not in the repo).
- No commit, push, stash, reset, migration or Claude DB write this session.

## 2026-11-23 FINAL HANDOVER (previous pointer; historical where 2026-11-24 differs — its OPEN S26 FE issue is now CLOSED)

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

## 2026-11-22 FINAL SESSION HANDOVER (previous pointer; historical where 2026-11-23 differs)

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0 top row ("FINAL SESSION HANDOVER (2026-11-22)") and §14.
- **Git (VERIFIED):** `feature/checkout-orders-shipping`, HEAD `4a11c9f`, 25 unpushed, **73 uncommitted** (22 M / 51 ??), nothing staged. Migrations local 79 = **DEV 79 = PROD 79**, 0 pending. CLI linked to PROD — always `--remote=<ref>`.
- **Deployments (VERIFIED):** **PROD Worker `bdfbd8a1-7550-4366-809e-3b73fa6412d5`** (entry `index-CCYdk5ET.js`; rollback `57bf2522` → `584d37bb`); **DEV** entry `index-BseYczYw.js`. Built from `E:\iso-export-rollout-1121-src`; **Git ≠ PROD**.
- **Owner-confirmed PROD QA:** Global PDP Background `#DCEAF9` **PUBLISHED — CLOSED**; Same Model Specs (iPhone 18 Pro Max both products 29 specs, 29 approved, future sharing) **PASS**; Admin Category + Subcategory Search **PASS**; PDP Auto-Fit/Zoom **APPROVED**; iPhone Warranty + Smart Parser **CLOSED**. Read-only evidence matches (published `pdp_gallery` = `#DCEAF9`; PROD specs +29 only).
- **HOLD / SKIPPED:** Homepage Banner Editor **HOLD**; Gmail QA **SKIPPED/HOLD (not CLOSED)**. Removed from pending by Owner: Mobile Menu, `HK Approved`, PTA localhost issue.
- **Remaining (Owner instruction each):** focused commit(s) so Git matches PROD + push; Gmail QA when resumed; Banner Editor when released; optional DEV parity (`#DCEAF9` + approved specs not on DEV).
- **Risks:** Git ≠ PROD (never deploy a plain `git archive` of HEAD); CLI linked to PROD; export folders hold env files (keep); pre-existing `phase4` test failure.

## 2026-11-22 PROD Owner role + preview wording (previous pointer; VERIFIED)

- **Root cause:** PROD had no `owner` profile; the Owner's account was `admin`, so Owner-only RPCs (`is_site_owner`, `is_catalog_owner`) refused it → Publish disabled. Owner confirmed the account → one guarded update `9b251828-7abd-4d1b-a4a3-9bd51ef28a68` `admin` → **`owner`**; other profiles unchanged; no live rule checks exactly `admin`.
- **Code:** PDP background Admin reports `owner_required` correctly (not as "migration not applied"); "Preview in this browser"; PDP notice "Preview". Banner Editor HOLD untouched.
- **Live:** DEV entry `index-BseYczYw.js`; **PROD Worker `bdfbd8a1-7550-4366-809e-3b73fa6412d5`** (rollback `57bf2522`); byte-identical, routes 200, data unchanged. Detail: `PROJECT_HANDOVER.md` §0 top row.
- **Owner next:** Publish `#DCEAF9` (DEV then PROD). No commit/push.

## 2026-11-21 DEV → PROD ROLLOUT (previous pointer; Owner-authorized; VERIFIED)

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0 (rollout row) and §4V.
- **LIVE on DEV + PROD:** Global PDP Background (Admin → Media, Solid Colour only, default `#DCEAF9` — **not yet published**, live PDPs keep the built-in look until the Owner publishes); PDP Image Auto-Fit + white-gap matching + responsive fixes + label removal; Same Model Specs (final verified sheet workflow; no approved specs yet); Spec Upload Single Product + Same Model tabs; Admin Catalog Category + Subcategory filter.
- **Database:** `202611200001` + `202611200002` applied with explicit refs (dry-run first) → **DEV 79 / PROD 79**; fingerprints (products, variants, specs, orders, stock) **identical before/after** on both; anon refused for publish/spec apply; nothing published.
- **Frontend:** DEV Firebase entry `index-Mkbq-BY5.js`; **PROD Worker `57bf2522-6acc-40d0-9de5-78cd40500a30`** (rollback `584d37bb-06b6-4105-8900-7e0e0c5bf26f`), entry `index-C6BpcY8H.js`, byte-identical live; routes 200, `www` 301, homepage 7 built-in slides, PDPs + 375 px checked; no console errors; no order placed.
- **HOLD isolated:** Homepage Banner Editor UI, homepage reader and Edge Function `cloudinary-upload-signature` NOT deployed; its shared tables are inert. PTA variant issue SKIPPED. Gmail / Smart Parser / CLOSED modules untouched.
- **Source:** clean export `E:\iso-export-rollout-1121-src` = PROD-live source (Worker `584d37bb`) + approved scope; export full suite 1282/1284 (1 pre-existing `phase4` failure, 1 skipped). **No commit/push**; git 73, HEAD `4a11c9f`; Git ≠ PROD.
- **Next (Owner):** signed-in Admin QA DEV → PROD; Publish `#DCEAF9` DEV → PROD; first final verified sheet; focused commit (separate approval).

## 2026-11-21 End-of-Day (previous pointer) — Same Model Specs, Spec Upload tabs, PDP Auto-Fit, Global PDP Background (localhost only)

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0, §4U, §11, §14.
- **Git / environments (VERIFIED read-only):** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), **nothing staged**, `git status --short` = **71** (the 66 of 2026-11-20 + 5 new: `scripts/pdpMediaSync.test.mjs` modified; `scripts/pdpGalleryBackground.test.mjs`, `src/admin/PdpBackgroundSetting.tsx`, `src/lib/pdpGalleryBackground.ts`, `src/lib/pdpGalleryBackgroundDb.ts` untracked). Local migrations **79** files; DB history not re-queried (last verified **DEV 77 / PROD 77**); **`202611200001` + `202611200002` NOT applied** (both edited today as files). PROD Worker unchanged **`584d37bb`** (rollback `aaae9f19`; not re-checked, no deployment); DEV frontend not redeployed. Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`. **No commit, push, migration, deployment, database write or cleanup.**
- **PROD LIVE vs LOCALHOST:** PROD unchanged since the 2026-11-19 iPhone Warranty fix. **Localhost only:** Banner Editor (HOLD), Same Model Specifications, Spec Upload tabs, PDP Image Auto-Fit + white-gap colour matching, Global PDP Background, label removal.
- **Same Model Specifications — iPhone + Android (LOCALHOST COMPLETE):** same model = same common specs; PTA / `(Used)` / storage / trailing colour / brand / Galaxy-Moto series words ignored; Pro, Pro+, Plus, Max, Ultra, Lite, FE, 5G keep models apart. Owner approval (tick + typed phrase) saves the approved list (`model_common_specifications`) and adds missing specs to every product of the model (add-only); **future products** get approved specs automatically (deferred trigger); **unverified specs never copied**; **corrections** only when the Owner ticks them (only products still showing the old approved value follow). RPC `apply_model_common_specifications` (Owner only). Migration `202611200002` edited, NOT applied. The 29 iPhone 18 Pro Max specs still need verification before approval.
- **Spec Upload:** `/admin/spec-upload` now has **Single Product** (existing upload, unchanged) + **Same Model (iPhone + Android)** tabs; separate Model Specs sidebar item removed; old address opens the Same Model tab.
- **PDP Image Auto-Fit + white-gap colour matching (LOCALHOST):** image box follows the image's shape (portrait ~1.85–1.9× larger), never cropped/stretched; even non-white image edges colour the box (tiny cached 32 px sample). **Mobile PDP Owner QA PASS (OWNER-REPORTED).**
- **Global PDP Background (LOCALHOST COMPLETE; Owner QA PENDING):** Admin → Media section: Default / Solid colour / Background image (desktop landscape + mobile portrait), live preview, Preview on Localhost, Reset to Default, Owner-only Publish (typed `PUBLISH PDP BACKGROUND`). Scope `pdp_gallery` added to migration `202611200001` (not applied) → preview-only mode until DEV rollout. **"ISOLUTIONS SELECTED" label removed.**
- **Global PDP Background — OWNER DECISION (2026-11-21, OWNER-REPORTED; latest — wins over the bullet above):** **Solid Colour `#DCEAF9`** selected by the Owner (desktop screenshot visually preferred over `#EDF4FC`). The **Background Image** option stays available (not removed). **Transparent product images** preferred for a clean presentation. **Final Owner approval and DEV/PROD rollout PENDING** — nothing published (migration `202611200001` not applied). Later same-day localhost fixes (Claude-verified, uncommitted, files already in the 71): the background never shows through the product image (normal blending, no multiply); the image box keeps the image's shape at 67 / 100 / 125 % browser zoom; on phones the preview notice is one compact line and a desktop-only background image is cropped from its bottom edge; preview data is per browser + address (the LAN phone address needs its own Admin preview).
- **Global PDP Background — SIMPLIFIED to Solid Colour only (2026-11-21, Owner instruction; LOCALHOST, VERIFIED; latest — wins over both bullets above):** Admin → Media → Global PDP background now offers **only Solid Colour** (colour picker + hex), default **`#DCEAF9`**; **Live preview, Preview on Localhost, Reset to Default (= `#DCEAF9`) and Owner-only Publish kept**. **Removed from the Admin:** Default and Background image choices, Desktop/Mobile image Upload / Replace / Remove (and their unused Admin CSS). An older stored "default"/"image" value opens as a solid colour (its colour, else `#DCEAF9`). **Kept on purpose (not unused):** storefront + `src/lib/pdpGalleryBackground.ts` still read "default"/"image" values and migration `202611200001` is untouched, so an older value never breaks a page. Storefront unchanged: nothing published = built-in look (the Owner must Publish `#DCEAF9` after DEV rollout). Product images, Auto-Fit and gallery unchanged. QA: focused tests 57/57, `tsc -b` + ESLint PASS, Admin section checked in an offline harness, PDP desktop + 375 px with `#DCEAF9`. **Owner final QA PENDING; DEV/PROD rollout PENDING.**
- **Same Model Specifications — FINAL APPROVAL WORKFLOW (2026-11-21, Owner decision; LOCALHOST, VERIFIED; latest — wins over the Same Model bullet above):** the Owner gives the specification Excel/CSV to ChatGPT; ChatGPT verifies it against official sources and returns the **final verified sheet, which is already APPROVED**. Admin → Spec Upload → **Same Model**: choose the exact model → upload the final sheet (reading the file **never writes**) → preview → **one "Apply approved sheet" click** (+ a summary confirm). **Removed:** "I verified…" tick, typed `APPROVE …` phrase, per-correction ticks and the "copy from a product" source (product specs are unverified). **Applied:** existing exact-model products get missing specs (add-only, never overwritten); future exact-model products get the approved list automatically (existing deferred trigger). **Corrections:** a sheet value different from the saved approved value corrects it automatically; only products still showing the old approved value follow; any other stored value is kept (conflict). **Never applied:** rows whose optional **Status** column is not Verified/Approved, blank / `TBD` / `N/A` / `?` values, variant facts; unknown sections and duplicate labels block the sheet; ambiguous titles never match. Server RPC `apply_model_common_specifications` (Owner only, exact model re-checked) and migration `202611200002` **unchanged, NOT applied**. QA: model specs + Spec Upload + security **42/42** (new end-to-end sheet test incl. correction + future product), `tsc -b` + ESLint PASS, page checked in an offline harness (file select = no RPC call). **Owner QA PENDING; DEV/PROD rollout PENDING** (with `202611200002`).
- **Other:** Banner Editor **HOLD**; Mobile Menu **PENDING**.
- **QA (VERIFIED):** focused suites PASS (model specs 18, Spec Upload/security 40, PDP 33, PDP background + banners 48 incl. in-memory migration replay); `tsc -b` PASS; ESLint 0 errors; dev build PASS; **full suite 1366 / 1367** (only the pre-existing `phase4.test.mjs` Cartesian failure).
- **Localhost:** `http://127.0.0.1:5173/` (DEV data); LAN `http://192.168.1.101:5174/` (same Wi-Fi; stop when not needed).
- **Next session (2026-11-22), each step separately approved:** (1) Global PDP Background — Owner final QA of the Solid-Colour-only Admin + approval of `#DCEAF9`; (2) Same Model Specifications — Owner QA of the final-sheet workflow; the 29 iPhone 18 Pro Max specs go through ChatGPT verification as a final sheet; (3) DEV rollout of `202611200001` + `202611200002` + Edge Function + DEV frontend (explicit DEV ref) -> DEV QA -> PROD; (4) Banner Editor HOLD; (5) Mobile Menu scope; (6) older open items (warranty visual QA, focused commit to match Worker `584d37bb`, Smart Parser QA, `HK Approved`, Gmail inbox/retry); (7) push only on Owner instruction.

## 2026-11-20 End-of-Session (previous pointer) — Banner Editor + iPhone Model Shared Specs (localhost only)

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0, §4S, §4T, §11, §14.
- **Git / environments:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), **nothing staged**, `git status --short` = **66** before and after this documentation update (the 4 handover docs were already modified) = the 50 entries of 2026-11-19 + **16 new**: modified `scripts/homepagePerformance.test.mjs`, `scripts/securityRls.test.mjs`, `src/StorefrontApp.tsx`, `src/styles.css`, `supabase/functions/cloudinary-upload-signature/index.ts`; untracked `scripts/homepageBanners.test.mjs`, `scripts/iphoneModelSpecs.test.mjs`, `src/admin/BannerManager.tsx`, `src/admin/IphoneModelSpecs.tsx`, `src/lib/bannerPreviewStore.ts`, `src/lib/homepageBanners.ts`, `src/lib/homepageBannersDb.ts`, `src/lib/iphoneModelSpecs.ts`, `src/lib/iphoneModelSpecsDb.ts`, `supabase/migrations/202611200001_site_content_homepage_banners.sql`, `supabase/migrations/202611200002_iphone_model_shared_specifications.sql`. Already-modified `src/admin/AdminApp.tsx` and `src/admin/admin.css` gained the two new Admin routes/nav items and their CSS. Local migration folder **79** files; database history **not re-queried** (last verified **DEV 77 / PROD 77**, last `202611190001`); **`202611200001` and `202611200002` are NOT applied anywhere**. PROD Worker unchanged **`584d37bb-06b6-4105-8900-7e0e0c5bf26f`** (rollback `aaae9f19-5ebc-4fac-aa62-27cf290b7679`); DEV frontend not redeployed. Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`. Localhost Vite server `npm run dev` running at `http://127.0.0.1:5173/` (reads DEV). No commit, push, migration, upload, deployment, database write or cleanup in this session.
- **Homepage Banner & Slider Editor (Website Editor Phase 2 + the Phase 1 foundation it needs) — LOCALHOST DEVELOPMENT COMPLETE; DEPLOYMENT HOLD.** Admin route `/admin/homepage-banners` (nav "Homepage Banners"), Owner only (server-side). Existing 7 slides = built-in default and fallback (nothing published / read fails / unusable data). Desktop + mobile image upload/replace (signed Cloudinary `<root>/site/<uuid>`), add/remove, Up/Down order, enable/disable, optional heading / button text / internal link, live Desktop/Mobile preview (real homepage in a scaled frame), **Preview on Localhost** (real homepage `/?bannerPreview=1`, browser-local only, survives refresh, labelled "Localhost preview — not published", **Exit Preview**), Save Draft / Publish / Restore-to-draft. Carousel logic, timing, lazy loading and the 7 banners unchanged. Localhost QA fixes done: preview link + exit; editor/preview overlap (sticky preview under the sticky Admin top bar); preview UI (root cause: bare `<header>` tags picked up the storefront `header` rule — replaced by classed divs; no horizontal scrollbar/clipping; verified 1440/1280/390, Banner 7, both modes). Migration **`202611200001` file only** (tables `site_content_versions` + `site_assets`, RLS, Owner-only RPCs, published-only public read `get_published_site_content`, server validator). Edge Function `cloudinary-upload-signature` gained an Owner-only `siteAsset` target — **source only, not deployed**. Until the migration is applied the editor runs in **preview-only mode** (Save/Publish/Restore/upload disabled). Owner final localhost visual QA after the last fix — pending (OWNER-REPORTED items only when the Owner confirms). Details §4S.
- **iPhone Model-Based Shared Specifications — LOCALHOST DEVELOPMENT COMPLETE; migration `202611200002` NOT applied.** Rule: same iPhone model = same common specs, whatever PTA, New/Used, colour, storage or "Apple" in the title. Admin route `/admin/iphone-model-specs` (nav "iPhone Model Specs"): choose model -> give specs once (copy from a product of that model, or one Section/Label/Value CSV/XLSX) -> preview of every exact matching product (add / already present / conflicts kept) -> typed confirmation `APPLY <n> SPECS TO <m> PRODUCTS`. Reuses `product_specifications` storage and the Spec Upload planner; PDP unchanged. Add-only, never overwrites, never renames titles/URLs, variant facts never shared; Owner only and exact model re-checked on the server. Read-only PROD finding: `Apple iPhone 18 Pro Max` (PTA Approved) has **29** specs, `iPhone 18 Pro Max` (Non-PTA, slug `apple-iphone`) has **0**. **Pending:** (1) accuracy verification of those existing 29 specs against an official source before sharing them; (2) Owner decision on automatic sharing for future iPhones (today a newly added product of the model needs the model page re-run; only missing specs are added); (3) DEV apply of `202611200002` -> DEV QA -> PROD. Details §4T.
- **Mobile Menu improvement — PENDING** (Owner-listed; not started in this session; no design or code change made; scope to be defined by the Owner).
- **QA (VERIFIED):** focused tests PASS (homepage banners 24, homepage performance 8, security RLS 7, iPhone model specs 11); `tsc -b` PASS; ESLint 0 errors on changed files (4 pre-existing warnings in unchanged carousel/collection code); `build:dev` PASS; full suite **1350 / 1351** — the only failure is the pre-existing, unrelated `phase4.test.mjs` "variants remain explicit rows without Cartesian generation".
- **Pending (each separately approved):** (1) **Banner Editor (HOLD):** Owner final localhost QA -> DEV apply `202611200001` (explicit DEV ref; CLI is linked to PROD) + deploy Edge Function `cloudinary-upload-signature` to DEV + DEV frontend (`build:dev` + guard) -> DEV QA -> PROD; (2) **iPhone Model Specs:** verify the 29 existing iPhone 18 Pro Max specs; decide future automatic sharing; DEV apply `202611200002` -> DEV QA -> PROD; (3) **Mobile Menu improvement** — pending, scope from the Owner; (4) still open from 2026-11-19: PROD visual QA (PDP warranty row + signed-in Add Product); focused Git commit so Git matches PROD Worker `584d37bb`; DEV frontend redeploy; Smart Parser PROD Check Changes QA; `HK Approved` preservation; Admin Gmail inbox check + first real retry; (5) Git push of 25 local commits — Owner instruction only. The mandatory DEV step stays in force. CLOSED modules stay CLOSED.

## 2026-11-19 Final Checkpoint (previous pointer) — iPhone Warranty Optional fix PROD LIVE

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0, §4R, §4R.1, §11, §14.
- **iPhone Warranty Optional fix — PROD LIVE (Owner-approved rollout, VERIFIED unless marked).** New + Used iPhone warranty optional: supplied/existing warranty kept exactly (no backfill, clear or overwrite); absent → NULL/blank, no default, no Needs Review; a missing warranty no longer blocks publishing; PDP hides the warranty row when none exists; Android and all other categories unchanged.
- **Migrations DEV 77 / PROD 77 / local 77** (last `202611190001`, applied with explicit `--remote` project refs after dry-runs listing only that file; validator md5 `f2f1e4ff…` on both; before/after data fingerprints identical on both).
- **PROD Worker** `isolutions-pakistan-test` **`584d37bb-06b6-4105-8900-7e0e0c5bf26f`** · **rollback `aaae9f19-5ebc-4fac-aa62-27cf290b7679`** (clean export `E:\iso-export-iphone-warranty-prod` = `4a11c9f` + live parser file + the 3 warranty files). **PROD deployment verification PASS** (live HTML, entry and Admin chunk byte-identical; key routes 200; `www` 301).
- **Pending visual QA:** PDP warranty row and signed-in Add Product screen. **DEV frontend not redeployed.** Behavioural validator call not run (read-only role lacks EXECUTE; not bypassed).
- **Git:** before the documentation update `git status --short` = **50**, HEAD **`4a11c9f`**, nothing staged, **no commit, no push**; after it = **50** (the 4 handover docs were already modified). Git does **not** match PROD Worker `584d37bb`. Supabase CLI still linked to PROD.
- **Agent iPhone data checklist:** `PROJECT_HANDOVER.md` §4R.1 — mandatory: model, storage, colour, price, New/Used, PTA (page choice or list words); optional: SIM (`Physical Dual` only); not read: warranty, RAM, grade, battery, cycles, quantity.
- **Next (each separately approved):** (1) visual QA on PROD; (2) focused Git commit (warranty files + `src/lib/iphoneStockUpdate.ts` + tests + migrations `202611060001` / `202611190001`); (3) DEV frontend redeploy; (4) Smart Parser PROD Check Changes QA; (5) optional supplier-warranty wording parsing (Owner sample needed); (6) `HK Approved` preservation — pending; (7) Admin Gmail inbox check + first retry — pending; (8) Website Editor — HOLD; (9) push of 25 local commits — Owner instruction only. Mandatory DEV step stays in force.

## 2026-11-18 End-of-Day (previous pointer; warranty item superseded 2026-11-19) — iPhone Warranty fix (localhost) + Website Editor plan

- **Authoritative detail:** `PROJECT_HANDOVER.md` §0, §4R, §4S, §11, §14.
- **Git (VERIFIED read-only 2026-11-19):** HEAD `4a11c9f`, 25 local commits not pushed, nothing staged, `git status --short` = **50**. Local migrations 77; DB last verified DEV 76 / PROD 76. Supabase CLI linked to PROD.
- **iPhone Warranty Optional fix — LOCALHOST ONLY, NOT PROD LIVE:** New + Used iPhone warranty optional (kept when supplied; NULL, no default, when absent; no PDP placeholder; existing data unchanged; Android/others unchanged). Files: `src/lib/manualProduct.ts`, `src/admin/AddProduct.tsx`, `src/admin/AdminCatalog.tsx`, new `scripts/publicationNewIphoneWarranty.test.mjs`, 4 updated tests, migration **`202611190001_publication_new_iphone_warranty_optional.sql` (file only, NOT applied)**. Focused 129/129 PASS, `tsc -b` + ESLint PASS, full suite **1315 / 1316 PASS** (VERIFIED re-run 2026-11-19; the only failure is the unrelated pre-existing `phase4.test.mjs` "variants remain explicit rows without Cartesian generation").
- **Simple Website Editor:** planning completed, implementation NOT started — HOLD; Owner-only; pending decisions Bundle Offers, external links, announcement pause.
- **DEV step stays mandatory** (Owner's direct-PROD preference is not authorization). Owner-reported: DNS fixed, iPhone zoom CLOSED, one iPhone title edited + republished. Pending: Smart Parser QA/commit/DEV deploy, `HK Approved` wording, Admin Gmail inbox + first retry.

## 2026-11-18 (previous pointer) — iPhone Stock Smart Parser fix PROD DEPLOYED

**Current state lives in `PROJECT_HANDOVER.md` (§0, §4Q, §11, §14), which wins on any conflict.**
- **Git:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`** (unchanged), upstream `a61eb43`, **25 local commits not pushed** (push NOT approved), nothing staged, `git status --short` = **44** before this documentation update (the 42 entries of 2026-11-17 + `src/lib/iphoneStockUpdate.ts` + `scripts/iphoneStockUpdate.test.mjs`, both **uncommitted**); still **44** after it (the 4 handover docs were already modified). Migrations unchanged (DEV 76 / PROD 76).
- **Status:** **iPhone Stock Smart Parser fix — PROD DEPLOYED (2026-11-18, Owner-approved, VERIFIED).** The iPhone Stock Update parser now reads the supplier block format: colour line (above or below the model) + model without storage + one `storage @ price` line per storage; flexible spacing, case, storage and price notation. Original input `HK -Approved Burgundy` / `IPhone 18Pro Max` / `256Gb @578,500` / `512Gb @567,400` → Apple iPhone 18 Pro Max, Burgundy, 256 GB Rs 578,500 + 512 GB Rs 567,400. **`HK Approved` is kept as a note only — never mapped to PTA Approved / Non-PTA**; PTA still comes from the page choice or a PTA word. Missing colour/storage, two storages, clashing PTA or a bare `Approved` → Needs Review (never guessed). New/Used matching, stock rules and the plan are unchanged. **Localhost QA PASS; 65/65 focused tests PASS** (`iphoneStockUpdate` + `iphoneStockPhoneRpc`). **PROD:** clean export `E:\iso-export-iphone-parser-prod` = `4a11c9f` + only `src/lib/iphoneStockUpdate.ts` (`wrangler.jsonc` + `.env.production.local` copied from `E:\iso-export-admin-alert-prod`) → `npm ci` → `build:prod` → guard OK for PROD, blocked for DEV → `npx wrangler@4.150.0 deploy` → Cloudflare Worker `isolutions-pakistan-test` **version `aaae9f19-5ebc-4fac-aa62-27cf290b7679`** (rollback **`1babe760-cd9d-43eb-8c2f-e314ef4c6839`** = `4a11c9f`). Only the Admin chunk changed in content (`AdminApp-DD1fGwSS.js`, entry `index-Dvk9D_9p.js`). **PROD verification PASS (read-only):** live entry + Admin chunk + root HTML byte-identical to the build; `/`, `/shop`, `/admin/iphone-stock-update`, `/admin/orders`, `/staff`, `/checkout` → 200 on the root domain and `workers.dev`; `www` → 301 root. **Pending:** actual PROD Admin **Check Changes** QA (needs Owner sign-in; Check Changes only, never Update Website); **DEV parser deployment** (DEV still runs the old parser); **Git commit of the parser + test files** (Owner approval — Git does not yet match PROD Worker `aaae9f19`). **No database write, migration, stock update, commit or push.**
- **Next:** Owner signs in to PROD Admin → iPhone Stock Update → pastes the original HK Approved input → **Check Changes only** (QA); then, each separately approved: commit `src/lib/iphoneStockUpdate.ts` + `scripts/iphoneStockUpdate.test.mjs` (temporary index, nothing else), DEV parser deployment, push. The 2026-11-17 pending items (PROD Admin New Order Alert inbox check on the next genuine order) still stand.

## 2026-11-17 (previous pointer) — Admin New Order Gmail Alert + retry scheduler PROD DEPLOYED

This file's detailed history stops at 2026-10-16. **Current state lives in `PROJECT_HANDOVER.md` (§0, §4P, §11, §14), which wins on any conflict.**
- **Git:** Branch `feature/checkout-orders-shipping`, **HEAD `4a11c9f`**, upstream `a61eb43`, **25 local commits not pushed** (Git push NOT approved), **nothing staged**, `git status --short` = **42** (all preserved). **Commit A `46c9958`** = Vendor Gmail Notifications (12 files). **Commit B `4a11c9f`** = Admin New Order Alert + retry scheduler (10 files). Migrations **DEV 76 / PROD 76** (last `202611180001_admin_order_notification_retry_schedule.sql`). PROD Cloudflare Worker `isolutions-pakistan-test` version **`1babe760-cd9d-43eb-8c2f-e314ef4c6839`** (rollback **`a0a36ed7-74bc-4891-932b-771ab84e3d72`**). Supabase CLI still linked to PROD `nlxfwppywxumymbjkvwt`.
- **Status:** Order Management: **PROD LIVE, QA CLOSED**. Vendor Gmail Notifications: **PROD inbox delivery PASS (OWNER-CONFIRMED 2026-11-16)**. Admin New Order Gmail Alert: **PROD DEPLOYED**; DEV inbox delivery **PASS (OWNER-CONFIRMED; first landed in Spam, marked Not Spam)**; **PROD actual inbox delivery PENDING** (next genuine order). Automatic retry scheduler: **PROD LIVE**, runs every minute, idle verification PASS; an actual retry delivery is **not yet verified**. No PROD test order was created during this rollout. GTM/GA4 and all existing HOLD/CLOSED decisions are unchanged.
- **Emails:** sender `ordersisolution@gmail.com`; Admin alert → `isolutionpakistan89@gmail.com`; vendors → `ordersisolution@gmail.com` (iSolutions), `isolutionspiyave@gmail.com` (Piyavey). Off switches: delete `ADMIN_ORDER_EMAIL_PROVIDER` / `VENDOR_EMAIL_PROVIDER`.
- `E:\iso-export-admin-alert-prod` contains `.env.production.local` — never expose; no cleanup without Owner instruction.
- **Next:** PROD Admin inbox verification on the next genuine order. No push, test orders, migrations or deployments without Owner approval.

## 2026-11-15 (historical pointer) — PROD Gmail Staff Email Notifications DEPLOYED

This file's detailed history stops at 2026-10-16. **Current state lives in `PROJECT_HANDOVER.md` (§0, §4O.8, §11, §14), which wins on any conflict.** Summary of the latest verified checkpoint:
- **Git:** branch `feature/checkout-orders-shipping`, HEAD `066ea1a`, 23 local commits not pushed, nothing staged, `git status` 54. The email-notification files deployed to PROD are still **uncommitted**.
- **Migrations:** DEV 74 / PROD 74 (last `202611160001_vendor_order_notifications.sql`).
- **PROD hosting:** Cloudflare Workers Static Assets, Worker `isolutions-pakistan-test`, version **`a0a36ed7-74bc-4891-932b-771ab84e3d72`** (rollback `f3374f81-55f1-4e63-b313-dc3d19536435`). Firebase PROD hosting is historical (HTTP 509) — **never deploy to Firebase**.
- **Gmail Notifications:** Gmail API (sender `ordersisolution@gmail.com`), Edge Function `vendor-order-notifications` (ACTIVE, `verify_jwt=false`, server-side Admin check), Admin email status + Retry. **PROD DEPLOYED; DEV actual inbox delivery PASS (Owner-reported); PROD actual inbox delivery PENDING.** Every real PROD Confirm & Release now sends real vendor emails; kill switch = remove secret `VENDOR_EMAIL_PROVIDER`.
- **Pending decisions, NOT authorized:** first real PROD email verification; focused Git commit of the email files. Order Management QA stays CLOSED.

## 2026-10-16 later — Specs & Images live-source workflow DEPRECATED · Specifications Bulk Upload BUILT (local only)

> **No DB write (DEV or PROD), no spec apply run, no image upload, no publish, nothing committed / pushed / deployed.** Everything below is uncommitted on `feature/checkout-orders-shipping` (on top of the uncommitted C75x work in the next section). The only DB access this session was one read-only DEV query (`begin transaction read only … rollback`) of the 15 Confirmed phones' spec/media counts and colours.

### A. Current active flow — Specifications Bulk Upload (Admin → **Spec Upload**, `/admin/spec-upload`)

- **Code:** `src/lib/specificationBulkUpload.ts` (pure logic + runner), `src/admin/SpecificationBulkUpload.tsx` (page), CSS `.spec-upload*` in `admin.css`, nav entry + route in `src/admin/AdminApp.tsx`. Tests: `scripts/specificationBulkUpload.test.mjs`.
- **Template (XLSX + CSV downloads):** columns **Product Name · Product Slug or Product ID · Section · Label · Value**. Both templates are **headers only** (no data row). XLSX: `Specifications` sheet (headers + Section dropdown of `SPEC_SECTIONS`: Display, Performance, Software, Camera, Battery, Connectivity, Build, Audio, Security, Other) and `Instructions` sheet with a one-line example labelled "EXAMPLE — for reference only, NOT imported". The reader uses the `Specifications` sheet (fallback: first sheet that is not `Instructions`), so the example can never import.
- **Matching (no guessing):** exact Product ID or exact Slug → exactly one product, AND Product Name must equal that product's title (case/spacing ignored). Otherwise **Product Not Found** with the reason. No fuzzy / name-only / similar-model matching.
- **Preview categories (read-only):** **New Spec · Already Present · Conflict · Product Not Found · Invalid Row**, plus an **Exact Match products** count (interpretation of the Owner's "Exact Match"; Owner may want it changed). Invalid = empty fields, section not in the list (so RAM/Memory rows are rejected), label > 120 / value > 600 chars, control chars, same product + label twice in the file. A label stored under a different section = Conflict that can never be overwritten.
- **Apply:** default = add New Spec rows only. A Conflict is overwritten only if its row is ticked **and** "I confirm overwriting" is ticked; typed phrase `APPLY <n> SPECS`; build mode must match its Supabase project (`commercialWriteTarget`, DEV or PROD). Each product's specs are re-read and re-planned right before writing (changed since preview = blocked, nothing written). Writes only `product_specifications` (insert new rows / update one row's `value`) via `specificationApplyDbDeps`; never deletes. Read-back uses `verifySpecificationWrite` (values stored, no other spec row changed, product row + variants + prices + stock + media + publication identical).
- **Status:** never run against any database. Targeted tests 51/51 earlier + 3 template tests pass, `tsc -b` clean. Full suite / lint / builds NOT re-run after this work (last full run before it: 827/827, lint 0 errors, both builds OK).
- **Owner next step:** visually review `/admin/spec-upload` on localhost (`npm run dev`), then decide on a DEV trial upload, then commit.

### B. Deprecated — live official-source Specs & Images workflow

- `/admin/specs-images` removed from the nav; the route now shows only a "Deprecated" notice linking to Spec Upload (the batch preview, Owner Decisions and the C75x DEV buttons are no longer rendered anywhere).
- `scripts/fetch-official-sources.mjs` refuses to run unless `--deprecated-ok` is passed.
- **Nothing deleted** (kept for reference, now inactive): `officialSourceMapping.ts`, `officialSourceMappingDb.ts`, `officialSourceReaders.ts` (per-brand readers: realme ×2 layouts, Tecno, Honor, Oppo, Motorola, Shopify/VgoTel, Samsung JSON-LD), `officialSpecPreview.ts` (shared spec preview + typical/rated battery, charger "and below", chipset-tail rules), `officialImageCandidates.ts` (crop/empty-canvas analysis `computeSquareFraming` / `analyzeRender`, banner/duplicate/marketing rejection, colour mapping), `officialBatchPreview.ts`, `officialOwnerDecisions.ts` (+ browser draft key `isolutions.specs-images.owner-decisions.v1`), `robotsTxt.ts`, admin components `OfficialSpecsImages.tsx`, `OfficialBatchPreview.tsx`, `OfficialOwnerDecisions.tsx`, the C75x files, data `src/data/officialSourceSnapshots.json` + `realmeC75xOfficialSpecs.json`, and their tests (`officialBatchPreview`, `officialBatchRefinement`, `officialOwnerDecisions`, `realmeC75x*`, `officialSourceMapping`). The C75x modules now delegate to the shared ones; C75x behaviour verified unchanged by tests. Delete or fold these before any commit if the Owner prefers.
- **Last batch-preview result (for the record, DEV catalog):** 15 Confirmed phones → 2 Ready (Realme C75x, VgoTel New 17) / 13 Needs Attention; 138 specs ready, 14 suggested images. Blockers: not in DEV catalog (7), no usable product image (Tecno ×3, ZTE ×2, Honor X5c+, Oppo Reno 16f), page states several values (Motorola ×2 network, Oppo Wi-Fi/weight), no spec table (ZTE ×2, Samsung A37 buy page), region-sensitive UK values (Motorola ×2), image colour not proven (Motorola), file name vs colour (VgoTel New 16 Pro, Samsung A37), Samsung colour mapping. Honor X5c+ spec page shows the X5c image (similar model, excluded).

### C. Still true / reminders

- DEV has 8 of the 15 Confirmed phones (Honor X5c+, Oppo Reno 16f 5G, Realme C75x, Samsung A37, Tecno Go 3, Tecno Spark 50 Pro, VgoTel New 16 Pro, VgoTel New 17); PROD has all 17 drafts. DEV Realme C75x = published, 15 specs, 2 colour-linked images.
- No image-system work was done in this session after the deprecation; Bulk Product Images flow unchanged.
- The user's own `npm run dev` (Vite on 127.0.0.1:5173) was running during this session.

---

## 2026-10-16 — Realme C75x Specs + Images reference implementation COMPLETE (DEV only; reusable system NOT built)

> **DEV only. PROD untouched** (PROD C75x is still the 2026-10-15 draft: MB302/MB303, 0 specs, 0 media). Nothing committed, pushed or deployed. All code below is uncommitted on `feature/checkout-orders-shipping`. Read-back (read-only SQL, 2026-10-16) and the local storefront check passed.

### A. Final DEV state — Realme C75x (`abf1f282-4def-49ac-8691-b9c395a1c046`, slug `realme-c75x`)

- **Created and published in DEV.** Created as a draft through the existing `apply_catalog_bulk_import_v2` "Create" RPC (product + variants + specs in one atomic call; server-assigned SKUs), with values copied read-only from PROD C75x. Published 2026-10-15 19:50 UTC through the existing admin "Validate & publish" flow; `validate_product_for_publication` = valid.
- **2 variants:** MB313 **Pink** and MB314 **Blue**, both 8 GB / 128 GB, **Rs 61,000**, **stock 30**, PTA approved, brand new, 1 Year warranty, Karachi only, active. (DEV SKUs differ from PROD MB302/MB303, as expected.)
- **15 approved specs stored**, source **Realme Pakistan official page** `https://www.realme.com/pk/realme-c75x/specs` (snapshot sha256 `d52b8909…`): Refresh Rate up to 120Hz · Resolution HD+ (1604 x 720 pixels) · Screen Size 6.67 inches · **Chipset MediaTek Helio G81 Ultra** · Operating System Android 15 · UI realme UI 6.0 · Battery Capacity 5600 mAh · Wired Charging 45W · Bluetooth 5.0 · GPS Supported · Network 4G LTE · USB Port USB Type-C · **Wi-Fi 5** · Weight 196 g · Expandable Storage Supported. Chipset and Wi-Fi were Needs Attention by the extractor rules ("Ultra" tail; "802.11a/b/g/n/ac (Wi-Fi 5, Wi-Fi 4)") and approved by the Owner from the exact official wording. RAM / storage / colour / packing-list rows are never copied into specs.
- **Exactly 2 final media rows**, both cropped derivatives of the approved official mobile renders (`image01.realme.net`, colour named by the page's own colour list):
  - **Coral Pink = main** (`16e522b8…`, sort 2, 844 × 844 PNG), linked to **Pink** (MB313).
  - **Oceanic Blue = gallery** (`782a8ad3…`, sort 3, 846 × 846 PNG), linked to **Blue** (MB314).
  - The original 1080 × 2415 renders had excessive empty white canvas (phone ≈ 600 × 729 px) and rendered tiny on the storefront. The crop removed only that canvas: the phone's bounding box (luma < 240) is centred on a square white canvas with an 8% margin; **source pixels preserved 1:1** (verified pixel-identical), **no upscaling**, **lossless PNG**. Storefront delivery uses `c_limit`, so Cloudinary never upscales either.
  - The 2 uncropped rows were removed through the existing `cloudinary-delete-media` Edge Function only after the new rows were verified. **No duplicate / obsolete media remains.** Desktop banner images were never used.
- **Storefront colour ↔ image sync implemented and verified** on the real DEV data (local storefront, 2026-10-16): default selected colour and first image match on load (Pink + Coral Pink) · Pink → Coral Pink image · Blue → Oceanic Blue image · thumbnail click selects the matching colour · gallery arrows keep colour and image in sync · 2 thumbnails only. Storefront specs section and the product page were visually verified by the Owner.

**C75x is now the approved reference pattern** for the future reusable / batch Specs + Images system.

### B. Code (uncommitted)

- **Mapping + admin page:** `src/lib/officialSourceMapping.ts` (23 target phones, Owner decisions applied: 15 Confirmed / 7 Needs Attention / 1 No Official Source), `src/lib/officialSourceMappingDb.ts` (select-only), `src/admin/OfficialSpecsImages.tsx` at **`/admin/specs-images`** (sidebar "Specs & Images"), styles in `admin.css`.
- **C75x specs:** `src/lib/realmeC75xSpecPreview.ts` (realme reader; reuses `extractSpecifications`; Owner-approved Chipset / Wi-Fi apply only to the exact wording they were made on), `src/admin/RealmeC75xSpecPreview.tsx`, snapshot `src/data/realmeC75xOfficialSpecs.json` made by `scripts/fetch-realme-c75x-specs.mjs` (robots.txt checked, one request).
- **C75x images:** `src/lib/realmeC75xImagePreview.ts` (reads the page's Nuxt colour list; only `image01.realme.net`), `src/admin/RealmeC75xImagePreview.tsx`.
- **Temporary DEV-only C75x actions** (hidden unless the build mode is development AND the project is DEV; duplicate-safe; existing authenticated flows only): `src/lib/realmeC75xDevApply.ts` + `src/admin/RealmeC75xDevApply.tsx` ("Create & Apply C75x in DEV"), `src/lib/realmeC75xDevImageFix.ts` + `src/admin/RealmeC75xDevImageFix.tsx` ("Fix C75x images in DEV"). These are one-product scaffolding: fold them into the reusable system or delete them before any commit/deploy.
- **Storefront:** `src/lib/pdpMediaSync.ts` + PDP wiring in `src/StorefrontApp.tsx` (sync uses only the stored colour association `variantId` / `variantIds`; nothing is inferred from file names or alt text; an unassociated image is shared by every colour).
- **Tests:** `officialSourceMapping`, `realmeC75xSpecPreview`, `realmeC75xImagePreview`, `realmeC75xDevApply`, `realmeC75xDevImageFix`, `pdpMediaSync` (`.test.mjs`). Last run: `npm test` **791 / 791**, `tsc -b` clean, lint 0 errors (1 pre-existing warning), `build:dev` / `build:prod` OK (`dist/` = DEV build).

### C. Not built yet / next session

- **The proper reusable multi-product system is NOT built.** Everything above is C75x-specific.
- **Next session starts by converting the proven C75x pattern into a reusable system for the Confirmed Android phones** (source pinning → per-brand reader → shared label dictionary via `extractSpecifications` → Ready / Already Present / Conflict / Needs Attention preview → create-only spec apply → official image candidates → 1:1 square crop → add-only upload with colour links → read-back), DEV first.
- **Ambiguous phones stay Needs Attention** (see §D of the 2026-10-15 audit and `officialSourceMapping.ts`). **No guessing and no similar-model matching remain mandatory**; Owner approval per non-obvious value and per image set.
- **Writes need an authenticated admin.** The Supabase CLI link is DEV and is for read-only queries; running an admin RPC from the CLI by assuming the Owner's identity was blocked as a security bypass. Writes go through the admin app.

---

## 2026-10-15 — Project state + Android Specifications & Images audit (READ-ONLY; nothing built yet)

> This section supersedes the 2026-10-14 notes below wherever they conflict (e.g. "Update Website STILL DISABLED" is no longer true). The audit below wrote nothing: no DB write, no download/upload, no code change, no commit/push/deploy.

### A. Current project state (Android Stock Update — COMPLETE and LIVE)

- **Commit:** `69d8aaa001961481cdaa5bd0549d36ede47eaf82` "feat: finalize Android stock update write path" on `feature/checkout-orders-shipping`, pushed to origin. PROD hosting (`https://isolutions-pakistan-production.web.app`) runs this code (progress UI deployed last; live bundle byte-identical to the build). DEV hosting not redeployed.
- **Latest-list binding rules active:** the latest Android list is the final truth. Every listed Android item gets its list price, visibility ON and **stock = 30** (existing, returning, new variant, new phone); every absent visible Android item is hidden (`product_variants.is_active = false`, never deleted). "Reviewed" ticks are review marks only; **no Skip**; any Needs Attention row blocks Update Website. Not Android Phones (iPhone, tablets, feature phones, accessories) untouched.
- **Write path:** `src/lib/stockUpdateApply.ts` + `stockUpdateApplyDb.ts`. Gates: matching build/project pair, fresh Check List, typed `UPDATE <n> CHANGES`, re-read + re-plan before writing (nothing written if anything changed), read-back verification. Writes only variant `price_minor` / `is_active`, new variant rows (server SKU) + opening stock, stock correction rows (`inventory_movements`, reason `correction`, reference `android_stock_update`, delta = 30 − current at write time), and RPC `apply_catalog_bulk_import_v2` action **Create** only for new phones (draft). Images, specs, URLs, SKUs, PTA, condition, publication preserved.
- **Progress UI live:** completed/total counter, percentage, bar, current step, failure details, leave-page warning, double-run guard.
- **PROD update verified (read-only, 2026-10-15 00:17–00:21 PKT):** 183 price updates · 205 stock corrections to 30 · 22 new variants (opening stock 30) · 17 new draft phones / 40 variants (stock 30) · 57 variants hidden · 0 unhidden. All 267 visible variants at stock 30. No duplicate stock rows, product titles or variant configurations. Catalog moved 82 → 99 products, 262 → 324 variants.
- **Brands:** ZTE and VgoTel added (migration `202610150001_android_brands_zte_vgotel.sql`, guarded insert-only) on DEV (DEV's existing `Vgotel` row was renamed to `VgoTel`, slug unchanged) and on PROD (inserted, 14 → 16 brands, nothing else changed).
- **Known follow-ups:** the Owner should confirm the on-page result of the PROD run ("Website updated and checked" or the listed failures) and run one fresh read-only Check List (expect everything Same). The 17 new phones are drafts and need images + specs before publishing.

### B. PROD Android catalog status (read-only audit, 2026-10-15)

- **99 Android phones:** **82 published**, **17 new drafts** (created by the 2026-10-15 Stock Update run).
- **23 phones with no specifications:** all 17 drafts + 6 published: Honor X5c, Honor X5c+, Oppo Reno 16f 5G, Samsung A37, Tecno Go 3, Xiaomi Redmi 15.
- **Thin published specs (≤ 7 rows), 12 phones:** Honor T10 (5), itel A50c (5), Oppo A6c (6), Oppo Reno 15 5G (6), Realme 16 5G (1), Realme C100i (7), Samsung A57 (3), Samsung S24 Ultra (7), Samsung S26 (6), Vivo Y05 (5), Vivo Y11d (5), Vivo Y31d (5). PROD stores **943** specification rows in 10 sections (Display, Performance, Software, Camera, Battery, Connectivity, Build, Audio, Security, Other); about 33 distinct labels in use (most common: Battery Capacity, Refresh Rate, Screen Size, Main Camera, Wired Charging, Protection, Chipset, UI, Display Type, Front Camera).
- **Images:** **17 drafts have no images** (exactly the drafts). **267 existing images** on the 82 published phones (2–5 each; every published phone has a valid primary), all under Cloudinary `isolutions-production/products`, formats jpg 211 / png 53 / webp 3, widths 160–3000 px. 75 multi-colour phones, **0 colour-linked images** (`product_media_variant_assignments` unused).
- **The 17 new draft phones (0 specs, 0 images):** Infinix Note 60 · itel A100c SE · Motorola Edge 50 Ultra · Motorola Edge 70 · Motorola Razr 50 · Realme C75x · Realme Note 80 · Samsung S26 FE · Tecno Spark 40 Pro Plus · Tecno Spark 50 Pro · VgoTel New 16 Pro · VgoTel New 17 · VgoTel ONYX2 · Xiaomi Note 13 Pro · ZTE A35e · ZTE A36 · ZTE Focus Pro 5G.

### C. Existing spec + media mechanics (inspected)

- **Specs table** `product_specifications(product_id, specification_group, label, value, sort_order)`, `UNIQUE NULLS NOT DISTINCT (product_id, specification_group, label)`, non-blank label/value. Existing review/apply tool (`specificationReview.ts`, `specificationApply.ts`, `SpecificationMigration.tsx`) was built for the Shopify-sourced 82-title batch, PROD-only, and can create **and update**; the new flow must be create-only.
- **Media:** `product_media` (cloudinary ids, secure_url, width, height, bytes, format, is_primary, sort_order; one primary per product). Upload = Edge Function `cloudinary-upload-signature` (Admin-only, secret never in browser) → browser posts to Cloudinary; `uploadToCloudinary(source: Blob | string)` already accepts a **remote URL**, so Cloudinary can fetch an official image server-side (no local download). Bulk Product Images (`bulkImageUpload.ts`) has modes `new` / `add` / `add_make_primary`, environment target, PRODUCTION confirmation and read-back verification. Colour linking via RPC `set_product_media_color_assignment`.
- **Publish-without-image protection already exists:** `validate_product_for_publication` (enforced by trigger `products_enforce_publication`) requires a primary `product_media` row with Cloudinary id, secure_url, width, height and bytes. Drafts cannot be published without a valid primary image; no change needed.

### D. Official-source feasibility (read-only web check, ~60 requests, robots honoured, no CAPTCHA/login bypass, no third-party evidence)

| Brand | Specs | Images | Notes |
|---|---|---|---|
| Samsung | Automatic (PK per-SKU product page has the full spec table; `/specs/` pages are JS-filled) | Automatic, per colour (JSON-LD, Scene7 per SKU) | Product URL contains the SKU — must be confirmed once. No IP/fingerprint fields. S26 page is combined S26/S26+ (ambiguous). |
| Oppo | Automatic (PK, server-rendered table, model code CPH####) | Manual (combined two-colour image) | Region differences (e.g. Reno16 F battery/charging) → use PK page |
| Vivo | Automatic (PK, excellent table incl. IP, fingerprint) | Manual (hashed names) | |
| Tecno | Automatic (`/pak/` tech-specs pages) | Automatic, one image per colour | "Go 3" is probably "SPARK Go 3" (naming flag) |
| Realme | Automatic, brand reader (PK, server-rendered) | Manual | Slugs irregular (`realme-note80`) |
| Honor | Automatic, brand reader (values in `data-value`) | Manual (X5c Plus page shows X5c image) | X5c only on global site; T10 is "HONOR CHOICE T10" (naming flag) |
| Motorola | Automatic, brand reader (embedded JSON) — URLs need manual pinning | Automatic, colour mapping manual | No PK site; specs differ by region |
| Xiaomi | Needs Attention by default (fragile embedded JSON) | Manual | "Note 13 Pro" = "Redmi Note 13 Pro" (PK page is 4G); Redmi 15 PK page is 4G — 4G vs 5G must be confirmed |
| itel | Automatic, global data only | Manual (press room exists) | PK site does not resolve; **A100c SE: no official page** (only A100C) |
| VgoTel | Automatic via the store's own product data | Automatic, one image per colour | **Source unconfirmed / Needs Attention:** vgotel.com is a Shopify store mentioning "SSH Telecom" warranty — may be a distributor, Owner must confirm it counts as official |
| Infinix | Manual (pages empty without a browser) | Manual | |
| ZTE | Manual (site unreachable from this network) | Manual | **A36: no consumer product page**; Focus Pro 5G is "nubia Focus Pro 5G" |
| Nothing | Automatic, brand reader (domain only assessed) | Automatic, per colour | |

Rough outcome for the 23 no-spec phones: ~13 automatable (S26 FE, A37, Spark 40 Pro Plus, Spark 50 Pro, C75x, Note 80, X5c+, Reno 16f 5G, 3 Motorola with region flags, 3 VgoTel if the source is approved); ~6 manual decision (Note 13 Pro, Redmi 15, Go 3, X5c, Note 60, ZTE A35e); ~2 no official source (itel A100c SE, ZTE A36); ZTE Focus Pro 5G depends on reaching the ZTE site.

**Rights:** every manufacturer site shows "All rights reserved" and none grants reuse of images or spec text. **Manufacturer image/spec reuse rights are NOT assumed** — Owner decision or written brand/distributor permission required before automating reuse.

### E. Proposed combined Specifications + Images architecture (NOT built)

Hard rules: **no guessing, no AI-generated specs, no paid API, no inferred values, no "similar model" data, exact model match only**; no saved spec or image without source evidence; uncertain or conflicting = Needs Attention / blank; existing approved specs and existing images are never overwritten; products, variants, prices, stock, URLs, SKUs and publication data untouched; Stock Update flow not touched.

1. **Source pinning (Owner-confirmed, once per phone):** official model name, exact official URL, region (PK preferred), and model code where the page shows one (Samsung SM-…, Oppo CPH…). **Ambiguous model names require manual confirmation** (Redmi naming, 4G vs 5G, Spark Go 3, Honor Choice T10, combined S26/S26+ page). No fuzzy matching.
2. **Fetcher:** allow-listed manufacturer domains only, robots.txt honoured, ~1 request per 2 s, no login/challenge bypass; each fetch kept as a dated, hashed snapshot. Start as a local tool that produces a review file (no new server infrastructure).
3. **Per-brand extractors** → fixed label dictionary mapping official labels to our Section/Label; unknown labels dropped, never guessed; values normalised only in format (e.g. "5,000mAh" → "5000 mAh") with the verbatim source snippet kept. RAM/storage stay on variants, not specs.
4. **Spec categories:** Ready to Apply (exact page, clear value, label missing on the phone) · Already Present (same value stored) · Conflict (different approved value stored — shown, never overwritten) · Needs Attention (ambiguous name, combined page, several values, non-PK page for region-sensitive fields such as battery/charging/storage, unclear parse) · No Official Source.
5. **Review + apply:** a new admin "Official Specs & Images" page with evidence links and Owner approval. **Create-only spec apply** reusing the existing gated spec path (environment pair, approved-row fingerprint, typed confirmation, read-back proving products/variants/prices/stock/media/publication unchanged) — never update, never delete.
6. **Images:** candidates (official URL, size, colour) previewed directly from the official source; Owner picks the primary and gallery and links colours. Upload **"add" mode only** (existing images never touched) via the signed Cloudinary path fetching the official URL. Primary = front render of the first available colour; gallery = other colours' fronts, then back/side, each colour-linked. Minimum 800 px; Owner visual approval required (watermarks and lifestyle composites cannot be detected reliably); a combined multi-colour image is never the primary unless the Owner accepts it. No retailer, watermarked, AI-generated or guessed images.
7. **Evidence/source tracking proposal:** one small append-only evidence table (source URL, fetched at, content hash, snippet, approved by, approved at) per saved spec row or image — requires a migration and Owner approval; without it, evidence lives only in an exported file.
8. **Publishing:** no change needed — the database already blocks publishing without a valid primary image; drafts stay drafts until the Owner publishes.

**Suggested build order:** (1) Owner decisions: reuse rights, VgoTel as a source, official names/URLs for flagged phones → (2) evidence table migration → (3) fetcher + first extractors: Samsung, Oppo, Vivo, Tecno, Realme, Honor, VgoTel → (4) review page → (5) create-only spec apply → (6) image upload by official URL. Then Motorola, Xiaomi, itel; Infinix and ZTE stay manual.

---

## 2026-10-14 — Android Stock Update simplified: Android-only, latest list = website availability (uncommitted; Update Website STILL DISABLED)

> **No PROD write, no DEV write, no import, no product/media/specification change, no commit/push/deploy.** `Update Website` is disabled (`<button … disabled title=…>`). The page still only READS brands / products / variants / media counts / spec counts / stock.

- **Owner flow (one page, 4 steps):** 1 **Paste List** → **Check List** (reads the list, reads the current website data and compares — ONE click; the old Parse + Compare pair is gone) → 2 **Review Changes** (summary cards + tabs) → 3 **Update Website** (disabled). Page title "Android Stock Update", helper "Paste the latest Android stock list. We’ll check what changed before updating the website." Route unchanged: Admin → Stock Update (`/admin/stock-update`).
- **Android only.** Website side: `isAndroidCatalogProduct` (stockListDelta.ts) = category `mobile-phones` (slug or name), brand present and not Apple / Nokia / HMD, title not matching `iphone` — the same rule the Android warranty backfill used. iPhones, tablets, feature phones and accessories on the website are never matched and never hidden. List side: `rowCategory` now returns `iphone` for Apple-brand / iPhone rows; every non-`smartphone` row is listed under **Not Android Phones** (information only; never compared, never applied) together with gift-box lines. Those product types get their own flows later.
- **Latest list = truth for Android visibility (hide, never delete):** variant absent from the list → `hide_variant` (`product_variants.is_active = false`); whole phone absent → `hide_product` (= `is_active = false` on each currently visible variant; the `products` row, `publication_status`, `published_at`, slug/URL, media and specifications are untouched — `search_public_catalog` and the public RLS both require an active variant, so the phone disappears from listings and from its own page). Hidden item back in a later list → `show_variant` (`is_active = true`, same variant row, same SKU) — shown in **Back On Website** (card/tab only when > 0). Already hidden and still absent → no action ("Already hidden — stays hidden"). A phone with a **Needs Attention** row keeps everything visible ("held") until the Owner fixes that row. Draft (never published) phones: nothing is hidden or shown; a note says it still needs an image and publishing. `PLAN_OPERATIONS` = update_price · create_variant · create_product · show_variant · hide_variant · hide_product — **no delete / archive / unpublish operation exists.**
- **Why `is_active` and not `publication_status`:** it is the existing admin mechanism ("Hidden from the store" in the product editor), reversible without re-running publication validation, keeps `published_at` (storefront ordering) and never writes the `products` row. Archiving / drafting was rejected: the trigger nulls `published_at` and re-publishing re-runs the validator.
- **Simple wording lives in `src/lib/stockUpdateWording.ts`:** KIND_LABEL unchanged→**Same**, price_change→**Price Changed**, new_variant→**New Variants**, new_product→**New Phones**, ambiguous→**Needs Attention**, blocked→**Not Android Phones**; HIDE_LABEL **Will Be Hidden**; SHOW_AGAIN_LABEL **Back On Website**. `explainReason` turns parser reasons into sentences ("We couldn't understand this color", "Please confirm the RAM (the list shows extended RAM)", "5G looks like part of the phone name", "Please check this line — …"). Fix buttons: **Use this color** · **Change color** · **Use 3GB RAM** · **Add 5G to phone name** · **Skip** · **Undo**. Internal kind names (`ambiguous`, `blocked`, delta, plan …) stay in code only. Engine notes were rewritten in plain words ("Matched to “X” on the website", "Not the same as: …", "Currently hidden on the website — it will be shown again").
- **Safety guard:** Check List refuses a list with 0 readable rows (an empty list would otherwise plan to hide every Android phone).
- **Selection:** price changes, new variants, returning variants and hides of visible items are ticked by default; new phones only when complete. Hide ticks are overrides keyed `hide:<missing id>` in the same draft `selectionOverrides`. **Draft persistence unchanged** (`isolutions.stock-update.draft.v1`, autosave, fingerprint, gated untouched-tab rule): restored text, fixes and ticks come back ("Your list is back"), nothing is auto-parsed any more, and the Owner must click Check List again (`comparisonAuthorizesApply` is still the only gate). "Clear Draft" is now **Clear List** (same two-step confirm).
- **Preserved by every planned operation:** product ids / slugs / URLs, SKUs, images, specification rows, PTA / condition, publication state, stock. A price update writes `product_variants.price_minor` only; hide/show write `product_variants.is_active` only. `PRESERVED_GUARANTEES` says so on the page ("Nothing is ever deleted…").
- **Code:** `src/lib/stockListDelta.ts` (engine: Android filter, hide/show/held planning, plain notes), `src/lib/stockUpdateWording.ts` (new), `src/lib/stockListDeltaDb.ts` (+ `categorySlug` in the read-only snapshot), `src/admin/StockListUpdate.tsx` (rewritten 3-step page), `src/admin/admin.css` (`.stock-step*`, `.stock-muted`, `.stock-warning`), tests `scripts/stockListDelta.test.mjs` (rewritten), `scripts/stockUpdateWording.test.mjs` (new: label mapping, explanations, forbidden-word scan over wording + engine notes + the page's JSX text/attributes, old buttons gone), `scripts/stockListDraft.test.mjs` (wording assertions updated).
- **Results:** `npm test` 717/717 pass (was 702) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing warning in StorefrontApp.tsx) · `npm run build:dev` OK · `npm run build:prod` OK (both show rolldown's pre-existing "direct eval" help note from a dependency). Stock tests: stockListDelta 31, stockUpdateWording 4, stockListDraft 31.
- **Visual check:** real component in a temporary Vite harness (`vite.harness.config.ts` + `harness/`, deleted afterwards) with Supabase and the catalog adapter stubbed, desktop 1280 px and 390 px: four-step page; cards/tabs; Needs Attention fixes re-classify rows live (Wood → Same, ZTE "5g black/brown" → both colours Price Changed, 3+5 → Same); Will Be Hidden lists whole phones and single variants with the "held" reason for a phone with an open attention row; Back On Website row for a hidden variant that returned; Not Android Phones lists iPhone / tablet / Nokia / gift box; refresh restores the list, 3 fixes and 1 untick and shows no results until Check List; Clear List two-step confirm resets the page; no page-level horizontal overflow at 390 px (tables scroll inside); the rendered page contains none of Delta / Ambiguous / Blocked / Apply Plan / Fingerprint / Source Resolution / Classification / Catalog Snapshot / Owner Decisions.
- **Known behaviour to tell the Owner:** on a line like `Focus Pro 8/256 5g black/brown`, the Brown row shows as a New Phone ("ZTE Focus Pro", note "Different from the existing: ZTE Focus Pro 5G") until **Add 5G to phone name** is clicked on the Black row; then both colours re-classify. Phones with an open attention row are never hidden.
- **Still separate / unauthorised:** the actual Update Website write (must be gated like the specification apply: matching PROD/DEV mode + project, a stamp from a live Check of exactly this text + fixes, typed confirmation; hide/show = `product_variants.update({ is_active })` only, price = `price_minor` only), iPhone / used iPhone / box-pack iPhone, feature phone, tablet and accessory stock flows.
- **Owner next step:** review on localhost (`npm run dev` → Admin → Stock Update); approve the commit; approve the write phase separately.

---

## 2026-10-13 (later) — Stock Update draft persistence + ambiguity-resolution model (uncommitted; Apply STILL DISABLED)

> **No PROD write, no DEV write, no import, no product/media/specification change, no commit/push/deploy.** `Apply Selected Changes` remains disabled. Refreshing `/admin/stock-update` no longer wipes the Owner's work.

- **Code:** `src/lib/stockListDraft.ts` (pure: storage, validation, row keys, resolutions, stale-comparison stamp), `src/admin/StockListUpdate.tsx` (autosave/restore/Clear Draft/resolver UI), CSS appended to `admin.css`, tests `scripts/stockListDraft.test.mjs` (22).
- **Storage:** `localStorage` key **`isolutions.stock-update.draft.v1`**, schema `version: 1`. Browser-local only (not synced between devices). Autosave is debounced 400 ms and also flushed on `pagehide`/unmount; it is gated so an *untouched* tab never writes or deletes (opening/closing a blank Stock Update tab cannot erase a draft saved elsewhere). Multi-tab = last writer wins.
- **Persisted:** raw list text (typed/pasted, or CSV/XLSX/TXT converted to text), file name, `wasParsed`, `lastComparedAt` (informational only), Owner **resolutions**, Owner **checkbox overrides**, `savedAt`, `sourceFingerprint` (FNV-1a of the text; mismatch on load = damaged → discarded). **Never persisted:** catalog snapshot, delta, apply plan, any "comparison current/authorised" flag, credentials, tokens, Supabase data.
- **Restore rules:** `loadDraft` never throws. Corrupt JSON, wrong/old/new `version`, bad fingerprint or bad shape → key removed, page opens empty with a notice. Individually malformed resolutions/overrides are dropped, valid ones kept. A valid draft shows **"Draft restored"** (saved time) and restores text, decisions and checkbox choices. If the draft had been parsed it is **re-parsed automatically** (read-only brand lookup); the Owner must still click **Compare With Catalog** — the comparison is never restored or auto-run.
- **Stale-comparison safety:** a `ComparisonStamp` (text fingerprint + decisions fingerprint + time) exists **only in React memory**, created by a live Compare in this page session. `comparisonAuthorizesApply(stamp, text, resolutions)` is the single gate a future Apply must use: false after any reload (no stamp), false after any later text or decision change (UI shows "click Compare again before any future Apply"). Re-classification after a resolution runs live against the in-memory catalog from the last Compare, but does not renew the stamp.
- **Clear Draft:** inline two-step confirm ("Yes, clear draft" / "Keep draft"); removes the stored key and resets text, parse, comparison, decisions and checkbox choices. Touches no database data. `clearDraftAfterVerifiedApply(storage, {written, readBackVerified})` is ready for the future Apply phase and clears only when **both** are true.
- **Checkbox model:** selection = default selection (engine) + Owner **overrides** keyed by a content-based **row key** (`hash(sourceLine):colour:occurrence`, no line numbers/delta ids), so choices survive re-parse and line shifts.
- **Ambiguity-resolution model** (`Resolution`, keyed by row key, persisted with `label`/`sourceLine`/`decidedAt`): `accept_color_as_entered` (Wood), `replace_color {color}` (i.blue → Owner value, normalised), `set_physical_ram {ramGb}` (3+5→3, 4+4→4, 4+8→4; first term; ≤64), `move_token_to_model {token}` (`5g Black/Brown` → model `Focus Pro 5G`, colours Black / Brown; applies to every colour of that source line, rebuilds title/slug), `skip_row` (row removed, listed as "Skipped by Owner" under Blocked exclusions). `applyResolutions(parsed, resolutions)` is pure; a decision whose condition no longer holds (list edited) is **not forced** and is reported as "not applied". Resolver UI is live in the **Ambiguous** tab (Resolve column) with an **Owner decisions** panel (Undo restores the row). Resolved rows leave Ambiguous and are re-classified into Price change / New variant / New product / Blocked / still Ambiguous.
- **Visual check:** the real component was exercised in a temporary harness with Supabase stubbed (admin login not used; harness deleted). Desktop + 390 px: restored banner, Clear Draft, resolver and decisions panel usable, no page-level horizontal overflow (tables scroll inside their container). Refresh simulation: paste → Parse → Compare → resolutions + a checkbox → refresh → text, 4 decisions and the checkbox restored, **no cards/tabs until Compare is clicked again**, Apply disabled throughout. Not yet checked against the real DEV/PROD backend by the Owner.
- **Owner next step:** deploy only on explicit approval; then on PROD paste the list, Parse, Compare, resolve the 9 Ambiguous rows, refresh to confirm they persist.

---

## 2026-10-13 — Permanent Admin "Stock List Update" workflow built (preview + apply PLAN only; Apply NOT implemented, uncommitted)

> **No database write has occurred — not in PROD, not in DEV.** The tool is read-only: it reads brands/products/variants/media/spec counts/stock and computes a delta. No import, no commit, no push, no deploy. The "Apply Selected Changes" button is intentionally **disabled** until a separately approved Apply phase.

- **Shopify is no longer the recurring stock source.** The recurring workflow is: Stock List -> Parse -> Validate -> Compare -> Delta Preview -> Owner Approval -> Apply Selected Changes. Shopify exports stay reference-only (legacy images/descriptions).
- **Where:** Admin -> **Stock Update** (`/admin/stock-update`). Code: `src/lib/stockListDelta.ts` (pure parser wrapper, delta engine, selection model, apply-plan generator), `src/lib/stockListDeltaDb.ts` (read-only selects), `src/admin/StockListUpdate.tsx` (UI), tests `scripts/stockListDelta.test.mjs`.
- **Parser rules (one parser, not two):** reuses the existing `normalizeStockLines` (catalogSheet.ts): brand heading lines, `model RAM/Storage colour/colour @ price`, one variant per colour, per-colour prices kept, RAM/storage 4/64 .. 16/1Tb (1TB -> "1 TB"), canonical model casing (`A7pro` -> `A7 Pro`, `S26FE` -> `S26 FE`), duplicates and conflicting duplicates flagged, unrecognised colours / missing price flagged, nothing invented. CSV/XLSX are converted to the same raw text (`tableToStockText`; header columns Brand/Model/RAM/Storage/Color/Price used when present, otherwise each row is one line).
- **Category exceptions (never part of the smartphone delta, never applied):** Tablet (e.g. Xiaomi Pad), Accessory / gift box (listed as excluded lines), Feature phone (Nokia / HMD brands or no RAM/storage), other product types (watch/laptop), unknown category. All reported under **Blocked** and need an Owner category decision.
- **Identity rules:** product = brand + model compared case/space/punctuation-insensitively with `+` = `plus` (`X5c plus` == `X5c+`), accepted only when exactly one existing product matches; different models are never merged (Edge 70 vs Edge 70 Fusion; the near-name is shown as a note). Variant = RAM + Storage + Colour (+ PTA/Condition/Grade/Battery/Cycles only when the list states them; blank list facts match anything, the importer's rule). More than one match -> Ambiguous.
- **Delta classes:** Unchanged · Price change (current/new/difference) · New variant (existing product, new RAM/storage/colour) · New product (grouped; shows what is still required: SKU assigned on import MB###, image, PTA/condition defaults, stock default 10, optional specs, publication validation) · Ambiguous (held, not selectable; shows what it would otherwise be) · Blocked. **Missing from list** = existing products/variants absent from the list: review only, never selectable, never hidden/deleted/unpublished. A new price at/above an existing compare-at price is held (DB rule `compare_at > price`).
- **Selection defaults:** safe price changes and safe new variants selected; new products selected only when RAM/storage/colour/price are complete; missing/ambiguous/blocked/unchanged are never selectable.
- **Preservation guarantees (in the plan):** product IDs/slugs/URLs, SKUs of existing variants, images/media, specification rows, PTA/condition, publication state and existing stock of every matched product are untouched. A price update writes `product_variants.price_minor` only.
- **What Apply will eventually write (not built):** price_change -> `product_variants.price_minor` only; new_variant -> one `product_variants` row (server-assigned SKU, inherits product PTA/condition/warranty/delivery) + opening stock movement; new_product -> draft `products` row + variants + opening stock (images/validation/publish remain separate steps). Missing items: no action. It must be gated like the specification Apply (matching PROD/DEV mode + project, fingerprint of the previewed selection, typed confirmation).
- **Owner next step:** open Admin -> Stock Update, paste the current Android/mobile list, Parse, Compare, review the tabs. The real current list was NOT available to the build, so no real comparison was run.

---

## 2026-10-12 (newest) — Safe PROD specification apply path built (preview + gated apply; NOT executed, uncommitted)

> **No specification DB write has occurred — not in PROD, not in DEV.** No insert/update, no product/variant/media/commercial/publication change, no deploy, no commit, no push. PROD was only read (one `begin transaction read only … rollback` SQL snapshot). The Owner has not yet clicked Apply.

- **Reused storage (no second system):** `public.product_specifications (product_id, specification_group, label, value, sort_order)`, `unique nulls not distinct (product_id, specification_group, label)`, RLS = catalog admins insert/update/delete. Mapping = the importer's: Product Key = product slug, **Section → specification_group**, Specification Name → label. The Android Bulk Import RPC is NOT reused (it replaces whole products); the apply uses the same table with direct admin-RLS writes, like the other bulk tools (commercial defaults, publish).
- **New code:** `src/lib/specificationApply.ts` (pure: `selectApprovedRows`, `planSpecificationApply`/`planProduct`, `approvedFingerprint`, `specApplyBlocker`, confirmation phrase, `verifySpecificationWrite`, `runSpecificationApply`), `src/lib/specificationApplyDb.ts` (adapters: reads + `insert` rows + `update({ value })` on product_specifications ONLY), UI in `src/admin/SpecificationMigration.tsx`, tests `scripts/specificationApply.test.mjs` (13). Two old source-scan assertions that required the Apply button to be permanently `disabled` were changed to require the new gate (`disabled={Boolean(applyBlocker)}`).
- **UI:** `Preview approved specification apply (N)` (read-only) → cards Approved specs ready / Products affected / Create / Update / Unchanged / Blocked (+ excluded counts, duplicates, mapping failures, invalid rows, first blocked reasons). `Apply approved specifications` is enabled only when: preview done · Blocked = 0 · build mode and Supabase project are the matching **PRODUCTION** pair · the approved-row fingerprint equals the one previewed (any approve/reject/edit/resolve/skip after the preview makes it stale) · at least one Create/Update. Click → PRODUCTION dialog → type `APPLY <creates+updates> SPECS` → write.
- **What is eligible:** only rows with review status **Approved**, from the source currently chosen for the product (`usable`). Review, Conflict, Rejected, Proposed and skipped/unresolved-source rows are never considered. Each row needs: exactly one catalog product with that slug (judged against the WHOLE catalog) whose id equals the row's, product in the 82-title Android batch, Section ∈ the 10 approved sections, non-empty name (≤120) / value (≤600), no control characters, no duplicate Product+Section+Name (any duplicate → Blocked).
- **Write design:** per product, in order: re-read the product's specs and re-plan (changed since preview → that product is Blocked, nothing written) → snapshot product row + variants/media/stock → ONE `insert` for all its Create rows (atomic: a failure creates none of them) → one `update({value})` per Update row (individual failures reported per row) → read back everything. **Verified only if:** every written row reads back with the exact group/label/value, no row was deleted or added unexpectedly, unrelated specification rows are identical, the product row is identical (including `updated_at`), and variants/prices/SKUs/PTA/condition/stock/media are identical. New rows get `sort_order` after the product's existing rows (section order, then name). Nothing is ever deleted or upserted; a stored row that differs from an approved row only by letter case is Blocked, not overwritten. A failure on one product never stops the others; the result lists failed/blocked products and failed rows individually.
- **EXACT PROD preview (read-only, rebuilt from the real export: 4 conflict sources resolved, honor-x5c skipped, 917 High + 26 safe Review approved, Tecno Camon 50 Ultra Protection = `IP68, IP69, IP69K`):** approved rows detected **943** · products receiving specs **76** · **Create 943 · Update 0 · Unchanged 0 · Blocked 0** · duplicates 0 · product-mapping failures 0 · invalid/empty rows 0 · PROD currently stores 0 specification rows (all products). Excluded: **21 Review, 10 Conflict**, 0 Rejected/Proposed; the skipped Honor X5c source contributes **0** rows (and 0 approved rows come from any honor-x5c handle). Rows by section: Display 246, Camera 158, Battery 149, Connectivity 101, Software 82, Build 75, Performance 53, Security 49, Audio 22, Other 8 (1–23 rows per product). Fingerprint `943:d7750acf1eb6d4f2`. Products with NO approved spec (6): Honor X5c, Honor X5c+, Oppo Reno 16f 5G, Samsung A37, Tecno Go 3, Xiaomi Redmi 15 — they stay without specifications.
- **Android completion status:** 82 products / 262 variants imported, all 82 published, 267 images verified, PTA Approved + Brand New applied. Specifications: 943 approved rows ready; **0 stored**. Still open: 21 Review + 10 Conflict rows, the skipped Honor X5c/X5c+ source, the 6 products above, Oppo Reno 16f 5G and Tecno Go 3 (no Shopify source).
- **Caveat the Owner must respect:** the review state lives only in the browser tab. Apply must be run from the SAME tab/session that holds the 943 approved rows (reloading the Shopify export and re-approving reproduces the same fingerprint only if the same decisions are made). Previewing again right before Apply is required anyway.
- **Exact next Owner step (after Owner approval to commit + deploy):** open the tool on PROD → load the export → resolve/skip sources as before → Approve all high-confidence → Approve safe review specs → `Preview approved specification apply` (expect Approved 943 · Products 76 · Create 943 · Update 0 · Unchanged 0 · Blocked 0) → `Apply approved specifications` → type `APPLY 943 SPECS`.

---

## 2026-10-11 (newest) — "Approve safe review specs" (deterministic Review classifier) added (uncommitted)

> Review state only. **No DB write (DEV/PROD), no specification insert, Apply still disabled, no media/product change, no deploy, no commit, no push.** The 917 approved High rows and the 10 Conflict rows are never touched. Extraction rules unchanged.

- **Why these rows are Review, not High:** the extractor marks a row Review when the sentence has hedged/variant wording ("around", "version", "variant"…), several values in one sentence, a chipset name ending in Pro/Plus/Max/Ultra, a camera chain, or the value only comes from a generic metafield. Many are perfectly factual (e.g. "IP68 & IP69"), a few are not (Samsung A37/A57 pre-launch articles).
- **New:** `src/lib/specificationReviewSafety.ts` (`classifyReviewProposal`, `approveSafeReviewSpecs`, `otherProductNamed`) and, in the tool, `Approve safe review specs (N)` (N = what the classifier calls safe), a result panel (Safe Review specs approved · Review specs still unresolved · Conflict specs untouched · rows skipped, with counts per reason) and a per-row badge on every Review row: "Safe to approve" or "Manual: <reason>" (hover for detail).
- **A Review row is auto-approved only if ALL hold:** status Proposed, confidence Review, not a Conflict, source resolved (skipped/unresolved sources have no rows), value comes from a Body-HTML sentence (not a generic metafield), the evidence names no other product (a different known brand directly followed by a phone model word, e.g. "CMF Phone 2 Pro"), no speculative/forward-looking wording in the evidence (expect/expected, likely, anticipated, rumour, reportedly, probably, might, may, could, upcoming, leaked, "will launch/feature…"), no alternatives (value with " / " or an "or" between the values in the evidence), no 4G/5G version/variant mix-up, no hedge ("around", "approximately", "typically", "depending on…") attached to the proposed number, the source description does not itself name another product (contamination) and is not forward-looking throughout (≥ 3 speculative sentences), and no Section + Name already approved for the product.
- **Reason categories:** Speculative evidence · Multiple possible values · Different product named in evidence · Variant ambiguity · Source contamination · Manual review required (metafield-only / non-Review).
- **Real export (Owner's state: 82 targeted, 79 sources, 917 High approved, 47 Review, 10 Conflict; Honor `honor-x5c` left unresolved; conflicts resolved with `nothing-phone-3a-pro`, `tecno-spark-51`, `realme-15-pro-5g`, `samsung-s23-ultra`):** 47 Review rows → **26 safe, 21 manual** — exactly the Owner's classification (0 mismatches). Safe: Honor X6c Chipset; Infinix GT 50 Pro Wired 45W + Wireless 30W; Motorola Edge 70 Fusion Protection; Nothing Phone 1 Network; Nothing Phone 2A Chipset; Nothing Phone 3A Lite Wired 33W + Network + Chipset; Nothing Phone 3A Pro Network; Oppo A6 Protection; Oppo A6s Protection + Network; Oppo A6s Pro Chipset; Oppo Reno 15 Pro 5G Protection + SIM; Realme 15 Pro 5G Display Type + Screen Size; Samsung A07 Expandable Storage; Samsung Fold 8 Ultra Rear Camera Setup; Tecno Camon 50 Ultra Protection; Vivo V70 FE / X300 FE / Y500 Protection; Xiaomi 17T Chipset; Xiaomi Note 15 Expandable Storage. Manual (21): Samsung A57 ×9 (8 Speculative evidence, Wired Charging "25W / 45W" = Multiple possible values); Samsung A37 ×8 (Speculative evidence); Samsung A07 Battery Capacity + Network (Variant ambiguity); Nothing Phone 2 Pro Chipset (Different product named — "CMF Phone 2 Pro") and Network (Source contamination). After the click: Approved 943, Review remaining 21, Conflict remaining 10, export would hold 943 rows.
- **Note for the Owner (not changed):** the Tecno Camon 50 Ultra Protection row is proposed as "IP68, IP69" but its evidence reads "IP68, IP69, & IP69K" — the extractor does not capture the "K". It is on the Owner's safe list so it is approved; edit that value (Owner Edit) if "IP69K" is wanted.
- **What remains manual:** the 21 rows above, the 10 Conflict rows, the unresolved Honor X5c/X5c+ source, Redmi 15 and Honor X5c (no stated specs), Oppo Reno 16f 5G and Tecno Go 3 (no Shopify source).
- **Checks:** `npm test` **619 / 619** · `tsc -b` clean · lint 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK (`dist/` = DEV). New tests: `scripts/specificationReviewSafety.test.mjs` (11 tests incl. the real-export classification).
- **Exact next Owner click (after commit + deploy):** Needs Review → `Approve safe review specs (26)`, then handle the remaining 21 Review and 10 Conflict rows (or leave them unapproved), then export.

---

## 2026-10-11 (newest) — "Leave unresolved" source action + clearer bulk approval in the Specification Migration tool (uncommitted)

> Local review state only. **No DB write (DEV/PROD), no specification insert, no media change, no publish, no deploy, no commit, no push.** Extraction rules are unchanged.

- **Situation:** 82 targeted, 79 safely matched sources, 3 need review, 1 Multiple source left (`honor-x5c`, a combined Honor X5c 4/64 + Honor X5c+ 4/128 listing — it must not be force-matched to either product).
- **Root cause:** none found in the logic. Bulk approval (`approveAllHighConfidence`) never depended on other sources: on the real export with the same state (79 sources, Honor Multiple unresolved) the button was enabled and approved every High row, both in code and in a browser run of the real export. The button is only disabled when no High row is still waiting (e.g. all already approved), which looked like a dead button, and nothing on screen said what an unresolved source does.
- **Added:** `Leave unresolved` on Review/Conflict list entries and `Leave unresolved (skip source)` on Multiple entries (existing `skipSet`): the source is mapped to no product, excluded from extraction, can contribute no approvable/exportable row; a "Skipped sources" panel lists them with `Restore to the decision list`. The unresolved panel now says "N source(s) unresolved — it will be skipped. Safe specifications for resolved products can still be approved."
- **Bulk approval:** `Approve all high-confidence specs (N waiting)` is enabled whenever proposals exist, is independent of any source decision, approves only High / non-Conflict / non-Review / non-rejected rows with a unique Section + Name from Matched or Owner-Confirmed sources, and now reports what happened ("Approved N … X Review and Y Conflict rows stay manual … Z unresolved/skipped source(s) contribute no rows").
- **Summary cards:** Skipped / unresolved sources · Approved specs · Review specs remaining · Conflict specs remaining · Products with no approved specs (plus the existing ones). `reviewSummary` gained `reviewRemaining`, `conflictRemaining`, `skippedSources`, `productsWithNoApproved`, `highAwaitingApproval`.
- **Real export check (Honor X5c skipped, conflicts resolved with the first source of each):** 79 safe sources → 901 High approved, 46 Review and 10 Conflict remain, 76 products with approved specs, 6 without (Honor X5c, Honor X5c+, Xiaomi Redmi 15, Honor X5c and the products with no usable source); zero rows for `honor-x5c`. With the Owner's live conflict choices the High total is 917.
- **Checks:** `npm test` **608 / 608** · `tsc -b` clean · lint 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK (`dist/` = DEV). New file `scripts/specificationSkipSource.test.mjs` (6 tests incl. a real-export test).
- **Exact next Owner click:** (after this is committed and deployed) in the migration tool click `Leave unresolved (skip source)` on `honor-x5c`, then `Approve all high-confidence specs`; the Honor X5c / X5c+ specifications must be added by hand later.

---

## 2026-10-11 (newest) — Source-conflict comparator added to the Legacy Shopify Specification Migration tool (uncommitted)

> Local review state only. **No DB write (DEV/PROD), no specification insert, no media change, no publish, no deploy, no commit, no push.** Extraction rules are unchanged.

- **What:** `src/lib/specificationSourceConflicts.ts` (pure) + a "Source conflicts — N products" section in `SpecificationMigration.tsx` replacing the flat Conflict rows (Review and Multiple rows stay in the flat list). Conflict Handles are grouped per catalog product (N competing sources). Each source card shows Shopify title, Handle, Shopify status, image count, description length, a short preview, extracted spec counts (High / Review / Conflict) and key fields (chipset, display size, battery, charging, OS/UI, camera summary). Buttons: `Use this source` per source and `Use recommended source` per product (enabled only when the recommendation is safe). Choosing uses the existing `chooseSourceSet`: the chosen source becomes **Confirmed**, competitors **Not Used**, specs are extracted from it, "Need source review" drops, and the product is listed as "✓ Resolved". Nothing is auto-selected.
- **Recommendation rules (deterministic, no outside knowledge):** rank by (1) exact normalised Shopify title match to the target, (2) exact model-token match (brand ignored), (3) more directly supported extractable specs, (4) fewer internal spec conflicts, (5) fuller Body HTML, (6) more images. It is **safe** only when decided by a unique exact-title / model-token match, or when specs clearly win on a title tie (margin ≥ 5 and ≥ 30%, no more internal conflicts) AND the sources do not contradict each other on chipset, display size, battery or charging (different key facts can mean different devices). Otherwise the card says "No safe recommendation" with the best-ranked source and why, and the Use-recommended button is disabled.
- **Real comparison (current `products_export_1 (3).zip`, 82 PROD products, after confirming the 22 Review rows) — 4 conflict products / 9 Handles:**
  - **Nothing Phone 3A Pro** (3): `nothing-phone-3a-pro` "Nothing phone 3A pro" 17 High/1 Review/0 Conflict, 3 images, 2,268 chars; `nothing-phone-3a-pro-1` 5/0/0, 3 images, 1,723; `nothing-phone-3a-pro-2` 5/0/0, 2 images, 1,452. Recommended `nothing-phone-3a-pro` — titles tie, 18 specs vs 5; **safe**.
  - **Realme 15 Pro 5G** (2): `realme-15-pro-5g` (draft) 10/2/0, 4 images, 3,010 chars — Snapdragon 7 Gen 4, 6.8 in, 7000 mAh, 80W; `realme-15-pro-5g-1` (draft) 14/1/0, 2 images, 1,738 — MediaTek Dimensity 6080+, 6.6 in, 5000 mAh, 33W. Best-ranked `realme-15-pro-5g-1` (15 vs 12) but **no safe recommendation**: the two sources state different chipset, display, battery and charging (they may be different devices).
  - **Samsung S23 Ultra** (2): `samsung-s23-ultra` (active) 10/0/0, 4 images, 2,213 chars; `samsung-s23-ultra-1` (draft) 6/0/0, 5 images, 1,838, whose description starts "PTA Approved | A++ Condition | Physical SIM + eSIM" (looks like a used-device listing — Owner to judge). Best-ranked `samsung-s23-ultra` (10 vs 6) but **no safe recommendation** (margin too small).
  - **Tecno Spark 50** (2): `tecno-spark-51` (active) 17/0/0, 5 images, 2,933 chars; `tecno-spark-50` (draft) 9/0/0, 5 images, 2,564. Recommended `tecno-spark-51` — titles tie, 17 vs 9, no contradictions; **safe**.
  - So 2 of 4 have a safe recommendation (Nothing Phone 3A Pro, Tecno Spark 50); 2 need the Owner's own choice (Realme 15 Pro 5G, Samsung S23 Ultra).
- **Checks:** `npm test` **602 / 602** (+8 in `scripts/specificationConflicts.test.mjs`, incl. the real-export test that renders the four grouped decisions) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK · `dist/` = DEV build. Local DEV UI (mocked data): grouped card, recommendation shown, `Use recommended source` resolved only that product, "Need source review" dropped, no write requests.
- **Exact next Owner action:** open the Legacy Shopify Specification Migration section → Load & Extract → Confirm all review suggestions → in "Source conflicts — 4 products": Nothing Phone 3A Pro and Tecno Spark 50 → `Use recommended source` (or compare and pick); Realme 15 Pro 5G and Samsung S23 Ultra → read the two cards and click `Use this source` on the correct one. Then continue with Honor X5c+ (Multiple), approve High-confidence specs, review the rest and export. Commit/push of this change is separate.

---

## 2026-10-11 (newest) — Legacy Shopify Specification Migration tool IMPLEMENTED · review/export only · NO writes performed

> One-time tool. **No DB write (DEV or PROD), no specification insert, no media change, no publish, no deploy, no commit, no push.** The only database access was read-only selects (and read-only SQL against PROD/DEV for the counts below).

**Facts**
- The original Android master Excel is gone; the authoritative current import workbook `Downloads\iSolutions_Android_PROD_UPLOAD_READY_262.xlsx` (82 products / 262 variants) has an EMPTY `Specifications` sheet (0 rows). The 279-row master snapshot has no specification columns either.
- **PROD before migration: 0 `product_specifications` rows for all 82 Android products** (confirmed by a read-only query; DEV also 0 for its 81 matching titles).
- Shopify was used only as a ONE-TIME candidate source (`Downloads\products_export_1 (3).zip`: Body HTML + a few metafields). It is not part of any future routine workflow.

**What was added**
- `src/lib/productSpecificationExtraction.ts` — deterministic extractor: `htmlToText`, `extractSpecifications`, `parseShopifyDescriptions` (per-Handle Body HTML + metafield columns). Only values stated in the text are proposed; nothing is inferred from the model name or general knowledge; marketing prose is ignored. Every proposal has source type (Shopify Body HTML / Shopify Metafield), the Handle, an evidence snippet and a confidence (High = one clear statement; Review = several values in one sentence, hedged wording ("expect", "variant", "version"…), chipset names with a trailing Pro/Plus/Max, metafield-only values, camera chains). Identical repeats are de-duplicated (the more specific wording wins); different values in different sentences are a **Conflict** (no value chosen, both snippets kept). Normalisation is presentation only (5,000mAh → 5000 mAh, 6.67-inch → 6.67 inches, 120Hz, 33W; chipset names kept as written, a trailing "5G" is not part of a chipset name). A "5G" inside a model/chipset name, "4.5G", 2160Hz PWM, "Bluetooth 5.x", comparisons ("over standard 60Hz") and process nodes ("4nm") are not proposed as specs.
- Fields (sections Display, Performance, Software, Camera, Battery, Connectivity, Build, Audio, Security, Other): Screen Size, Display Type, Resolution, Refresh Rate, Peak Brightness (only if "peak"), Chipset, Operating System, UI, Main / Ultrawide / Telephoto / Macro / Front Camera (MP only when tied to its lens), Rear Camera Setup (Review), Battery Capacity, Wired / Wireless / Reverse Charging, Network, Wi-Fi, Bluetooth, NFC, GPS, USB Port, SIM, Dimensions, Weight, Protection (IP), Display Protection, Speakers, Audio Jack, Fingerprint Sensor, Face Unlock, Expandable Storage. RAM/storage are NOT duplicated (they are variants).
- `src/lib/specificationReview.ts` — review state (pure): approve / reject / restore, edit value (marked **Owner Edited**, original value + evidence kept, must be re-approved), resolve conflict (explicit Owner choice → approved, "Owner Resolved"), `approveAllHighConfidence` (High only; never Review or Conflict; optionally per product), duplicate Section+Name blocking, summary counts, `mergeSpecReviews` (keeps Owner decisions when re-extracting after source resolution), `approvedSpecificationRows` + `buildSpecificationsWorkbook`.
- `src/admin/SpecificationMigration.tsx` — Bulk Import page, section "Legacy Shopify Specification Migration" (labelled "Legacy Shopify source — one-time migration"). Choose Shopify ZIP/CSV → Load & Extract Specifications → resolve sources (Confirm all review suggestions / Confirm match / Use this source / choose product — existing matching logic, not weakened; only Matched or Owner-Confirmed sources are extracted) → review table (filters All / High / Needs Review / Conflict / Approved / Rejected / No Specs, search, group by product, per-product "Approve all High-confidence") → Export approved Specifications workbook. **"Apply approved specifications" is disabled in this task.** Shows the environment, stored spec rows (read-only select) and a would-insert preview.
- **Export format:** a NEW .xlsx with one sheet `Specifications` and exactly the importer's headers `Product Key | Section | Specification Name | Specification Value` (Product Key = product slug). It can be merged into the Android workbook later; the existing workbook is never overwritten. Approved rows are the new authoritative specification source after Shopify disappears.
- Future Android flow (Shopify not needed): Android Excel → delta compare against PROD → create/update variants → preserve media → local images only for new products → PTA Approved + Brand New → import/update the `Specifications` sheet → validate → publish ready products.

**Real coverage (current code, 82 PROD Android products vs `products_export_1 (3).zip`)**
- Matching (existing logic): 53 exact Matched · 22 Review (all 22 become usable after "Confirm all review suggestions", as in the image workflow) · 4 Conflict products · 1 Multiple · 3 no source.
- **After confirming the 22:** 75 products have a safely matched/confirmed source; 73 have ≥1 proposal; **2 have none (Xiaomi Redmi 15, Honor X5c — the Shopify text states no specification)**; 7 products need a source decision/have no source (Nothing Phone 3A Pro, Realme 15 Pro 5G, Samsung S23 Ultra, Tecno Spark 50 = Conflict; Honor X5c+ = Multiple; Oppo Reno 16f 5G, Tecno Go 3 = no Shopify source). Proposals: **917 total = 863 High · 44 Review · 10 Conflict**; per product min 1 / median 13 / max 23. Exact-matched-only (before confirming Review): 53 products, 51 with proposals, 617 High · 18 Review · 2 Conflict.
- Nothing was approved, rejected or written.

**Checks:** `npm test` **594 / 594** (+20 in `scripts/specificationExtraction.test.mjs`, incl. a real-export test skipped if the ZIP is absent) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK · `dist/` is the DEV build. Local DEV UI with mocked data: summary cards, bulk approval of High only, Conflict row with "Use …" choices, No Specs list, export button, Apply disabled, no non-GET request.

**Exact next Owner action:** (1) Commit/push this code (uncommitted) and open the Bulk Import page in the admin you use. (2) In "Legacy Shopify Specification Migration" choose `products_export_1 (3).zip` → Load & Extract → `Confirm all review suggestions` → resolve the 4 Conflict products and the Honor X5c+ source. (3) Review: `Approve all high-confidence specs`, then go through Needs Review and Conflict rows (edit/reject/resolve); add specs by hand later for Redmi 15, Honor X5c and the two products with no Shopify source. (4) `Export approved Specifications workbook` and send/keep the file. (5) Separately approve the actual bulk specification import (not built yet).

---

## 2026-10-11 (newest) — Bulk publish for the Android batch IMPLEMENTED · nothing published

> **No publish (DEV or PROD), no PROD/DEV write, no deploy, no commit, no push** while implementing. The PROD figures below come from a read-only query (`begin transaction read only … rollback`).

**Commercial defaults succeeded in PROD:** 82 products / 262 variants now PTA Approved + Brand New; the read-only publication check reported 82 checked, 82 fully ready, `variant_commercial_facts_unresolved` = 0, Samsung A07 valid with no blockers. Nothing was published by that workflow. PROD media (267 rows) is uploaded and verified.

**What was added (publish workflow)**
- `src/lib/bulkPublish.ts` (pure): `buildPublishPreview`, `publishConfirmationPhrase` / `publishConfirmationSatisfied`, `runBulkPublish`, `verifyPublish`. `src/lib/bulkPublishDb.ts`: Supabase adapters. `src/admin/AndroidBulkPublish.tsx`: section "Publish ready Android products" on the Bulk Import page, right under "Apply Android commercial defaults" (wired in `AdminApp.tsx`).
- **Targeting:** the same exact 82-title list (`androidImportBatch.ts`, via `selectAndroidBatch`). Apple products, accessories, unrelated products and duplicate-title products are never targeted; unresolvable ones are skipped and reported.
- **Existing mechanism reused (no weaker parallel validation):** the editor's "Validate & publish" = RPC `validate_product_for_publication(p_product_id)` → must return `is_valid` → `products.update({ publication_status: "published" })`; the database trigger `products_enforce_publication` re-validates and stamps `published_at`. The bulk adapter calls the identical RPC and sends ONLY `publication_status: "published"` (no flag columns such as is_featured/is_flash_sale).
- **Flow:** `Preview publication` (read-only: target / draft / already published / fully ready / blocked / skipped, with the exact blocker codes) → `Publish ready products` (disabled until a preview shows ready > 0 and the environment is valid) → confirmation → sequential run. Per product: re-read the product (already published → counted, not touched; not draft → skipped) → re-run the validator (blocked → not written, reported) → snapshot → publish → read back. A product is **Verified** only if publication_status = published, published_at is set, the product's other fields (title, slug, brand, category, defaults, flags…) are identical, and variants (price, compare-at, SKU, PTA, condition, RAM/storage/colour, delivery…), media count and stock ledger are unchanged. Statuses: Pending / Validating / Publishing / Verified / Blocked / Failed / Already published / Skipped. One failure never stops the batch; no false all-success message. Progress: "Product N of M: <title>"; the page is guarded with the existing unload guard while running.
- **Confirmation:** PRODUCTION shows the red banner, Supabase project, target / ready / already published / blocked / skipped, "This will publish products to the live storefront." and requires the exact phrase **`PUBLISH <ready count>`** (e.g. `PUBLISH 82`; derived from the live ready count). DEV needs only a plain confirmation.
- **Environment guard:** reuses `commercialWriteTarget` (exact pairing: DEV `acwatgxkcyrdxpcljxjb` ↔ development build, PROD `nlxfwppywxumymbjkvwt` ↔ production build). Unknown / mismatched / DEV-in-PROD / PROD-in-DEV publishes nothing (also re-checked inside the runner).

**PROD read-only preview (2026-10-11):** target products **82** · draft **82** · already published **0** · fully ready **82** · blocked **0** · skipped **0** · batch titles missing 0 · targets with Unknown PTA/Condition 0 · media rows 267. Samsung A07: valid, no blockers.

**Checks:** `npm test` **574 / 574** (+15 in `scripts/bulkPublish.test.mjs`: exact-batch targeting, Apple/unrelated excluded, blocked/already-published handling, changed-since-preview revalidation, real validator reused, failure isolation, read-back verification, exact typed phrase, environment mismatch, only publication state changes, commercial defaults never publish, A07 publishable after defaults, 82-ready fixture, progress + unload guard) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK · `dist/` left as the DEV build. Local DEV UI (mocked data): publish disabled before preview; preview showed ready/blocked/already published with the exact blocker; dialog had no typed field on DEV; only the validator RPC (a read) and selects were called.

**Exact next Owner action:** these changes are uncommitted and not deployed. (1) Commit/push, then open the PRODUCTION admin (PROD hosting deploy, or `npm run build:prod && npm run preview:prod`; each needs its own approval). (2) Bulk Import page → "Publish ready Android products" → `Preview publication`; expect 82 target / 82 draft / 82 ready / 0 blocked. (3) `Publish ready products`, type `PUBLISH 82`, confirm. (4) Check the result: 82 published + verified, 0 blocked, 0 failed. Publishing makes the products live on the storefront; it never re-runs any upload or commercial-default write.

---

## 2026-10-11 (newest) — Bulk commercial facts for the Android batch: IMPLEMENTED, PROD write NOT run

> **No DB write (DEV or PROD), no publish, no deploy, no commit, no push.** The PROD preview below is a read-only query (`begin transaction read only … rollback`). The PROD update is waiting for the Owner's explicit go-ahead.

**Business rule (do not re-ask per product):** every imported Android phone in this batch is **PTA Approved** and **Brand New (box pack)**.
- Canonical schema values (existing enums, nothing invented): `pta_status = 'approved'` (UI "PTA Approved"), `condition = 'brand_new'` (UI "Brand New"; this is the "New / Box Pack" state). Product-level mirrors: `products.default_pta_status = 'approved'`, `products.default_condition = 'brand_new'`.

**What was added**
- `src/lib/commercialDefaults.ts` (pure): canonical values, `commercialWriteTarget` (exact build-mode ↔ Supabase pairing, same rule as the image uploader: DEV `acwatgxkcyrdxpcljxjb`, PROD `nlxfwppywxumymbjkvwt`; unknown/mismatched blocked), `selectAndroidBatch`, `planCommercialDefaults` (dry run), `verifyCommercialUpdate`, `runCommercialDefaults` (product-by-product write loop). `src/lib/commercialDefaultsDb.ts`: the only Supabase adapters — two `update`s (variants: `pta_status` + `condition` only; products: `default_pta_status` + `default_condition` only) plus selects. `src/lib/androidImportBatch.ts`: the exact 82 imported Android titles.
- **Product editor** (`AdminCatalog.tsx`, Variants & Pricing tab): `Apply commercial defaults to all variants` — uses the product's Default PTA / Default condition (button disabled until both are set), confirmation "Apply to N variants? PTA … Condition …", then "Applied to N variants." after read-back verification. Per-product action may overwrite explicit values.
- **Batch action** (`AndroidCommercialDefaults.tsx`, shown under Bulk Import): `Preview (read-only)` → counts → `Apply Android commercial defaults` → confirmation (environment, project, target products/variants, PTA, Condition; PRODUCTION needs the typed word `PRODUCTION`) → progress → verified result → read-only publication check (`validate_product_for_publication` per target, nothing published, Samsung A07 shown explicitly).
- **Targeting (no provenance column exists):** products whose title exactly equals one of the 82 batch titles (case/space-insensitive) — never by brand/category alone. Ambiguous (duplicate-title), Apple-branded or non-`real` products are skipped. iPhones, accessories and every other product are never targeted.
- **Batch write policy:** fills Unknown → desired; a product with a variant that already carries a different explicit PTA/Condition, used-phone grade facts, or whose change would create two identical variants is SKIPPED and listed. Already-correct variants are never written.
- **Verification (per product, read-back):** variant count; PTA/Condition equal desired on targets and none Unknown; untargeted variants untouched; SKU, prices (incl. compare-at), RAM/storage/colour, carrier, delivery, warranty, SIM, used facts, active flag, sort order identical; media count unchanged; stock-ledger rows and sum unchanged; product defaults match. A product is "updated" only if every check passes; an interrupted/changed product is reported failed and the others continue. Each product's variants are re-read right before its write ("changed since preview" blocks it).
- Only `product_variants.pta_status/condition` and `products.default_pta_status/default_condition` are ever written. No price, stock, SKU, media, title, brand, category, delivery or publication write exists (source-scan tested).

**PROD read-only preview (2026-10-11, no writes):** target products **82** (all 82 batch titles found, 0 missing, 0 skipped) · target variants **262** (SKUs MB001–MB262, all active) · PTA Unknown **262** · Condition Unknown **262** · already correct **0** · variants to change **262** · product defaults to set **82** · conflicting explicit values **0** · used-phone grade facts **0** · identical-variant collisions **0** · products without variants **0** · existing media rows on targets **267** (will not change) · targets already published **0**.
- **Publication check (read-only, PROD, current state):** 82/82 products fail `validate_product_for_publication` ONLY with `variant_commercial_facts_unresolved` (media is already in place). **Samsung A07: `variant_commercial_facts_unresolved` is its only blocker**, so it should become valid after the update. Not yet run post-update.

**Checks:** `npm test` **559 / 559** (+11 in `scripts/commercialDefaults.test.mjs`) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing warning) · `build:dev` OK · `build:prod` OK · `dist/` left as the DEV build. Local DEV UI (mocked data): preview showed 3 products / 6 variants and excluded an Apple product; the confirmation listed environment/project/targets/PTA/Condition; no write requests were made.

**Exact next Owner action:** (1) open the PRODUCTION admin → Bulk Import page → `Apply Android commercial defaults` → `Preview (read-only)`; expect Target products 82 / variants 262 / will change 262. (2) Only if the counts match, click `Apply Android commercial defaults`, type `PRODUCTION`, confirm. (3) Check the result (82 products updated, 262 variants, 0 failed) and the publication check (`variant_commercial_facts_unresolved` should be 0; Samsung A07 valid). (4) Publishing stays a separate decision. Opening the PROD admin needs the new code deployed to PROD hosting or `npm run build:prod && npm run preview:prod` — both are separate approvals; the code in this section is uncommitted.

---

## 2026-10-11 — Pre-commit hardening applied (code ready for commit review)

> Small fixes from the final review. **No upload, no DEV/PROD write, no deploy, no commit, no push.** The verified Bulk Product Images workflow and the uploader/preflight logic are unchanged.

- **Stale Vite shadow files removed:** deleted the gitignored `vite.config.js` and `vite.config.d.ts` (Vite loads `.js` before `.ts`, so bare `vite`/`npx vite build`/`vite --mode production` bypassed every guard). New regression test `scripts/configShadow.test.mjs` fails if either file exists next to `vite.config.ts`. `vite.config.ts` itself is unchanged. If a tool ever regenerates them, delete them again.
- **beforeunload guard:** new `src/lib/unloadGuard.ts` (`installUnloadGuard`); `BulkProductImages.tsx` installs it only while `uploading` is true and removes it when the run ends (effect cleanup). Idle pages are never blocked. Tested: none when idle, one while active (calls `preventDefault` + `returnValue = ""`), removed afterwards, no stacking across runs. Upload execution is untouched.
- **Partial-retry warning (documentation + UI note):** if a product was partly saved, untick the images that were already saved before retrying; uploading a saved image again creates another Cloudinary asset and `product_media` row. There is no automatic de-duplication, no source hashing and no schema change. The upload result now shows this note whenever a product has saved images but is not Verified.
- **Two-tab warning (handoff only):** do NOT run the bulk uploader from more than one browser tab at the same time. The submit latch is per tab; there is no cross-tab locking (the per-product pre-write media re-read narrows, but does not close, the race).
- **Selection Summary wording:** "Selection is valid" → "Selection review is valid: N images for M products ready for preflight on <ENV>. The upload panel below is the final check." The upload panel (and preflight) remains the only write gate.
- **Checks:** `npm test` **548 / 548** (+3 in `configShadow.test.mjs`) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing `StorefrontApp.tsx` warning) · `build:dev` OK · `build:prod` OK · `dist/` left as the DEV build (`preview-dist.mjs development --check` OK). Environment-separation and serve-guard tests still pass; no `vite.config.js` / `vite.config.d.ts` present.
- **Status:** 36 uncommitted paths on `feature/checkout-orders-shipping` (HEAD `9e793c3`). Ready for commit review; commit/push/PROD-hosting deploy each still need the Owner's explicit go-ahead (a hosting deploy only exposes the Admin workflow and never re-runs media upload).

---

# 2026-10-10 — PROD BULK PRODUCT IMAGES COMPLETED

> **The PRODUCTION bulk image upload finished successfully and is verified. Do NOT upload these images again.** This section was recorded from the Owner's report; it only documents state — no upload, write, commit, push or deploy happened while updating it.

## Final PROD result
- Catalog products: **82** · products attempted **82** · **verified 82** · failed **0** · partial **0**
- Images uploaded **267** · images failed **0**
- UI final result: **`PROD upload verified`**
- All 82 selected PROD products passed post-write read-back verification.
- PROD catalog now has media for all 82 products involved in this import.

## PROD preparation state before upload
- Shopify export: `C:\Users\User\Downloads\products_export_1 (3).zip` — 1850 CSV rows · 585 source sets (Handles) · 1726 source images.
- Initial PROD catalog: 82 products, 0 existing primary images.
- Initial matching: 53 exact Matched · 22 Review · 4 Conflict products / 9 source sets · 1 Multiple · 2 without a safe source.
- Bulk review: `Confirm all review suggestions` → 22 confirmed, 0 skipped, Review → 0.
- Conflict: all 4 conflict products resolved manually with `Use This Source Set`.
- Multiple: Honor X5C+ chosen for the X5C+ source set → Multiple → 0.
- Manual missing products: **Oppo Reno 16f 5G** and **Tecno Go 3** — local images added for both before the run.
- Final selection before upload: 82 products · 82 image sets · 267 images · Ready 82 · Needs review 0 · Conflicts 0 · Existing images 0.

## PROD environment / safety (as used)
- PROD preview showed: badge PRODUCTION · reference catalog 82 products · PROD Supabase `nlxfwppywxumymbjkvwt` · only the PROD uploader (DEV uploader not active).
- The environment-aware uploader/preflight provided: exact build-mode ↔ Supabase pairing; PROD Cloudinary folder validation (`isolutions-production/products/`); signed-folder validation; returned `public_id` root validation; PROD preflight (incl. signature-only Cloudinary check); typed `PRODUCTION` confirmation; sequential product upload; per-product read-back verification; Failed/Partial/Verified/Blocked reporting; no destructive delete by default; no price, inventory, variant or publication changes.

## DEV history (kept — see the sections below)
- Main DEV batch: 73 attempted · 71 verified · 2 partial · 206 uploaded · 3 failed. The partials (Nokia HMD 102, Nokia HMD 106 2026) were later resolved with smaller local gallery images.
- Motorola Moto Edge Fusion one-product test verified the upload pipeline first.

## Current project status
Bulk Product Images is **proven end-to-end in DEV and PROD**. Workflow: load Shopify ZIP/CSV → `Confirm all review suggestions` → resolve Conflict/Multiple manually → add local images for missing products → Select all eligible → environment-aware preflight → confirm → product-by-product upload → read-back verification.
- PROD media is uploaded and verified. A PROD **hosting** deploy is only needed to expose the new Admin workflow/code, never to apply media again.

## Current code / git (recorded 2026-10-11)
- Branch `feature/checkout-orders-shipping` · HEAD `9e793c3` (unchanged — nothing from the Bulk Product Images / environment-safety work is committed or pushed).
- `git status --short`: 34 paths — 12 modified (`CLAUDE_HANDOFF.md`, `firebase.json`, `package.json`, `scripts/bulkCatalog.test.mjs`, `scripts/phase3a.test.mjs`, `src/admin/AdminApp.tsx`, `src/admin/MediaManager.tsx`, `src/admin/admin.css`, `src/lib/bulkCatalog.ts`, `src/lib/supabase.ts`, `tsconfig.node.json`, `vite.config.ts`) and 22 untracked (the new bulk-image / environment-safety libs, admin panel, scripts and tests).
- Checks re-run: `npm test` **545 / 545** · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing `StorefrontApp.tsx` warning) · `build:dev` OK · `build:prod` OK. `dist/` left as the DEV build.

## Next recommended step (NOT another image upload)
1. Review the current uncommitted code and decide whether to commit and push the completed Bulk Product Images + environment-safety work.
2. Decide separately whether to deploy PROD hosting with the new Admin workflow (`npm run build:prod`, predeploy guard must pass, explicit Owner approval).

---

## 2026-10-10 (newest) — "Confirm all review suggestions" added (review-only; no upload run)

> Faster PROD review preparation without weakening matching. **No PROD write, no Cloudinary upload, no PROD deploy, no commit, no push.** The PROD uploader was not run. Matching rules are unchanged.

- **What:** a button `Confirm all review suggestions` above the Source Sets table, first in the row: `Confirm all review suggestions` · `Select all eligible` · `Deselect all`. It is disabled when no eligible Review set exists. Code: `eligibleReviewSetIds` / `confirmAllReviewSuggestions` in `src/lib/bulkProductImagesReview.ts`; handler `confirmAllReview` in `BulkProductImages.tsx`.
- **Exact eligibility (all must hold):** current status = Review (so it is not Invalid, Multiple, Conflict, Unmatched, Not used or Skipped); the matcher's own Review result (`match.status === "review"`) has exactly ONE candidate product and the set's target is still that candidate (an Owner-changed target is not touched); not already confirmed; the source has a valid image; the target product exists in the catalog; and no other active source set targets the same product (such a set would already be a Conflict). It only accepts suggestions the existing matcher already produced — no new equivalence rules.
- **Effect:** identical to clicking `Confirm Match` on each eligible row (tested for equality). Images, Primary, Existing-image mode are preserved; an already-included set stays included (a newly confirmed product without a primary becomes included, exactly as per-row Confirm Match). Conflict, Multiple, Unmatched, Invalid and Not used rows keep the same decision objects.
- **Message (live state, nothing hard-coded):** `Confirmed N review suggestions. M skipped[ — manual review still required]. Review complete. Remaining manual actions: X Conflict product(s), Y Multiple, Z Missing.`
- **PROD 82-product fixture (real `products_export_1 (3).zip` vs the 82 PROD titles, current matcher):** Review 22 → **22 confirmed, 0 skipped**; Review now 0; Matched/Confirmed 53 → 75; **Conflict unchanged (9 sets / 4 products), Multiple 1, Missing 2 (Oppo Reno 16f 5G, Tecno Go 3)**. Remaining manual actions: 4 Conflict products (use `Use This Source Set`), 1 Multiple (product-choice UI), 2 Missing (Local Images / Missing Images). Oppo Reno 16f 5G and Tecno Go 3 are NOT Review rows under the current rules — they have no safe source and stay manual.
- **Tests:** `npm test` **545 / 545** (+8 in `scripts/bulkReviewConfirm.test.mjs`, incl. the real-fixture test, which is skipped if the ZIP is absent) · `tsc -b` clean · lint 0 errors (1 pre-existing warning) · `build:dev` and `build:prod` OK (`dist/` left as the DEV build).
- **Local PROD-mode check (approved flag, mocked read-only catalog of the 82 PROD titles, no real PROD contact):** header PRODUCTION; only `Upload Selected Images to PROD`; with a 7-set sample (3 Review, 2 Conflict, 1 Multiple, 1 exact) the click moved Review 3 → 0 and Matched 1 → 4, Conflict (1 product) and Multiple (1) unchanged, button became disabled, selection summary 4 products / 5 images, notice shown, no dialog, no preflight, no non-GET request, no Cloudinary XHR.
- **Next Owner action (PROD review):** open the PRODUCTION admin → Media → Bulk Product Images → load `products_export_1 (3).zip` → `Confirm all review suggestions` (expect 22 confirmed) → resolve the 4 Conflict products with `Use This Source Set` → choose the product for the 1 Multiple → add local images for Oppo Reno 16f 5G and Tecno Go 3 (and any oversized originals) → `Select all eligible` → check the Selection Summary → first PROD run with ONE product (`Keep only this set`) → read the preflight cloud/folder → type `PRODUCTION` → verify → then the rest. Do not run the PROD uploader without the Owner's explicit go-ahead.

---

## 2026-10-10 (newest) — Environment-aware bulk image uploader + PROD preflight/confirmation IMPLEMENTED (PROD upload NOT performed)

> **Status:** the plan from the section below is implemented locally and tested. **Nothing was written to PROD, nothing uploaded to PROD Cloudinary, no PROD deploy, no new DEV bulk upload, no commit, no push** (HEAD `9e793c3`, all work uncommitted). The first real PROD upload still needs the Owner's explicit go-ahead.

### What changed
- `src/lib/devBulkImageUpload.ts` → **`src/lib/bulkImageUpload.ts`** (types `BulkUpload*`, `planBulkUpload`, `runBulkUpload`). **`resolveUploadTarget(supabaseUrl, buildMode)`** is the only write gate: it needs a known project, build mode == that project's environment, and exactly (development ↔ `acwatgxkcyrdxpcljxjb`) or (production ↔ `nlxfwppywxumymbjkvwt`). Unknown / lookalike / missing / mismatched (DEV project in a production build, PROD project in a development build) are blocked — in the plan, the preflight AND again inside the runner for every product.
- **Cloudinary roots** (`CLOUDINARY_ROOTS`): DEV `isolutions-development/products/`, PROD `isolutions-production/products/`. The signed folder must equal `<root><productId>` and the returned `public_id` must start with `<root><productId>/`. A wrong folder blocks the product before any upload (no insert); a wrong returned `public_id` is reported as an orphan and nothing is inserted. The old "folder must not contain production" rule is gone.
- **`src/lib/bulkImagePreflight.ts`** (new): `evaluateBulkPreflight` (sync) + `runBulkPreflight`. Returns `{ passed, errors[], warnings[], environment, projectRef, buildMode, productCount, imageCount, actions{newMedia,addImages,makePrimary}, unresolved{review,multiple,conflict,invalid}, mediaSnapshot, cloudinary, plan }`. Checks: environment/project/build-mode pair; catalog loaded + existing-media snapshot; ≥1 selected product; Review/Multiple/Conflict/Invalid = 0; valid sources; primary rules; existing-primary mode explicit; no duplicate target sets; no foreign Supabase ref in the active bundle config (`runtimeRefs`). **PRODUCTION only:** a signature-only Cloudinary check — ONE `cloudinary-upload-signature` request for the first selected product, verifies the folder is under `isolutions-production/products/`, shows cloud name + folder. The preflight dependency type has NO upload/insert/delete capability.
- **UI (`BulkProductImages.tsx`):** exactly one action, labelled for the real environment — `Upload Selected Images to DEV` on a development build, `Upload Selected Images to PROD` on a production build, a disabled "Upload unavailable" on anything else. Click → preflight (failures listed, nothing uploaded) → confirmation. **PRODUCTION dialog:** red PRODUCTION banner, Supabase ref, Cloudinary cloud + folder, product/image counts, new/add/make-primary counts, unresolved = 0, "This will write production media.", and the confirm button stays disabled until the Owner types exactly `PRODUCTION`. DEV dialog has no typed text. The review controls stay locked during a run.
- **Serve/mode guard:** `serveModeProblem` in `src/lib/supabaseEnvironment.ts`, called from `vite.config.ts` for every `serve` (dev server and preview): `vite --mode production` and `vite preview --mode production` now fail at config load with `[environment guard] Refusing to start …` unless `ISOLUTIONS_PROD_PREVIEW=1`, which only `scripts/preview-dist.mjs` sets — after `previewDistProblem` proves `dist/` references only the requested environment's project. Scripts: `dev` (unchanged, development mode), `preview` → `preview:dev`, `preview:dev` (needs a `build:dev` dist, port 4173), `preview:prod` (needs a `build:prod` dist, port 4174). Existing build guard (`buildEnvironmentProblem`) and the Firebase predeploy guard are untouched.
- Preserved (all existing tests pass): sequential multi-product processing, per-product media re-read, multi-image galleries, Add Images / Add and make primary, one primary, no delete by default, Failed/Partial/Verified/Blocked, continue after a product failure, orphan reporting, read-back verification, "Media changed since review" block, Select all eligible / Deselect all / Keep only this set, Local Images behaviour.

### Verification (2026-10-10)
- `npm test` **537 / 537** (was 521; +16: environment/Cloudinary/preflight/confirmation/UI-gating tests in `scripts/bulkImagePreflight.test.mjs`, serve-guard tests in `scripts/serveGuard.test.mjs` including a real `vite --mode production` being refused) · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing StorefrontApp warning) · `build:dev` OK (dist → only `acwatgxkcyrdxpcljxjb`) · `build:prod` OK (dist → only `nlxfwppywxumymbjkvwt`). `dist/` was left as the DEV build.
- Local DEV UI (dev server, mocked read-only catalog, no writes): header DEVELOPMENT, only `Upload Selected Images to DEV` (no PROD text), preflight → DEV dialog without typed input, Cancel; no non-GET requests, no Cloudinary XHR.
- Local PROD UI (production-mode server started with the approved flag, **mocked network — no real PROD contact**): header PRODUCTION, only `Upload Selected Images to PROD`; preflight made exactly one (mocked) signature request and no upload; dialog showed PRODUCTION banner, `nlxfwppywxumymbjkvwt`, cloud/folder `isolutions-production/products/…`, 2 products/3 images, unresolved 0, "This will write production media."; confirm stayed disabled for `""`, `production`, `PRODUCTION ` and enabled only for `PRODUCTION`; a signature with a DEV folder produced "Preflight failed — nothing was uploaded". Servers stopped afterwards.
- The REAL PROD signature endpoint, PROD Cloudinary root value, cloud name, PROD RLS/Admin profile were NOT exercised (no PROD credentials/sign-in used).

### Known limitations
- Source files are not recorded on `product_media`, so re-uploading identical images cannot be detected automatically (media-present block + Add modes only).
- The PROD `CLOUDINARY_FOLDER_ROOT` secret value is still unread; the signature-only check proves it at run time. Same Cloudinary cloud for DEV and PROD is unknown (the preflight shows `cloudName`).
- Cloudinary rejects some very large Shopify originals (fetch by URL); expect a few "source file size" failures and replace them with smaller local files.
- PROD admin code is not deployed. Running the PROD Admin locally needs PROD sign-in and a production build served by `npm run preview:prod` (static dist; admin login still needs a PROD Owner/Admin account).

### Exact next Owner action
1. Decide how to open the PROD Admin: (a) deploy the new admin build to PROD hosting (separate explicit approval, `firebase deploy --only hosting --project production` — the predeploy guard must pass), or (b) `npm run build:prod` then `npm run preview:prod` and open `http://127.0.0.1:4174/admin/media` (signs in against PROD Supabase).
2. In PRODUCTION admin: load the Shopify ZIP → resolve Review/Multiple/Conflict → add local images for manual/oversized products → **first run: one product only** (Keep only this set → Upload Selected Images to PROD → read the preflight cloud/folder → type PRODUCTION) and send the verification summary → then Select all eligible for the rest.
3. Do not re-upload the verified DEV batch.

---

## 2026-10-10 (latest) — DEV bulk image upload VERIFIED end-to-end · PROD rollout is PLAN ONLY

> **Status: the Bulk Product Images DEV workflow is verified end-to-end. PROD is NOT enabled.** Nothing has been written to PROD, no PROD Cloudinary upload, no PROD deploy, no commit, no push. All code below is still UNCOMMITTED on `feature/checkout-orders-shipping` (HEAD `9e793c3`, 29 modified/untracked paths). DEV Supabase `acwatgxkcyrdxpcljxjb` · DEV Firebase `isolutions-development-cb1ea` · PROD Supabase `nlxfwppywxumymbjkvwt` · PROD Firebase `isolutions-pakistan-production`.

### A. Final verified DEV result
- **Main DEV bulk run:** 73 products attempted · **71 verified** · 0 failed · **2 partial** · **206 images uploaded** · 3 images failed.
- **Nokia HMD 102 (partial → resolved):** Position 1 uploaded; Position 2 failed (Cloudinary rejected the Shopify source file size). Replacement local blue image uploaded as gallery. Final retry: 1 product attempted · 1 verified · 1 image uploaded · 0 failed · "DEV upload verified". Existing primary retained.
- **Nokia HMD 106 2026 (partial → resolved):** Positions 1–2 uploaded; Position 3 failed (source file size); Position 4 not attempted (product stopped after the failure). Local green + purple replacements uploaded with Existing Image mode = Add Images (gallery). Final retry: 1 product · 1 verified · 2 images uploaded · 0 failed · "DEV upload verified". Existing primary retained.
- **Motorola Moto Edge Fusion:** 2 DEV media rows · 1 primary · 1 gallery · verified (the earlier one-product test).
- **DO NOT re-upload the DEV batch.** Treat DEV as verified evidence that the pipeline works. A product that now has media defaults to "Skip" and is excluded from Select all eligible.
- **Uploader behaviour proven:** multiple products; multi-image gallery sets; one primary preserved; Add Images; Add and make primary; per-product partial failures; continues after a product failure; read-back verification; blocks PROD and unknown environments; detects "Media changed since review"; never deletes existing media by default.
- **Known cause of the 3 failed images:** Cloudinary rejects some Shopify CDN originals as too large when fetched by URL (`safeCloudinaryUploadError` → "rejected the source file size"). Workaround that worked: upload a smaller local file for that position. Expect the same on PROD; the end-of-run summary lists them.

### B. UI fixes verified today
1. **Local Images visibility:** local sets sort first in every filter; an unmatched local batch is always visible; search checks every local filename; 2–10 valid unmatched files added together with no auto-match stay as ONE local set; File objects are preserved. (Root cause: unmatched Local sets sorted behind hundreds of unmatched Shopify sets beyond the 60-row page.)
2. **Keep only this set:** keeps Existing Image mode, include state, image selections and Primary; shows a result line (also when nothing changed or when refused, with the reason); works for Local sets whose product has an existing primary.
3. **assignProduct:** re-confirming the SAME product (Confirm Match / Use This Source Set) no longer resets Existing Image mode or drops the include state; a different product starts again from "skip".

### C. Latest verified checks (run 2026-10-10 after the last fixes)
- `npm test` **521 / 521** pass · `tsc -b` clean · `npm run lint` 0 errors (1 pre-existing `StorefrontApp.tsx` hook warning) · `build:dev` OK (dist references only `acwatgxkcyrdxpcljxjb`) · `build:prod` OK (dist references only `nlxfwppywxumymbjkvwt`). `dist/` was left as the DEV build.

### D. PROD rollout plan (NOT implemented — read/plan only)
**Facts from the code:** the uploader is `src/lib/devBulkImageUpload.ts` (guard `devUploadGuard` hard-codes `DEV_UPLOAD_PROJECT_REF`; the runner rejects any signed folder containing "production"; confirm text and UI say "DEV"). The signed folder comes from the Edge Function `cloudinary-upload-signature`: `${CLOUDINARY_FOLDER_ROOT || "isolutions-development"}/products/<productId>`; PROD has the secret `CLOUDINARY_FOLDER_ROOT` set but its VALUE has not been read (expected `isolutions-production`; must be proven, not assumed). `productMediaPayload` already forces `public_id` to contain `/products/<productId>/`. `vite.config.ts` guards `build` only; `vite serve` (npm run dev) has no mode guard. `.firebaserc` aliases: `development` → `isolutions-development-cb1ea`, `production` → `isolutions-pakistan-production`; `firebase.json` predeploy runs `scripts/check-hosting-environment.mjs`. PROD currently has 82 draft Android products and 0 `product_media` rows.

**1. Code changes required (small, mostly rename + generalise):**
- Rename `devBulkImageUpload.ts` → `bulkImageUpload.ts` (and `DevBulk*` types → `BulkUpload*`); replace `devUploadGuard` with `uploadTargetGuard(supabaseUrl, buildMode)` that resolves the environment from the URL via `environmentForSupabaseUrl`, requires `import.meta.env.MODE` to equal that environment's name, and returns `{ environment, supabaseProjectRef, expectedFolderRoot }`. Allowed = exactly the two known pairs (development↔`acwatgxkcyrdxpcljxjb`, production↔`nlxfwppywxumymbjkvwt`); anything else is blocked.
- Replace the "folder must not contain production" rule with a per-environment positive rule: folder must start with `isolutions-development/products/` (DEV) or `isolutions-production/products/` (PROD) and end with `/<productId>`; after upload the returned `public_id` must start with the same root (add to the payload check, not just the folder).
- Make UI strings environment-aware (button "Upload Selected Images to DEV|PRODUCTION", confirm dialog, progress, report). Keep the DEV/PROD badge already shown by `referenceCatalogEnvironment`.
- Add `bulkImagePreflight.ts` (pure + injected reads) and a typed PROD confirmation (see 7–8).
- Add a `serve` guard in `vite.config.ts` (refuse `--mode production` dev servers unless an explicit `ALLOW_PROD_ADMIN_LOCAL=1`) so local PROD access is deliberate.
- Update tests: environment matrix (dev/prod/unknown/lookalike × mode), folder-root matrix (DEV folder in PROD blocked, PROD folder in DEV blocked), PROD confirmation text, preflight checks; keep all 521 existing tests green. No migration, no Edge Function code change.

**2. DEV-only guards that become explicit environment-aware guards:** `DEV_UPLOAD_PROJECT_REF`; `devUploadGuard`; the `/production/i` folder rejection; `DEV_UPLOAD_WARNING`; panel strings; the test assertions that forbid the PROD ref in the lib (replace with "PROD ref only appears via `SUPABASE_ENVIRONMENTS`").

**3. Cloudinary rules for PROD:** folder root must be the PROD root (`isolutions-production`, to be confirmed by the signature-only preflight below); folders are `<root>/products/<productId>`; transformation `c_limit,w_3000,h_3000,q_90,fl_force_strip` unchanged; secrets stay in Edge Function secrets only. Whether PROD uses the same Cloudinary cloud as DEV is NOT known (the cloud name is a function secret, not read) — the preflight displays the `cloudName` returned by the signature and the Owner must recognise it.

**4. Supabase for PROD:** exactly `nlxfwppywxumymbjkvwt`, from `.env.production.local` via `npm run build:prod` (or `--mode production` locally). **5. Firebase PROD:** `isolutions-pakistan-production` (`firebase deploy --only hosting --project production`, only with explicit approval; the predeploy guard must pass).

**6. Cross-environment prevention (layers):** (a) build guard `buildEnvironmentProblem` (mode ↔ project, distinct keys); (b) hosting predeploy guard (bundle ref ↔ Firebase project); (c) NEW runtime guard in the uploader (MODE ↔ URL ↔ allowed pair); (d) NEW per-environment Cloudinary folder-root allow-list checked on the signature AND on the returned `public_id`; (e) per-product pre-write media re-read (existing); (f) preflight shows project ref + folder + cloud name before any write; (g) typed confirmation for PROD; (h) no DEV project reference in a production bundle and vice versa (existing `check:hosting-env`).

**7. PROD preflight (read-only; runs when the Owner clicks Upload, before the confirmation):** target environment = PRODUCTION · exact Supabase project match · build mode = production · catalog loaded (count) · existing-media snapshot (products with media / with primary) · selected source sets and products · unresolved Review/Multiple/Conflict = 0 · Invalid sources = 0 · image counts per product and total · primary rules (exactly one primary for no-primary products) · existing-primary mode per product · no duplicate target source sets · no media already present for "new" products (re-read) · duplicate-media screen (a product that already has media is only touched via explicit Add modes; source files are not recorded on `product_media`, so identical re-uploads cannot be detected automatically — rely on the media-present block) · **signature-only Cloudinary check:** request ONE signed upload for the first product (no upload happens) and verify folder root = PROD root and show cloudName · the active bundle references no DEV Supabase ref. Any failure blocks with one reason.

**8. PROD confirmation dialog:** red "PRODUCTION" banner · Supabase project `nlxfwppywxumymbjkvwt` · Cloudinary cloud + folder root · N products · M images · existing-media actions (X add as gallery, Y add and make primary) · unresolved = 0 · "This will write PRODUCTION media: it uploads images to Cloudinary and inserts product_media records. Nothing is deleted or published." · the Owner must type `PRODUCTION` to enable the confirm button.

**9. PROD runner:** reuse the verified runner unchanged in behaviour (product-by-product; pre-write media read; upload; insert; RPC `set_product_media_primary` for make-primary; read-back verification; continue after product failure; Verified/Failed/Partial/Blocked; orphan `public_id` report; no delete; no publish/price/inventory/variant writes).

**10. Canary:** no new temporary UI. A PROD canary is technically JUSTIFIED as the first run only because three things differ from DEV and cannot be proven by DEV or by read-only checks: the PROD `CLOUDINARY_FOLDER_ROOT` secret value / Cloudinary credentials, PROD RLS + the Owner/Admin profile for `product_media` insert and `set_product_media_primary`, and PROD Edge Function behaviour. The signature-only preflight proves the folder root and cloud name without a write; the remaining risk is closed by running the NORMAL uploader once with a single product (select one set → "Keep only this set" → upload), reading the verification, then Select all eligible for the rest. It is an operational step with the same UI, not extra code. Blast radius is small: PROD products are drafts with 0 media rows.

**11. Owner workflow (target):** build/open PRODUCTION admin → load Shopify ZIP → resolve Review/Multiple/Conflict → add local images for missing/manual products (and small local replacements for any "source file size" failures) → Select all eligible → PROD preflight → type PRODUCTION → Upload Selected Images to PRODUCTION → monitor → read the verification summary. Admin sign-in is separate per environment. Local access to PROD admin without any hosting deploy is possible via `vite --mode production` once the serve guard exists; deploying the new admin code to PROD hosting is a separate approval.

**12. Recommended next implementation step:** implement the environment-aware uploader refactor + preflight + typed confirmation + serve guard + tests (items 1–2, 6–8) with PROD writes still impossible until the Owner explicitly approves the first run; verify on DEV only (no new DEV bulk upload; the preflight's signature-only check may be run against DEV).

---

## 2026-10-10 — Final verified state (end of day)

Summary of today's verified state. Details are in the "Step 3 correction: product image sets" section directly below.

### 1. Status
- **Bulk Product Images Step 3 is implemented locally** (uncommitted). Branch `feature/checkout-orders-shipping`, HEAD `9e793c3`.

### 2. Corrected state model
- One product supports **multiple gallery images**.
- One Shopify Handle = **one source image set**. All valid images in the chosen set remain available.
- The lowest Image Position is the default **Primary**; the remaining images are **gallery** images.
- Changing Primary does **not** deselect gallery images.
- **Conflict** = different source sets/Handles target the same iSolutions product.
- **"Use This Source Set"** keeps the whole selected set and marks competing sets **Not Used**.

### 3. Missing Images workflow
- Catalog products with no usable Shopify source appear in a separate **Missing Images** section.
- Multiple local images can be selected for one product. One image is Primary; the others remain gallery images.
- Current manual products: **Oppo Reno 16f 5G**, **Tecno Go 3**.

### 4. Real Shopify export status
- File: `C:\Users\User\Downloads\products_export_1 (3).zip`
- **585** source sets, **1,726** images.
- **53** Matched · **22** Review · **4** Conflict products (**9** competing sets) · **1** Multiple · **2** manual / no safe Shopify source.
- **80/82** catalog products coverable.
- **53** matched sets selected by default, containing **157** images.

### 5. Review UI behaviour
- Review Images gallery, with a Primary selector and include/exclude for each gallery image.
- Use This Source Set; Change Product / manual assignment.
- Missing Images local upload.
- Existing-primary products are skipped by default. "Add Images" and "Add and make primary" are explicit choices only.
- **Apply Selected Images is still disabled.**

### 6. Environment status
- The environment separation fix is implemented locally.
- `build:dev` points only to DEV Supabase (`acwatgxkcyrdxpcljxjb`); `build:prod` points only to PROD Supabase (`nlxfwppywxumymbjkvwt`).
- **The live DEV site still needs a safe redeploy before any real DEV write or upload test.**

### 7. Tests / build
- `npm test` **490/490** pass · TypeScript clean · lint 0 errors (only the old `StorefrontApp.tsx` warning) · `build:dev` passes · `build:prod` passes.
- No DEV writes · no PROD writes · no Cloudinary uploads · no commit · no push · no deploy.

### 8. Tomorrow's exact first step
1. **Signed-in localhost visual verification on `/admin/media`** (DEV build). Check that:
   - Review Images shows multiple thumbnails;
   - changing Primary keeps the gallery images;
   - Use This Source Set keeps all images from the chosen Handle;
   - Missing Images supports multiple local images.
2. Then, **only after Owner approval**:
   1. Safe DEV redeploy with `npm run build:dev` → `firebase deploy --only hosting --project development`.
   2. One-product DEV upload test.
   3. Later, the PROD bulk image upload.

---

## 2026-10-10 — Bulk Product Images Step 3 correction: product image sets (review only)

Supersedes the "one row = one image" model in the 2026-10-09 (later) section below. Everything else there (Priority A, Shopify ZIP loading, environment badge, read-only catalog) still holds.

### 1. Git state
- Branch `feature/checkout-orders-shipping`, HEAD **`9e793c3`**. All work is uncommitted. No commit / push / deploy, no DEV or PROD writes, no Cloudinary calls. `dist/` = last **DEV** build.

### 2. State model (`src/lib/bulkProductImagesReview.ts`, rewritten)
- The review is a list of **source sets**, each with images and an Owner decision. A decision holds: target product, confirmed, included, dismissed (`not_used` / `skipped`), existing-image mode, selected image ids, and one primary image id.
  - **Shopify set** = one Handle with **all** its images (sorted by Image Position, duplicate URLs dropped, each URL validated). The lowest position is the default Primary; the rest are selected gallery images.
  - **Local set** = Owner files for one product. Files matched to the same product, files manually assigned to it, and Missing Images uploads all join **one** set. They never conflict with each other.
- **Conflict** = two or more **different active source sets** target the same product: Shopify Handle vs Handle, or Shopify vs local. Several images inside one set are never a conflict. "Use This Source Set" keeps every image of that set and marks the competing sets **Not Used** (Restore is available).
- The Step 1 matcher and its rules are **unchanged**. Global local files are matched one file at a time, so files for the same product group into one set instead of being flagged as a conflict. `buildImageAssignmentPlan` (single image per product) is no longer used by the review. It is left intact with its tests.
- **Primary:** `setPrimaryImage` moves only the flag. The primary cannot be deselected; choose another primary first. Gallery images can be unticked and re-ticked (they stay in source order). Local images can also be removed, and a local set can be cleared.
- **Existing primary image:** default **Skip**. "Add images" adds gallery images only and keeps the existing primary. "Add and make primary" inserts every image as gallery, then switches the chosen image to primary via `set_product_media_primary`; old media is kept. Both are explicit choices. Nothing is deleted or replaced.
- **Insert plan** (`planImageSet`, display only, nothing executed): the primary goes first (reusing `planPrimaryAssignment`), gallery images follow, and sort orders continue after the product's existing media.
- **Validation per included set:**
  - exactly one target product, a valid source, and only valid images selected;
  - at least one selected image;
  - exactly one selected Primary when the product has no primary (or with "Add and make primary");
  - no unresolved competing source set; Review / Multiple / Conflict resolved;
  - existing-primary products need Add images or Add and make primary.
  
  The environment must be known and at least one set must be included. **Several images for one product are allowed.**
- **Catalog coverage** (catalog perspective): total, with usable source, selected for images, still missing, existing primary, needs manual action. There is also a breakdown by best source (matched / confirmed / review / conflict / multiple / none).

### 3. UI (`src/admin/BulkProductImages.tsx`, rewritten)
- **Sources:** Shopify CSV / ZIP and Local Images are both kept. The two sources now **combine** in one review: a new Shopify load replaces only the Shopify sets, and local loads add to the review. A **Clear review** button resets everything.
- **Catalog coverage cards**, then **Source sets** cards (Loaded + image count, Matched, Review, Multiple, Conflict + products, Unmatched + skipped, Invalid, Included + images).
- **Table columns:** Include Set?, Source, Shopify Title / Files, Handle, Detected Brand, Detected Model, Matched iSolutions Product, Images (selected/total + thumbnail strip), Primary Preview, Status, Issue, Action.
- **Actions by status:**

  | Status | Actions |
  |---|---|
  | Matched | Review Images |
  | Review | Confirm Match, Change Product, Review Images |
  | Multiple | Use <candidate>, Choose Product, Review Images |
  | Conflict | Use This Source Set, Review Images |
  | Unmatched | Choose Product, Skip (no forced local upload) |
  | Not used / Skipped | Restore |
  | Existing image | Skip / Add images / Add and make primary (select) |
  | Local sets | Remove set |

- **Review Images** opens a gallery editor. Every image has a thumbnail, an Include box and a Primary radio, plus Remove for local images. Invalid images are shown with their reason.
- **Missing Images** section (catalog perspective): products with no primary, no usable Shopify set, and not a candidate of an unresolved Multiple. Each row shows title, brand, current image status, the pending local thumbnails (Make primary / Remove), **Upload Images** (multiple files, contents validated, invalid files rejected with a message), Include and **Clear selected set**. It has search and pages of 20.
- Local preview object URLs are revoked once they are no longer shown (`retainOnly`) and on unmount.
- **Apply Selected Images** is still always `disabled`: "Not enabled until upload testing is approved."
- CSS: about 50 more `.bulk-images-*` lines in `admin.css`.

### 4. Real export (`products_export_1 (3).zip` vs the 82 PROD titles; test 14)
- 585 sets / **1,726 images**.
- Coverage by best source: **53 matched · 22 review · 4 conflict products (9 sets) · 1 multiple · 2 none**. The matching rules were not loosened.
- The 53 matched sets start included with **157 images**: 53 primaries plus gallery images. They validate with no blockers.
- Catalog coverage: with usable source **80** · selected **53** · still missing **2** · existing primary **0** · needs manual action **29** (22 + 4 + 1 + 2).
- **Missing Images = exactly Oppo Reno 16f 5G and Tecno Go 3.** Both are ready for local gallery uploads; their Shopify candidates stay manual. The Oppo Handle can also be assigned with Choose Product.

### 5. Tests / build
- `scripts/bulkProductImagesReview.test.mjs` was rewritten with 15 tests covering items 1–15 of the brief, plus ZIP loading, object URLs, the environment label and Apply staying disabled.
- `npm test` **490/490** · `tsc -b` clean · lint 0 errors (only the pre-existing `StorefrontApp.tsx` warning) · `build:prod` → only `nlxfwppywxumymbjkvwt` · `build:dev` → only `acwatgxkcyrdxpcljxjb`, hosting guard OK.

### 6. Localhost
- Port 4173 (DEV dist) shows "Development store connected", no console errors and no Supabase requests while signed out. The built `AdminApp-*.js` contains Missing Images, Use This Source Set, Review Images, Upload Images and Add and make primary.
- **Not visually verified:** the signed-in `/admin/media`. It needs the Owner's DEV Admin sign-in, which was not available in this session. The behaviour is covered by the unit tests.

### 7. Known limitations
- Product-level gallery only: no variant or colour images.
- Review state is in memory and is lost on reload.
- Local `File` objects are not kept for the future Apply. Files must be re-selected once Apply exists, or Apply must hold them.
- A Shopify set whose position-1 image URL is invalid is treated as invalid as a whole (Step 1 rule; the real export has 0 such sets).
- Local filename grouping relies on the Step 1 stem rules. "Brand Model (1).jpg" and " - Copy" variants group together; "Brand Model-2.jpg" does not, by design (it could collide with real model numbers). Use Missing Images or Choose Product for those files.

### 8. Exact next step
1. The Owner signs in on localhost (DEV build) and visually checks `/admin/media`: the real ZIP, the gallery editor, a conflict choice, and Missing Images uploads for Tecno Go 3 / Oppo Reno 16f 5G.
2. Safe DEV redeploy with Owner approval: `npm run build:dev` → `firebase deploy --only hosting --project development`.
3. Only after separate approval: wire Apply for a **one-product DEV upload test**. It walks the `validation.plans[].inserts` order: `requestProductUploadSignature` → `uploadToCloudinary` (Shopify URL or File) → `productMediaPayload` → insert, plus `set_product_media_primary` where `makePrimaryAfterInsert`. Then flip `BULK_IMAGE_APPLY_ENABLED`.
4. The PROD 82-product batch needs its own approval.

---

## 2026-10-09 (later) — Bulk Product Images Step 3: review UI (no uploads, no writes)

### 1. Git state
- Branch `feature/checkout-orders-shipping`, HEAD still **`9e793c3`**. Everything from today (Priority 1, Steps 1–3) is **uncommitted**. No commit / push / deploy. No DEV or PROD writes. No Cloudinary calls.
- `dist/` now holds the last **DEV** build (`npm run build:dev`), not PROD.

### 2. Priority A — DEV redeploy prep (re-verified, NOT deployed)
- `npm run build:dev` → the only Supabase URL in the bundle is `https://acwatgxkcyrdxpcljxjb.supabase.co`. The PROD ref string `nlxfwppywxumymbjkvwt` appears once, only as the label constant in the shared environment map (`supabaseEnvironment.ts`), not as a connection URL. `GCLOUD_PROJECT=isolutions-development-cb1ea npm run check:hosting-env` → OK.
- **The live DEV site is still the old PROD-wired bundle.** It must be redeployed with `npm run build:dev` → `firebase deploy --only hosting --project development` (Owner approval) **before any real DEV upload test**.

### 3. Step 3 — what was built
- `src/lib/bulkProductImagesReview.ts` (new, pure, no I/O): review state over the Step 1/2 modules. It does not duplicate matching or upload logic. It uses `matchImageSources` / `localImageSources` / `buildImageAssignmentPlan` (productImageMatching), `parseShopifyProductsCsv` / `shopifyImageSources` (shopifyProductCsv), `planPrimaryAssignment` (productMediaPayload), `validateSourceImage` (cloudinary) and `environmentForSupabaseUrl` (supabaseEnvironment). `BULK_IMAGE_APPLY_ENABLED = false`.
- `src/admin/BulkProductImages.tsx` (new): the "Bulk Product Images" panel at the top of `/admin/media`, above the unchanged `MediaLibrary`. It is separate from `BulkImport.tsx`. `MediaManager.tsx` was not touched in Step 3.
- `src/admin/AdminApp.tsx`: +2 lines (import + render on `/admin/media`). `src/admin/admin.css`: +90 lines of `.bulk-images-*` styles.
- `scripts/bulkProductImagesReview.test.mjs` (new, 12 tests). `scripts/support/prodCatalogTitles.mjs` (new): the 82 PROD titles fixture, moved out of `bulkProductImages.test.mjs`, which now imports it. The tests themselves are unchanged.

**Behaviour**
- **Reference catalog:** read-only `products.select("id,title,slug,brand:brands(name),product_media(is_primary)")`, paged by 1000. It is the only database call in the panel. The badge shows **DEVELOPMENT / PRODUCTION / UNKNOWN** from the shared map. UNKNOWN blocks validation and Apply.
- **Shopify CSV / ZIP:** accepts `.csv` or `.zip`. Inside a ZIP it finds the CSV whose header has Handle + Image Src. It rejects a ZIP with no Products CSV or with more than one, and caps files at 50 MB. Rows are grouped by Handle, the lowest Image Position is the primary candidate and duplicate URLs are ignored. Thumbnails load directly from the Shopify CDN with `?width=160`, `loading="lazy"` and `referrerPolicy="no-referrer"`; nothing is proxied or downloaded. The default filter is **Relevant**, which hides sources that touch no catalog product. The table shows 60 rows plus "Show more".
- **Local Images:** multi-select of JPEG/PNG/WebP/AVIF (same types as MediaManager). The declared type and size are checked, then the magic bytes via `validateSourceImage`. Invalid files are rejected and get no preview. Valid files get object-URL previews, which are revoked on a new load, a source switch and unmount.
- **Rows / statuses:** Matched (selected only if the product has no primary), Review (suggestion, not selected, **Confirm** / Change product), Multiple (not selected, one "Use <candidate>" button each + picker), Conflict (not selected, **Use this image** marks the other sources "Not used", or Not used), Unmatched (Choose product), Invalid, Not used (Restore).
- **Manual picker:** search by title / brand / slug. Assigning a product recomputes conflicts live, so an assignment can create a conflict with an existing match.
- **Existing image:** the row is skipped by default. It can only be used if the Owner ticks **"Add and make primary"**. Nothing is ever replaced or deleted.
- **Validator** (selection summary: Selected products / Ready / Needs review / Conflicts / Existing images + blockers). It requires:
  - a known environment and at least one selected row;
  - exactly one target product per selected row and a valid source;
  - Review / Multiple / Conflict rows explicitly resolved, and no duplicate targets;
  - an explicit override for any product that already has a primary image.
  
  It then runs `buildImageAssignmentPlan` and shows the `planPrimaryAssignment` result per item.
- **Apply Selected Images** is always `disabled`: "Not enabled until upload testing is approved." The panel and module contain no insert/update/delete/rpc/functions.invoke/fetch/Cloudinary code (test 15 checks this).

### 4. Real Shopify coverage (`products_export_1 (3).zip` vs the 82 PROD titles fixture; test 17)
- 1,850 CSV rows → 585 Shopify products. Rows: 53 matched · 22 review · 9 conflict (**4 products**) · 1 multiple · 489 unmatched · 11 invalid. **53 rows start selected.** Relevant view = 85 rows.
- Catalog coverage: **53 Matched · 22 Review · 4 Conflict · 1 Multiple · 2 without a source (Oppo Reno 16f 5G, Tecno Go 3) = 80 / 82**. The 2 stay manual; matching rules were not loosened. The Owner can assign them through the picker if they decide the Shopify listing is the same model.
- Test 17 reads the ZIP from `C:/Users/User/Downloads/products_export_1 (3).zip`, or from env `BULK_IMAGES_SHOPIFY_ZIP`. It is skipped, not failed, if the file is absent. The ZIP is not copied into the repo.
- On localhost, the UI will show **DEV** catalog coverage, which differs from the 82-product PROD numbers.

### 5. Tests / build
- `npm test` **487/487 pass** (475 + 12 new) · `tsc -b` clean · `npm run lint` 0 errors (the only warning is the pre-existing `StorefrontApp.tsx` exhaustive-deps one) · `build:prod` OK (bundle only `nlxfwppywxumymbjkvwt`) · `build:dev` OK (bundle only `acwatgxkcyrdxpcljxjb`).

### 6. Localhost UI result — partially verified
- DEV build served at `localhost:4173` (`npm run preview`): the login page shows "Development store connected", there are no console errors, and the only requests are localhost GETs (no Supabase or Cloudinary writes). The built `AdminApp-*.js` contains the panel.
- **Not yet verified in the browser:** the authenticated `/admin/media` panel (selecting the ZIP, counts, thumbnails, filters, picker). The Admin sign-in must be done by the Owner; it was not done this session. The panel logic is covered by the 12 unit tests.

### 7. Known limitations
- One primary image per product; no gallery or colour images yet.
- The review state is in memory only and is lost on reload.
- The full CSV is parsed in the browser (about 0.7 s for the real export in Node).
- Shopify `?width=` thumbnails depend on the Shopify CDN.
- The Shopify listing status (active/draft) is shown but does not affect matching.
- An object-URL preview can be created for a file that is later shown as unmatched (it is still revoked on cleanup).

### 8. Exact next step
1. The Owner signs in on localhost (`npm run build:dev` + `npm run preview`, or `npm run dev`) and visually checks `/admin/media` with the real ZIP.
2. With Owner approval: **safe DEV redeploy** — `npm run build:dev` → `firebase deploy --only hosting --project development` (the predeploy guard must pass).
3. Only after separate Owner approval: wire Apply for a **one-image DEV upload test**. Per row: re-read media → `planPrimaryAssignment` → `requestProductUploadSignature` → `uploadToCloudinary` (Shopify URL or File) → `productMediaPayload` → insert (+ `set_product_media_primary` only for explicit make-primary). Then set `BULK_IMAGE_APPLY_ENABLED`.
4. The PROD 82-product batch needs its own separate approval.

---

## 2026-10-09 — DEV/PROD build separation + Bulk Product Images Steps 1–2

### 1. Git state
- Branch `feature/checkout-orders-shipping`, HEAD still **`9e793c3`** (pushed). **All work below is uncommitted** — no commit/push/deploy, no DEV/PROD writes, no Cloudinary uploads were made today.
- Modified: `CLAUDE_HANDOFF.md`, `firebase.json`, `package.json`, `tsconfig.node.json`, `vite.config.ts`, `src/lib/supabase.ts`, `src/lib/bulkCatalog.ts` (only `csvRows` exported), `src/admin/MediaManager.tsx`, `scripts/phase3a.test.mjs`, `scripts/bulkCatalog.test.mjs`.
- New: `src/lib/supabaseEnvironment.ts`, `scripts/check-hosting-environment.mjs`, `scripts/environmentSeparation.test.mjs`, `src/lib/productImageMatching.ts`, `src/lib/shopifyProductCsv.ts`, `src/lib/productMediaPayload.ts`, `src/lib/productMediaUpload.ts`, `scripts/bulkProductImages.test.mjs`, `scripts/productMediaUpload.test.mjs`.

### 2. Priority 1 — DEV/PROD environment separation (implemented + verified locally; NOT deployed)
**Cause (verified):** plain `vite build` = mode `production`, which loads `.env.local` (DEV) and then `.env.production.local` (PROD, wins) → every build was PROD-wired. The Firebase active project for this directory is `isolutions-development-cb1ea`, so a bare `firebase deploy` put that PROD-wired build on DEV hosting. Also: a stale, git-ignored `vite.config.js` (Aug 19) shadows `vite.config.ts` in Vite's default lookup — scripts now pass `--config vite.config.ts` explicitly (the stale file was left in place; delete only with Owner approval).

**Fix:**
- `src/lib/supabaseEnvironment.ts` — single map (public ids only): development = Supabase `acwatgxkcyrdxpcljxjb` ↔ Firebase `isolutions-development-cb1ea`; production = Supabase `nlxfwppywxumymbjkvwt` ↔ Firebase `isolutions-pakistan-production`.
- `vite.config.ts` build guard: throws unless mode is exactly `development`/`production` **and** the resolved `VITE_SUPABASE_URL` is that mode's project; a production build whose publishable key equals the development key also fails (mixed config).
- `firebase.json` hosting `predeploy` runs `node scripts/check-hosting-environment.mjs`: scans `dist/assets/*.js` for `<ref>.supabase.co` and blocks the deploy unless exactly one ref is present and it matches the target Firebase project (`GCLOUD_PROJECT`).
- `src/lib/supabase.ts` — Admin environment badge derived from the shared map; an unlisted project now shows **"Unknown"** (previously anything non-PROD showed "Development").

**Exact build/deploy commands:**
- DEV: `npm run build:dev` (= `tsc -b && vite build --config vite.config.ts --mode development`, uses `.env.local`) → `firebase deploy --only hosting --project development`
- PROD: `npm run build:prod` (= `… --mode production`, uses `.env.production.local`) → `firebase deploy --only hosting --project production`
- `npm run build` = `npm run build:prod`. Manual check: `GCLOUD_PROJECT=<firebase project id> npm run check:hosting-env`.

**Verified locally:** `build:dev` bundle contains only `acwatgxkcyrdxpcljxjb`; `build:prod` only `nlxfwppywxumymbjkvwt`; DEV bundle has the same size as PROD (production-optimized); predeploy guard passes matching targets and BLOCKS DEV-build→PROD-hosting and PROD-build→DEV-hosting; DEV build with URL forced to PROD and an unsupported mode both fail; localhost `/admin/login` shows "Development store connected". `dist/` currently holds the last **PROD** build.

**⚠ Still open:** the live DEV site (`isolutions-development-cb1ea.web.app`) still serves the old PROD-wired bundle until it is redeployed with `npm run build:dev` (needs Owner approval). Until then, DEV-hosted Admin = PROD data. Limitation: `sb_publishable_…` keys carry no project ref, so a DEV build cannot prove its key is DEV (the PROD build checks only that its key differs from DEV's).

### 3. Bulk Product Images — architecture (read-only inspection, confirmed)
- `product_media` (one-primary partial unique index, complete-Cloudinary-reference check, unique public/asset ids, admin-only RLS writes, public reads published only); `set_product_media_primary` / `reorder_product_media` RPCs; delete trigger promotes next image to primary; publication requires a valid primary Cloudinary image. Multiple images per product + colour assignments already supported. No bulk media code existed; no Shopify code existed.
- PROD (read-only, `begin transaction read only … rollback`): 82 real draft products, all titled "Brand Model", **0 product_media rows**. PROD Edge Functions `cloudinary-upload-signature` + `cloudinary-delete-media` ACTIVE; PROD secret names include `CLOUDINARY_FOLDER_ROOT` (values not read).
- **No migration and no Edge Function change are needed.** Cloudinary's upload API accepts an https URL as `file` (not part of the signature), so Shopify CDN images can be ingested through the existing signed upload — Cloudinary fetches them; the browser never downloads them. Shopify URLs are never hot-linked (publication needs a Cloudinary `public_id`).
- Owner decisions: a product that already has a primary image is **skipped** unless the Owner explicitly chooses "add and make primary" (insert non-primary, then `set_product_media_primary`); old media is never deleted by the bulk flow. First version = one primary image per product; no variant/colour images.

### 4. Step 1 — pure matching + Shopify CSV (done; no I/O)
- `src/lib/productImageMatching.ts`: exact key = `catalogSlug` (case-insensitive; spaces/hyphens/underscores/dots equivalent; `+` = `plus`; copy markers "(1)" / " - Copy" stripped) → **Matched** (only these start selected, and only when the product has no primary). Review tier (both sides normalized; never auto-selected) strips bracketed specs, RAM/storage (`8/256`, `8GB/256GB`, `4+8GB`, `128GB` — a model's own `+` survives), 4G/5G, PTA/warranty/box/dual-SIM words, basic colours, family words Galaxy/Redmi/Poco, Samsung **`Z`** (only right after Samsung/Galaxy), and splits joined tokens (`2pro`→2 pro, `17tpro`→17t pro, `flip5`→flip 5). Statuses: matched / review / multiple / conflict (several sources → one product) / unmatched / invalid. Never prefix/fuzzy matching (X5c vs X5c+, Note 15 Pro vs Pro+, Phone 3A/3A Lite/3A Pro, A6/A6s, C100/C100i/x, Y05/Y05e stay apart). `buildImageAssignmentPlan` validates Owner choices (one image per product, invalid rows rejected, manual assignment of unmatched rows allowed, existing-primary products skipped unless explicit).
- `src/lib/shopifyProductCsv.ts`: Shopify Products export → grouped by Handle (Title/Vendor from first row), primary = lowest Image Position, Variant Image ignored; image URL must be https Shopify CDN (`cdn.shopify.com` or a store domain `/cdn/shop/`) and JPEG/PNG/WebP/AVIF. Vendor used as brand only if it is a catalog brand; brand inferred from a family word is review-only.
- `src/lib/productMediaPayload.ts`: Cloudinary response → `product_media` insert (same fields as MediaManager), rejects responses outside `…/products/<productId>/`, bad dimensions/format/URL, blank alt, binary data; `planPrimaryAssignment` implements the Owner-approved primary rule.
- **Real Shopify export (Owner-confirmed file: `C:\Users\User\Downloads\products_export_1 (3).zip` — the other `products_export_1*.zip` files in Downloads are NOT to be used):** 1,850 CSV rows → 585 Shopify products, 574 with images, **574/574 valid URLs** (all `cdn.shopify.com`), Vendor = store name "iSolutionPakistan" on all (so title/handle drive matching). Read in memory only.
- **Coverage of the 82 PROD products: 80/82 coverable** — **53 Matched** (safe, no action) · **22 Review** (Owner confirms: Honor X9D, Nothing Phone 2 Pro, Oppo Reno 15 Pro 5G, Samsung A07/A17/A27/A37/A56/A57, Samsung Flip 5/Flip 6/Fold 5/Fold 6/Fold 8 Ultra, Samsung S24 Ultra/S26/S26 Ultra, Xiaomi A5/A7 Pro/Note 14 Pro/Note 15/Note 15 Pro) · **4 Conflict** (Owner picks one Shopify product: Nothing Phone 3A Pro ← `nothing-phone-3a-pro` / `-1` / `-2`; Samsung S23 Ultra ← `samsung-s23-ultra` (active) / `samsung-s23-ultra-1` (draft); Tecno Spark 50 ← `tecno-spark-50` (draft) / `tecno-spark-51` (active); Realme 15 Pro 5G ← `realme-15-pro-5g` / `-1` (both draft)) · **1 Multiple** ("Honor X5C+", handle `honor-x5c` → title says X5c+, stale handle says X5c; correct pick is **X5c+** — Honor X5c is matched separately) · **2 none, kept manual/unmatched by Owner decision:** Oppo Reno 16f 5G (Shopify "Oppo 16f 5g"), Tecno Go 3 (Shopify "Tecno Spark GO 3" may be a different model).

### 5. Step 2 — shared signed upload helper (done)
- `src/lib/productMediaUpload.ts` (moved verbatim from MediaManager): `requestProductUploadSignature(client, productId)`, `cloudinaryUploadForm(source, data)` (only file/api_key/signature + signed folder/timestamp/transformation; `source` = File or https URL), `uploadToCloudinary(data, source, { onProgress, createRequest })`, `safeCloudinaryUploadError`. Client and request factory are injected (no import-time env; testable offline).
- `MediaManager.tsx` now calls the helper; its validation, metadata (`is_primary: media.length === 0`, `sort_order: media.length`, filename alt text), binary guard, insert, replace (inherit primary → delete old asset via Edge Function), delete, make-primary, reorder and colour association are unchanged. Source-text assertions in `phase3a.test.mjs` / `bulkCatalog.test.mjs` were retargeted to the helper (same intent). Localhost smoke: Admin + MediaManager + helper load with no console errors; no real upload was run.

### 6. Tests / build (2026-10-09)
- `npm test` **475/475 pass** (442 at `9e793c3` + 7 environment + 19 bulk-image matching/Shopify/payload + 7 upload helper).
- `tsc -b` clean · `npm run lint` 0 errors (only the pre-existing `StorefrontApp.tsx` exhaustive-deps warning) · `build:dev` / `build:prod` OK with the correct single Supabase ref each.

### 7. Exact next step (tomorrow) — Step 3: Bulk Product Images UI (no uploads without approval)
1. New `src/admin/BulkProductImages.tsx` panel at the top of `/admin/media` (keep it out of `BulkImport.tsx` — `bulkCatalog.test.mjs` forbids Cloudinary code there); render from `AdminApp.tsx` `/admin/media`; styles in `admin.css`.
2. Read-only load of products (`id,title,brand,publication_status`) + existing `product_media` (primary flag) under Admin RLS.
3. Two sources: multi-select local images, and Shopify Products CSV/ZIP (ZIP read in-browser with `jszip`, already a dependency).
4. Review table: Image, Filename/Handle, Detected Brand, Detected Model, Matched Product (picker for review/multiple/conflict/unmatched), Status, Primary?, Action; counts (Files, Matched, Needs review, Unmatched, Invalid, Ready to upload) + search/filter.
5. Upload only after an explicit confirm that shows the connected environment (DEVELOPMENT/PRODUCTION); per row: re-read media → `planPrimaryAssignment` → `requestProductUploadSignature` → `uploadToCloudinary` (file or Shopify URL) → `productMediaPayload` → insert (+ `set_product_media_primary` only for explicit make-primary). Result summary: uploaded / products updated / skipped / unmatched / failed + any uploaded-but-unsaved `public_id`s.
6. Verify on localhost against DEV (matching/review only); a single-image DEV upload test only with Owner approval; PROD 82-product batch only with separate Owner approval and after DEV hosting is redeployed with `build:dev`.
- Still pending before publishing PROD products: PTA Status and Condition on all 262 variants (still `unknown`); VgoTel/ZTE brands + V70 FE Activated (see 2026-10-07 §6).

---

## 2026-10-07 — Android PROD catalog import + permanent master-import workflow

### 1. Git / branch / commit state
- Branch `feature/checkout-orders-shipping`, HEAD **`9e793c3` feat: add validated master catalog import workflow**, pushed and in sync with `origin/feature/checkout-orders-shipping` (remote `origin` = GitHub `growthifyedge/isolutions-pakistan-website`). Working tree clean before this handover edit. `master` not updated.
- Previous commits on the branch: `3dde556` navbar/trust ticker, `03e4eb3` checkout coupons, `ae4eaed` admin dashboard, `937b900` production Firebase alias.

### 2. Bulk Import — permanent "Prepare Import Workbook" workflow (in `9e793c3`)
Admin → Bulk Import now starts with **Prepare Import Workbook**:
Upload Master Excel → Detect & Normalize → Review mapping / warnings → Generate Valid Workbook → self-validation with the importer's own parser → Download Ready XLSX / Preview Generated Import → **Apply separately** (Apply is still the first and only database write).
- Rows go through the importer's own `catalogRowFromRecord` + `validateCatalogSheet`; the workbook is written by the Download Template builder (`buildCatalogWorkbook` via `buildCatalogImportWorkbook`); the exact bytes are read back with `readCatalogWorkbook` (`validateGeneratedCatalogWorkbook`). **Download/Preview stay disabled unless that self-validation passes** ("Validated with iSolutions importer"; on failure "Generated workbook failed internal validation" + parser errors).
- Master headers matched by name (case/punctuation-insensitive): required Brand, Model (/Product Title), Price (/Price PKR/PKR Price); Stock (/Stock Qty/Qty/Quantity), Warranty, Category, PTA, Condition, BH, Cycle Count, SIM, Compare-at, Delivery optional. Source Date/Action/Product Type/SKU/Slug ignored and shown as such; unknown columns listed as ignored; two columns for one field = blocking error.
- Blank stock → numeric default (input starts at **10**); explicit valid whole numbers kept (incl. 0); invalid text blocks the row.
- Duplicate v2 variant identities (Brand+title, RAM, Storage, Color, PTA, Condition, Grade, BH, CC — not Warranty/Price/SIM/Stock) block **all** members; including only one member clears it.
- Unknown brand → "Brand does not exist in target catalog: X"; category must exist and match Product Type; blocked rows start unchecked and Generate requires an explicit "Leave the N unchecked rows out" confirmation.
- Models via project `canonicalModel` (A7pro → A7 Pro, V70FE → V70 FE, Note 15pro+ → Note 15 Pro+, Phone 3A lite → Phone 3A Lite …); brand casing from the catalog (Itel → itel). Extended RAM `N+M` → physical `N GB` with a visible Warning (`physicalRamFromExtended`); other forms blocked. (The exact-template Upload Excel reader still flags extended RAM as before.)
- Action strategy: Create New Catalog / Replace Existing Catalog / Auto from target catalog (checked against existing product titles). SKU/Slug always blank (server assigns), PTA/Condition/BH/CC/SIM blank unless supplied, Mobile Phone → Karachi Only, Notes not exported.
- Header shows the reference catalog the build is connected to: DEVELOPMENT / PRODUCTION (from `supabaseEnvironmentLabel`).
- Master files written with namespace-prefixed OOXML (which ExcelJS cannot open — the cause of the earlier "could not be read as an .xlsx workbook" failures) are read via a read-only in-memory compatibility pass (`src/lib/xlsxCompatibility.ts`, `jszip`). The exact-template Upload Excel path is unchanged.
- Files: `src/lib/catalogMasterImport.ts` (new), `src/lib/xlsxCompatibility.ts` (new), `src/admin/PrepareImportWorkbook.tsx` (new), `scripts/catalogMasterImport.test.mjs` (new), `src/lib/catalogWorkbook.ts`, `src/lib/catalogSheet.ts`, `src/admin/BulkImport.tsx`, `src/admin/admin.css`, `package.json` + `package-lock.json` (`jszip ^3.10.2` declared; it was already installed via ExcelJS).

### 3. Test / build status (at `9e793c3`)
- `npm test`: **442 / 442 pass** (428 previous + 14 new). The "6 pre-existing failing tests" note in Section 12 is superseded — baseline before this work was 428/428.
- `tsc -b` clean; `npm run build` OK. Only known warnings: `lottie-web` direct `eval` (pre-existing, third-party), chunk-size (non-blocking), one `react-hooks/exhaustive-deps` lint warning in `StorefrontApp.tsx` (pre-existing).

### 4. Deployment state (proved 2026-10-08 by reading the public sites, read-only)
- **DEV hosting `isolutions-development-cb1ea.web.app`** serves `assets/index-N3NonMR3.js` = the local `dist/` build of `9e793c3` (local `dist/` built 2026-10-07 22:27, `.firebase/hosting.ZGlzdA.cache` written 22:28). Its Admin bundle contains Prepare Import Workbook.
- **⚠ The DEV-hosted build is wired to the PRODUCTION Supabase project (`nlxfwppywxumymbjkvwt`), not DEV (`acwatgxkcyrdxpcljxjb`).** `vite build` uses `.env.production.local` (PROD) by default; `.env.local` (DEV) is only used by `npm run dev`. This is why the workflow showed "Reference catalog: PRODUCTION" and how the PROD import below was run. Anyone using the DEV site's Admin is currently working on **PROD data**. Decide/fix before the next DEV deploy (e.g. `vite build --mode development` with a DEV env file for DEV hosting) — do not assume DEV hosting = DEV database.
- **PROD hosting `isolutions-pakistan-production.web.app`** still serves the older bundle `assets/index-DqKGUZ6X.js` (PROD-wired) **without** Prepare Import Workbook — no evidence of a PROD hosting deploy of `9e793c3`. No explicit PROD deploy command is recorded locally.
- No Supabase migrations were added or applied in this work.

### 5. Final PROD Android import result (Apply completed; verified read-only in PROD on 2026-10-08)
- Owner-reported Apply result: products created **82**, replaced 0; variants created **262**, updated 0, hidden 0; assigned SKUs **MB001–MB262**; products missing images **82**.
- Pre-Apply: workflow review Total 262 · Ready 261 · Warnings 1 · Blocked 0 · Included 262 rows / 82 products; generated workbook Rows 262 · Products 82 · Excluded 0 · File errors 0 · Rows needing review 0 · "Validated with iSolutions importer"; Preview Create 82 · Replace 0 · variants create 262 / update 0 / hide 0 · review 0.
- PROD database now (read-only check): 82 real products, all **draft**, all in **Mobile Phones**; 262 active variants, SKUs MB001–MB262 only, `catalog_sku_mb_seq` last_value 262 (next MB263, MB999 ceiling); stock 10 on every variant; delivery `karachi_only` on all; PTA `unknown` and Condition `unknown` on all 262 (not supplied — not fabricated); warranty "1 Year" ×261, "Official Warranty" ×1; **0 product_media rows**; 0 orders.
- Batch rules used: Action Create, Product Type Mobile Phone, Category Mobile Phones, Karachi Only, Stock 10, SKU blank (server-assigned), PTA/Condition/SIM blank, warranty from master.

### 6. Excluded / deferred Android records (NOT in PROD yet — do not forget)
- **VgoTel** (4 products / 8 rows: Onyx, New 16 Pro, New 17, Smart 9 Pro) and **ZTE** (4 products / 8 rows: A36, A56, V80 Max, V80 Pro) — brands missing from PROD (active PROD brands: Apple, Google, Honor, Infinix, itel, Motorola, Nothing, OnePlus, Oppo, Realme, Samsung, Tecno, Vivo, Xiaomi; DEV has them as `Vgotel` and `ZTE`). Import later, after the Owner adds the brands in PROD. ZTE A36 RAM correction: 4+8GB → **4 GB**.
- **Vivo V70 FE 8/256 Silver Rs 110,000 "Activated" (activation date 25-Apr-2026)** — same v2 identity as the normal 8/256 Silver when PTA/Condition are blank; create later as a separate/special Admin product (Owner decides title and facts; DEV precedent "Vivo V70 FE 8/256 Silver Activated").
- Imported normal V70 FE (product "Vivo V70 FE"): 8/256 Silver Rs 119,500 (MB259), 12/256 Blue Rs 137,000 (MB260), 12/256 Silver Rs 137,000 (MB261).
- Realme Note 60x physical RAM used: 3+5GB → **3 GB**, 4+4GB → **4 GB**.
- The original master `iSolutions_Android_Catalog_2026-09-14_final_v2.xlsx` and the PROD template were no longer in Downloads on 2026-10-07; a snapshot of the 279 master rows exists only in git-ignored `scratch/android-prod-upload/master-snapshot-279.json`. Tablets (5), keypad phones (22) and the held Tecno Spark 50 Pro row from that master were never part of this batch.

### 7. Current catalog state
- **PROD:** 82 draft Android Mobile Phone products / 262 variants, no images, PTA/Condition unresolved → nothing publishable yet.
- **DEV:** still holds its earlier test/working catalog (≈116 products incl. the earlier Android list, Vivo V70 FE Activated/Non-Active test products) — keep it; no cleanup until the Owner starts that phase.

### 8. Exact next task — Bulk Product Images
Goal: a reusable Admin **bulk image assignment** workflow (not 82 manual one-by-one uploads).
- Owner uploads many images / a folder / a ZIP; filenames identify Brand + Model (e.g. `Samsung-A07.jpg`, `Samsung-A17.jpg`, `Vivo-V70-FE.jpg`, `Nothing-Phone-3A-Pro.jpg`).
- Match to existing products (reuse the importer's normalization: brand casing, `canonicalModel`, `catalogSlug`); statuses **Matched / Unmatched / Multiple matches – Review**; never auto-assign ambiguous matches; Owner reviews before upload.
- Bulk upload to Cloudinary through the existing signed Edge Function path, then assign as **primary** product image; start with one primary image per product; colour/variant-specific images later.
- **Before writing code, inspect:** `src/admin/MediaManager.tsx`, `src/admin/MediaLibrary.tsx`, `src/lib/cloudinary.ts`, the signed-upload Supabase Edge Function(s), `product_media` schema + primary-image rules/constraints (Phase 3B migrations, `202609100001_product_media_color_assignments.sql`), `validate_product_for_publication`, and any existing bulk-media code. Cloudinary secrets stay in Edge Function secrets only; no binaries in Postgres/Git/Hosting.
- Resolve the DEV-hosting-points-at-PROD issue (Section 4 above) before any further DEV deploy.
- Publishing will additionally need PTA Status and Condition set on every active variant (currently `unknown`) — images alone will not make these products publishable.

### 8b. Bulk Product Images — DEV bulk uploader (implemented 2026-10-10, UNCOMMITTED, bulk run NOT yet performed)
- **Verified earlier:** the one-product DEV upload test passed end-to-end for **Motorola Moto Edge Fusion** (Cloudinary upload, 2 `product_media` rows = 1 Primary + 1 gallery, sort_order, URLs, read-back, no duplicates). That product now has **2 DEV media rows** and is an existing-media product (default mode "Skip", excluded from Select all eligible, blocked if included).
- **Replaced:** the temporary one-product test (`devImageUploadTest.ts`, its panel and test file) is gone. New: `src/lib/devBulkImageUpload.ts` (guard, plan, runner, verification) + `scripts/devBulkImageUpload.test.mjs`. The disabled "Apply Selected Images" button is removed; there is NO production upload option.
- **Owner flow:** Load Shopify ZIP/CSV → review/resolve (Confirm Match, Use This Source Set, Choose Product) → add local images in Missing Images → **Select all eligible** (or Deselect all / Keep only this set) → check Selection Summary → **Upload Selected Images to DEV** → confirm dialog → progress → result. Review controls are locked (`<fieldset disabled>`) during a run; a latch prevents double submit.
- **Eligibility:** DEV Supabase `acwatgxkcyrdxpcljxjb` exactly (PROD/unknown/lookalike blocked, re-checked inside the runner per product); ≥1 included set; each included set Matched/Confirmed with one confirmed product, no unresolved Review/Multiple/Conflict/Invalid, ≥1 valid selected image with a valid source, one Primary unless the product already has one; existing-primary products need an explicit "Add images" or "Add and make primary". One concise blocking reason is shown.
- **Execution:** product by product. Before each product: environment re-check and a fresh `product_media` read; if count/primary differ from the review → blocked with "Media changed since review — re-review required" and nothing is written. Per image: signature → Cloudinary (Shopify https URL or File) → payload validation → `product_media` insert (`variant_id` null). "Add and make primary" inserts as gallery, then calls the existing `set_product_media_primary` RPC (old primary stays as gallery). Never deletes/replaces media, never publishes, no price/variant/inventory writes.
- **Failures:** a failing product stops only itself (Failed if nothing saved, Partial if some rows saved or an orphan exists); the batch continues. Orphaned Cloudinary `public_id`s are listed and never auto-deleted. Final summary: attempted/verified/failed/partial/saved-not-verified/blocked, images uploaded/failed, orphans. "DEV upload verified" only if every product verified.
- **Verification per product:** row count = before + inserted; existing rows kept; inserted rows exist; exactly one primary (new Primary, or the old one for Add Images); sort_order; https secure_url; no duplicate ids/public_ids; old primary demoted-not-deleted for make-primary. Status Verified only after read-back passes.
- **After a run:** verified sets are un-included and the DEV catalog is re-read, so freshly uploaded products are recognised as existing-media.
- **Validation:** `npm test` 509/509, `tsc -b` clean, lint 0 errors (1 pre-existing StorefrontApp warning), `build:dev` (only DEV ref) and `build:prod` (only PROD ref) OK; `dist/` holds the DEV build. Localhost: module loads, no new code errors; Admin needs a login so the signed-in UI was not exercised by Claude.
- **Limitations:** no automatic duplicate merging; a changed product is blocked, not auto-reconciled; orphaned assets need manual cleanup; PROD upload is intentionally not built.
- **Next Owner action:** on localhost sign in → Admin → Media → Bulk Product Images, load the ZIP, resolve what you want, Select all eligible, read the Selection Summary and "Ready: N images for M products", click Upload Selected Images to DEV and send me the result. No commit/push/deploy yet.

### 9. Safety / business rules needed tomorrow
- Mobile Phone SKU prefix **MB**; SKUs assigned server-side only, immutable, never reused (per-prefix sequences, max 999).
- One Products row = one variant; product identity = Brand + title (case-insensitive); Replace Existing hides (never deletes) active variants absent from the file.
- Server import limits: 500 products / 5,000 variants per import. New products import as **draft**; images not required for import.
- Publication requires an active real category, active variant(s) with price > 0, delivery scope, PTA ≠ unknown, Condition ≠ unknown, a warranty, and a valid primary Cloudinary image.
- Mobile Phones are Karachi Only; Android (non-Apple) phones default to "1 Year" warranty unless an explicit warranty is supplied (explicit values such as "Official Warranty" are never overwritten).
- Never fabricate PTA / Condition / SIM. Read-only PROD checks: `npx supabase db query --linked --project-ref nlxfwppywxumymbjkvwt -f <file>.sql` with `begin transaction read only; … rollback;` (local link stays on DEV). No DEV/PROD writes, imports, migrations, deploys, commits or pushes without explicit Owner approval.

---

> **Note on how this project gets shipped:** Git commit state and database/hosting deployment state are independent. This project's workflow applies Supabase migrations by pasting them into the live Supabase SQL Editor, and deploys Firebase Hosting via the Firebase CLI — both can happen without a Git commit existing for the change. Do not infer live deployment/migration status from `git log`/`git status` alone; verify the live systems directly (see Section 3).

---

## 1. Project Overview

- **Brand:** iSolutions Pakistan
- **Type:** Ecommerce storefront + Admin Studio
- **Stack:** React + Vite + TypeScript, Supabase (Postgres/Auth/RLS/Edge Functions), Cloudinary (media), Firebase Hosting (development environment deployment target)
- This is an established, in-progress production-style project. Do not rebuild, restart, or broadly refactor — continue from current state.

## 2. Important Paths / URLs

- Project root: `E:\iSolutions Pakistan-Website`
- Local dev: `npm run dev` → `http://localhost:5173`
- Storefront checkout: `http://localhost:5173/checkout`
- Order success: `http://localhost:5173/order-success`
- Admin: `http://localhost:5173/admin`
- Admin Orders: `http://localhost:5173/admin/orders`
- Firebase development URL: `https://isolutions-development-cb1ea.web.app` (Firebase project `isolutions-development-cb1ea`) — last deployed with the delivery-fee frontend (see Section 3).
- Admin Bulk Import: `http://localhost:5173/admin/bulk-import` (Bulk Upload v2 staging, see Section 16)
- Supabase project ref: `acwatgxkcyrdxpcljxjb`

## 3. Current Deployment State

**Checkout status: FINAL / VERIFIED / LOCKED** (Checkout, Orders, Shipping Methods, delivery fees).

- **Supabase migration `202609230001_checkout_standard_delivery_fee.sql` is APPLIED to the live database** (applied manually via the SQL Editor). Verified live, independent of Git:
  - Read-only RPC probe with an empty customer name → `HTTP 400 customer_name_required` (11-arg function present, normal validation).
  - Brandless orderability probe (no insert — valid customer fields + deliberately invalid city, so every item is validated and the city check fails before any `INSERT`): brandless "Clear Mobile Case" → `delivery_city_invalid` (passed orderability), branded Apple charger control → `delivery_city_invalid`, nonexistent variant → `variant_not_orderable`. Only `202609230001` restores the optional-brand LEFT JOIN, so this confirms it is live.
  - Real test order **ISP-ORD-000003** (see Section 13) stored `delivery_fee_minor = 20000`, `shipping_surcharge_minor = 0`, `total_minor = 719900`.
- **Firebase development hosting was redeployed with the delivery-fee frontend** (build of commit `2e42146`, bundle `index-Dq8R6hFB.js`) and verified on the hosted site: Rs 9,999 Standard Rs 200 / Fast Rs 400, Rs 10,000 Standard FREE / Fast Rs 200, no "To be confirmed" text anywhere in the served bundle.
- **The Bulk Upload v2 commits (`2ec8f00`, `32a34cd`, `d8a7859`) are NOT deployed.** They only change Admin Bulk Import; the storefront bundle is unaffected. Deploy only when explicitly asked.
- Git: all work is committed locally on branch `feature/checkout-orders-shipping` — checkout/orders/shipping (`ce92dd9`, `15c8e17`, `4534fa8`, `6aec780`, `2e42146`) and Bulk Upload v2 (`2ec8f00`, `32a34cd`, `d8a7859`, plus the handoff update commit). `master` is untouched at `885059e`. **No Git remote is configured**, so nothing has been pushed. *(Superseded 2026-10-07: remote `origin` now exists and the branch is pushed up to `9e793c3` — see the top section.)*
- Earlier history: `202609220003_checkout_shipping_methods.sql` (Standard/Fast shipping methods, 11-arg RPC) was applied live earlier and the Firebase dev site was redeployed with that build (user-confirmed "Deployed all good"). Its original below-threshold fee handling is superseded by `202609230001`.

## 4. Locked Business Rules

**Delivery eligibility (do not change):**
- Mobile phones: Karachi only
- Gadgets/accessories: nationwide Pakistan
- Mixed cart containing any Karachi-only mobile: entire order becomes Karachi-only (no split shipments, no "Other city" option)

**Shipping and delivery fees (FINAL / VERIFIED / LOCKED):**
- Two methods: Standard Delivery, Fast Delivery. Fees are based on the merchandise subtotal before shipping.

  | Subtotal | Standard Delivery | Fast Delivery |
  |---|---|---|
  | Below Rs 10,000 | Rs 200 | Rs 400 total (Rs 200 base + Rs 200 Fast surcharge) |
  | Rs 10,000 or above | FREE | Rs 200 (Rs 0 base + Rs 200 Fast surcharge) |

- Minor units (paisa): Rs 10,000 = 1,000,000; Rs 200 = 20,000; Rs 400 = 40,000
- `delivery_fee_minor` is the final fee (base + surcharge) and is always known for new orders; `shipping_surcharge_minor` is 20,000 for Fast and 0 for Standard (already included in `delivery_fee_minor`)
- Shipping method selection never changes geographic eligibility — Fast Delivery cannot bypass the Karachi-only rule
- Constants live in `src/lib/orders.ts` (`FREE_STANDARD_DELIVERY_THRESHOLD_MINOR`, `STANDARD_DELIVERY_FEE_MINOR`, `FAST_DELIVERY_SURCHARGE_MINOR`, display helper `calculateDeliveryFeeMinor()`) and are mirrored as literals inside the SQL RPC — client-submitted fees/totals are never trusted; the server recalculates everything from authoritative catalog prices

**Payments:**
- Active: Cash on Delivery, Bank Transfer
- Coming Soon (disabled tiles): Credit/Debit Card, Installments

## 5. Checkout State — FINAL / VERIFIED / LOCKED

File: `src/StorefrontApp.tsx` (`CheckoutPage`, `OrderSuccessPage`)

- 3-step sticky progress indicator: Customer Details → Delivery Details → Payment Method (IntersectionObserver-driven active step)
- Customer Details: Full Name, WhatsApp/Phone, optional Email
- Delivery Details: City (locked to Karachi and hidden dropdown when cart requires it; otherwise Karachi / Other city in Pakistan), conditional "City Name" field when Other city is selected, Area/Landmark, Full Delivery Address, Order Notes
- Delivery eligibility notice (karachi / mixed / nationwide messaging) — unchanged, locked
- **"Delivery Method" section** (between the eligibility notice and Payment Method) — two selectable cards:
  - Standard Delivery: "FREE" (green badge) at/above Rs 10,000; "Rs 200" (coral badge) below it, with "Free on orders Rs 10,000 or above."
  - Fast Delivery ("Priority" label): "Rs 400" below Rs 10,000 with "Rs 200 delivery + Rs 200 Fast surcharge."; "Rs 200" at/above Rs 10,000 with "Priority delivery for an additional Rs 200."
  - A threshold hint line above the cards: "Add Rs X more to unlock FREE Standard Delivery." / "You've unlocked FREE Standard Delivery." once qualified
  - Default selection: Standard Delivery (never defaults to paid Fast)
- Payment Method: Cash on Delivery / Bank Transfer selectable tiles; Credit/Debit Card and Installments shown disabled as "Coming soon"
- Order Summary (right rail): Subtotal, Delivery Method, Delivery (always a known final fee: FREE / Rs 200 / Rs 400), and Total (subtotal + delivery). Helper line: "Your delivery fee is confirmed above."
- Place Order → calls `createStorefrontOrder()` (`src/lib/orders.ts`) → Supabase RPC `create_storefront_order` → on success, confirmation is saved to `sessionStorage`, cart is cleared (`clearStorefrontCart()`), redirect to `/order-success`
- `/order-success`: reads the saved confirmation (privacy-scoped — only available immediately after checkout), shows Order number, Payment method, Subtotal, Delivery Method, the server-calculated final Delivery fee (FREE / Rs X), Total, and (if Fast was selected) a "Fast Delivery selected (includes Rs 200 priority surcharge)" note

## 6. Order Backend

Tables (from `202609200001_checkout_orders_phase_1.sql`, extended by `202609220003_checkout_shipping_methods.sql`; RPC finalized by `202609230001_checkout_standard_delivery_fee.sql` — all **applied and live**):
- `public.orders` — customer/delivery/payment fields, `subtotal_minor`, `delivery_fee_minor` (final fee = base + surcharge; always set for new orders, NULL only on legacy orders created before `202609230001`), `total_minor`, `status`, `shipping_method` (`standard`/`fast`, check-constrained) and `shipping_surcharge_minor` (bigint, default 0)
- `public.order_items` — immutable per-line snapshots (title, SKU, variant attributes, price, delivery scope, image) captured at order time, independent of later catalog changes
- `public.storefront_order_number_seq` → order numbers formatted `ISP-ORD-000001` style

RPC: `public.create_storefront_order(...)`
- `SECURITY DEFINER`, `set search_path = ''`, all references fully qualified
- Validates: customer fields, email format, payment method, shipping method, item array shape/limits/duplicates
- Resolves authoritative price/delivery-scope/publication/stock per variant server-side — client only sends `variant_id` + `quantity`
- Optional brand: `LEFT JOIN brands` + `(brand_id IS NULL OR brand valid)` — restored by `202609230001` after `202609220003` had accidentally reverted it to an inner join
- Enforces Karachi-only / nationwide / mixed classification from real delivery scopes, not client claims
- Computes the final delivery fee server-side per the rules in Section 4 (base Rs 200 below Rs 10,000 / Rs 0 at or above, plus Rs 200 for Fast) — client cannot submit a fee or total
- Inserts `orders` + `order_items` atomically, returns safe confirmation data (no general table access)
- `anon`/`authenticated` only have `EXECUTE` on the RPC; direct `INSERT`/`UPDATE`/`DELETE`/general `SELECT` on `orders`/`order_items` is revoked. Admin (`is_catalog_admin()`) has `SELECT` on both and `UPDATE` on `orders` (status only, via RLS policy, not column-restricted at the DB level but the Admin UI only ever writes `status`)

## 7. Brand Rule (Locked)

- `brand_id` may be `NULL` — brandless published products are fully supported in both Admin and the public catalog
- If a brand **is** assigned, it must exist, have `data_class = 'real'`, and `is_active = true` for the product to be orderable
- Orderability check uses `LEFT JOIN brands` + `(brand_id IS NULL OR brand valid)` — do not reintroduce a mandatory-brand `INNER JOIN` or NOT NULL constraint

## 8. Admin Orders

File: `src/admin/AdminOrders.tsx`, route `/admin/orders`, security via existing Admin auth + `is_catalog_admin()` + RLS (no service-role key in browser).

Current features:
- Orders list, newest first; search by order #/customer/phone; filters for status/payment/city with clear-filters; loading/empty/filtered-empty/error+retry states
- Order detail panel: Customer, Delivery (Destination, Classification, Shipping Method, Address, Area/Landmark, Notes), Order items (snapshot-based, never live product data), Totals (Subtotal, Delivery Method, Delivery Fee — the stored final fee: FREE / Rs X; legacy orders with no stored fee show "Not recorded (legacy order)" — and Total)
- No manual delivery-fee editing (by design)
- Status update dropdown (`new → confirmed → processing → completed → cancelled`), persists via Supabase update, confirmed to survive a page refresh
- **Admin Order Detail header layout was fixed this project and must not be reverted.** Root cause history: the header previously broke because CSS Grid tracks with `fr` units hit a Chromium subpixel/zoom text-wrap bug, and separately because a **global, unscoped `header { ... }` selector in `src/styles.css`** (the storefront's own sticky-nav CSS) was leaking into `.order-detail > header` since the admin rule didn't explicitly override every property the global rule set. The fix in `src/admin/admin.css` (`.order-detail > header` block) now explicitly resets `display`, `height`, `grid-template-columns`, `padding`, `justify-content`, `align-items`, `box-shadow`, `z-index`, `background` so nothing from the global header rule can leak through again. **Do not remove these explicit resets, and do not reintroduce a grid/flex layout for this header without keeping full property resets.**

## 9. Migrations

Applied to live Supabase (do not edit retroactively):
- `202609200001_checkout_orders_phase_1.sql` — creates `orders`/`order_items`, order number sequence, original `create_storefront_order` RPC
- `202609220001_checkout_optional_brand_fix.sql` — fixes brandless-product orderability (`LEFT JOIN brands`)
- `202609220002_admin_order_status_workflow.sql` — adds `confirmed`/`processing`/`completed`/`cancelled` statuses
- `202609220003_checkout_shipping_methods.sql` — adds `shipping_method`/`shipping_surcharge_minor` columns + constraints, replaces `create_storefront_order` with the 11-arg version that accepts `p_shipping_method`. (It unintentionally reverted the brand join to an inner join — fixed by the next migration.)
- `202609230001_checkout_standard_delivery_fee.sql` — **applied via the Supabase SQL Editor and verified live (see Section 3).** `create or replace` of the same 11-arg `create_storefront_order` (signature, `SECURITY DEFINER`, `search_path = ''`, grants unchanged): sets the Rs 200 base delivery fee below Rs 10,000 so `delivery_fee_minor` is always known for new orders (Section 4), and restores the optional-brand `LEFT JOIN` so brandless published products remain orderable. Also updates the `delivery_fee_minor`/`shipping_surcharge_minor` column comments.

**Rule for all future changes:** never edit an applied migration file. Always create a new migration with the next sequential timestamp prefix. Note that this project applies migrations via the Supabase SQL Editor, not necessarily `supabase db push` — a migration file being untracked/uncommitted in Git does not mean it hasn't been applied live; verify with a read-only check (e.g. probe the RPC/table via the REST API) rather than assuming from Git state.

## 10. Important Files

- `src/StorefrontApp.tsx` — storefront routes including `CheckoutPage`, `OrderSuccessPage`
- `src/styles.css` — global storefront CSS (also loaded on `/admin` routes via `src/main.tsx` — see the header-leak note in Section 8 before adding any new bare-tag selectors here)
- `src/lib/cart.ts` — client cart (localStorage key `isolutions-storefront-cart`)
- `src/lib/orders.ts` — `createStorefrontOrder()`, shipping/order confirmation types, delivery-fee constants and `calculateDeliveryFeeMinor()` display helper
- `src/lib/storefrontContact.ts` — centralized WhatsApp contact config (locked design)
- `src/admin/AdminOrders.tsx` — Admin Orders list/detail
- `src/admin/AdminApp.tsx` — Admin shell/routing/auth wrapper
- `src/admin/admin.css` — Admin-only styles
- `supabase/migrations/202609200001_checkout_orders_phase_1.sql`
- `supabase/migrations/202609220001_checkout_optional_brand_fix.sql`
- `supabase/migrations/202609220002_admin_order_status_workflow.sql`
- `supabase/migrations/202609220003_checkout_shipping_methods.sql`
- `supabase/migrations/202609230001_checkout_standard_delivery_fee.sql` (applied and live; current `create_storefront_order` definition)
- `src/lib/catalogSheet.ts` — Bulk Upload v2 `CatalogSheetRow` contract, `normalizeStockLines()`, staging profiles (Section 16)
- `src/lib/catalogWorkbook.ts` — Bulk Upload v2 Excel writer/reader, validation, category mapping, bridge into the Bulk Import preview (Section 16)
- `src/admin/BulkImport.tsx` — Admin Bulk Import screen (legacy import + v2 Excel staging block)
- `src/lib/bulkCatalog.ts` — legacy bulk parser/preview helpers (still used by the legacy import path)

## 11. Locked / Do Not Touch Without Explicit Instruction

- Header/navigation (desktop sticky header, mobile compact header)
- Search drawer
- Wishlist drawer
- Cart drawer
- WhatsApp floating button (`src/lib/storefrontContact.ts` is the single source of truth)
- Homepage locked sections (legacy tech block and old laptop promo stay removed; Home About section stays restored)
- Footer
- Checkout, Orders, Shipping Methods and delivery-fee rules (Sections 4–8) — FINAL / VERIFIED / LOCKED
- Checkout visual system / design language (`.checkout-card`, `.checkout-payment-tile`, `.checkout-shipping-*`, `.checkout-summary*` in `src/styles.css`)
- Admin Order Detail header CSS fix (Section 8) — do not revert to a grid/flex layout without full property resets
- All applied migrations (Section 9)

## 12. Known Non-Blocking Warnings

- `react-hooks/exhaustive-deps` warning in `src/StorefrontApp.tsx` (~line 2924 at last check) for a `useEffect` missing `collection.*` dependencies — pre-existing, not introduced by recent work
- `lottie-web` direct-`eval` warnings during `vite build` (from the `lottie-web` package itself, not project code)
- "Some chunks are larger than 500 kB after minification" build warning (pre-existing, not addressed — would need code-splitting if ever tackled). `exceljs.min` (~930 kB) is its own lazily loaded Admin-only chunk.
- *(Superseded 2026-10-07: the full suite is 442/442 passing at `9e793c3`.)* `npm test`: **6 pre-existing failing tests** (source-text assertions that drifted from earlier committed code, e.g. they expect `persistChangedVariantPrices` but the code is `persistChangedVariantPricing`): `batchDefaultsReadiness` "inventory default 10 does not regress"; `bulkInventoryAutomation` "new variant with omitted inventory…" and "Bulk Preview renders default…"; `phase4` "storefront does not import the fictional mock catalog", "variants remain explicit rows…", "variant create, save, reload…". They fail identically on a clean checkout without the Bulk Upload v2 work. Not fixed yet — review each (stale vs real regression) before changing.
- `npm audit`: moderate `uuid` advisory (GHSA-w5hq-g745-h8pq) via `exceljs` 4.4.0. It affects uuid v3/v5/v6 with a buffer argument; ExcelJS only calls `uuid` v4 without a buffer, so it is not reachable. Do not run `npm audit fix` (it downgrades ExcelJS to 3.4.0).

## 13. Latest Validation

- `npm run lint` → pass, only the pre-existing warning above
- `npm run build` (`tsc -b && vite build`) → pass, only pre-existing lottie-web/chunk-size warnings
- UI verification directly against `http://localhost:5173/checkout` (no static repros):
  - Rs 9,999 + Standard → Delivery Rs 200, Total Rs 10,199
  - Rs 9,999 + Fast → Delivery Rs 400, Total Rs 10,399
  - Rs 10,000 + Standard → FREE, Total Rs 10,000
  - Rs 10,000 + Fast → Delivery Rs 200, Total Rs 10,200
  - Accessory-only cart → nationwide notice, both city options; mobile-only cart (+ Fast) → Karachi-locked, no Other city; mixed cart → Karachi-only mixed notice
- Supabase migration `202609230001` → **APPLIED** via SQL Editor and verified live (read-only RPC probe + brandless orderability probe, see Section 3)
- **Latest real verified order: ISP-ORD-000003** (live Supabase, placed via the real checkout)
  - 1 × Apple 20W USB-C Charger, Karachi, Standard Delivery, Cash on Delivery
  - Subtotal Rs 6,999 (authoritative DB price) · Delivery Rs 200 (`delivery_fee_minor = 20000`, `shipping_surcharge_minor = 0`) · Total Rs 7,199 (`total_minor = 719900`)
  - Checkout, Order Success and Admin Orders all showed the same stored values
  - Order status set to **Cancelled** in Admin Orders; persistence after refresh verified
- Brandless check: published brandless "Clear Mobile Case" passes server-side orderability (no order created)
- Firebase development hosting → redeployed with the delivery-fee frontend and verified on the hosted site (Section 3)

## 14. Currently NOT Implemented / Future Only

- Inventory deduction/reservation on order
- Courier/shipping API integration
- Payment gateway (Credit/Debit Card, Installments)
- Bank transfer receipt/proof verification
- Automated email/SMS/WhatsApp notifications
- Invoices
- Returns/refunds
- Customer accounts
- Internal admin notes on orders
- Manual admin delivery-fee editing

## 15. Instructions for the Next Session

- Read this file (`CLAUDE_HANDOFF.md`) first, before exploring the codebase.
- Checkout, Orders, Shipping Methods and delivery fees (Sections 4–8) are FINAL / VERIFIED / LOCKED and deployed — do not redo them or re-apply their migrations.
- Current active work stream is **Bulk Upload v2** — see Section 16 for the state, locked rules and the exact next steps.
- Inspect current code before editing — do not guess.
- Do not rebuild, restart, or broadly refactor the existing architecture.
- Do not redo work that's already complete (see Sections 4–10 for what's done).
- Validate UI changes against the real running app (`http://localhost:5173` and `/admin/orders`), not static HTML repro pages.
- Do not deploy to Firebase unless explicitly asked.
- Do not edit applied migrations — always add a new one.
- Do not assume Git history reflects live deployment/migration state on this project — verify live systems directly (read-only) before concluding something is or isn't live.
- Keep changes minimal and targeted to the specific request; don't touch the locked areas in Section 11 without explicit instruction.
- Run `npm run lint` and `npm run build` after any meaningful code change.

## 16. Bulk Upload v2 (Admin Bulk Import) — state as of 2026-09-24 (historical)

> *Superseded 2026-10-07:* categories were finalized (Mobile Phones / Accessories / Gadgets > Laptops, Tablets), Phase 2 shipped (`apply_catalog_bulk_import_v2`, server-assigned MB/AC/GD/MC/IP SKUs, used-phone facts, SIM Configuration, Replace Existing hide/reactivate), Excel Apply is enabled, the Prepare Import Workbook flow was added, and the first PROD Android import is done. The SKU format below (`APPLE-IPHONE-…`) and the "Next steps" list are obsolete. See the top section for current state.

### Locked workflow
Rough Data → Normalize → Generate fixed Excel → Owner review/edit → Upload Excel → Preview → Create / Replace Existing → Import → Upload Images → Publish

### Completed (committed locally, not deployed, no DB changes)
- **Phase 1A — stock normalizer** (`2ec8f00`): `src/lib/catalogSheet.ts`
  - `CatalogSheetRow` contract + per-field status (`explicit` / `inferred` / `default` / `blank` / `needs_review`) + row review reasons
  - `normalizeStockLines(text, { brands })` parses lines like `Samsung A16 6/128 Black; 42500` and `iPhone 15 Pro 256 Natural; 265000; Used; Non-PTA; BH 89%; Cycles 312` (also `@` separator, `Qty/Stock N`, `PTA Approved`, `Non-PTA`, `Brand New`/`Box Pack`, `Used`, `BH 89`/`BH 89%`, `Cycle`/`Cycles`, comma / `Rs` / `k` prices, brand heading lines)
  - Model excludes brand; Product Title = Brand + Model; slug/SKU deterministic and case-insensitive; **canonical model casing** (iPhone, iPad, Galaxy, Redmi, Poco, Pixel, SE/FE/XL, 4G/5G, upper-cased codes like A16/S25/X7)
  - Brands only from the supplied active-brand list (+ model families Galaxy→Samsung, Redmi/Poco→Xiaomi, iPhone/iPad/MacBook/AirPods→Apple, Pixel→Google, only if that brand is active). Unknown brand → Needs Review. Never creates brands.
  - **Stock default = 10**; explicit Qty/Stock overrides
  - **Used phones:** Condition base = `used`, Condition Grade = `A++`, optional Battery Health (1–100), optional Cycle Count (≥0), PTA Approved / Non-PTA. Blank BH/CC stay blank. No JV field.
  - Generated SKU includes PTA/condition/BH/CC tokens, e.g. `APPLE-IPHONE-15-PRO-256-NATURAL-NONPTA-USED-BH89-C312`
- **Phase 1B — Excel staging** (`32a34cd`): `src/lib/catalogWorkbook.ts`, `exceljs` 4.4.0 (dynamic import, separate chunk)
  - Workbook sheets: **Products** (fixed 20 columns: Action, Product Type, Brand, Model / Product Title, RAM, Storage, Color, PTA Status, Condition, Battery Health, Cycle Count, Warranty, Delivery Scope, Price, Compare-at Price, Stock, SKU, Category, Slug, Notes), **Specifications** (Product Key = slug, Section, Specification Name, Specification Value), hidden **Lists** (DB brands/categories + fixed dropdown lists + template marker `isolutions-catalog-v1`)
  - Text-formatted RAM/Storage/SKU/Slug, numeric PKR prices, frozen header, autofilter, dropdown validation, colour flags (red review / yellow inferred / orange required-blank)
  - Reader: header matching case-insensitive; missing sheet/column or wrong template = blocking error; blank Stock → 10; unknown dropdown values / unknown brand or category → Needs Review; duplicate SKU (case-insensitive) and duplicate variant (incl. PTA/condition/BH/CC) → Needs Review; spec rows must reference a Products slug
  - Admin UI (`/admin/bulk-import`, top block "Bulk Upload v2 · Excel staging"): raw stock textarea, **Normalize & Preview**, **Generate Excel**, **Download Blank Template**, **Upload Excel**; feeds the existing preview with **CREATE / REPLACE EXISTING / NEEDS REVIEW** product statuses
  - **Excel/raw staging is preview only — Apply is disabled for staging data until Phase 2.** The legacy structured/CSV import path is unchanged.
- **Staging validation + profiles** (`d8a7859`)
  - Staging profile dropdown: **None / Mixed Stock** (default) and **Android Box Pack / PTA Approved** (fills blanks only: Product Type Mobile Phone, Condition Brand New, PTA Approved, Delivery Karachi Only; explicit row values always win; Stock stays 10 unless Qty given). Applies to the raw-stock path (and is written into generated Excel), not to uploaded Excel.
  - Staging preview requires only SKU, Price, Stock (`catalogStagingMissingFacts`). **Blank Warranty / PTA / Condition / BH / CC do not block staging.**
  - **Mobile Phone delivery auto-resolves to Karachi Only**; Mobile Phone + Nationwide → Needs Review.
  - **Category mapping uses existing active DB categories only** (`categoriesForProductType` in `catalogWorkbook.ts`); exactly one match required, otherwise Needs Review. **No automatic category or brand creation.**
- Tests: `scripts/stockNormalizer.test.mjs` (15) + `scripts/catalogWorkbook.test.mjs` (17) = **32/32 pass**. Run: `node --test scripts/stockNormalizer.test.mjs scripts/catalogWorkbook.test.mjs`
- **Not yet browser-tested on the real Admin page** (needs an Owner admin sign-in). ExcelJS itself was verified in the browser (dev server + production build chunk).

### LOCKED FINAL CATEGORY DESIGN (first task next session — not done yet)
- Main categories: **Mobile Phones**, **Accessories**, **Gadgets**
- Product Types: **Mobile Phone, Accessory, Gadget, Tablet, Laptop**
- Intended mapping: Mobile Phone → Mobile Phones · Accessory → Accessories · Gadget → Gadgets · iPad / Tablet → Gadgets · MacBook / Laptop → Gadgets
- **The live database does not match yet.** Active real categories seen via the public API on 2026-09-24: `Accessories`, `Laptops`, `Mobile Accessories`, `Smartphones` (no "Mobile Phones" or "Gadgets" category; "Accessories" vs "Mobile Accessories" is ambiguous). Admin may see additional inactive/development categories.
- Code impact when resolved: update `PRODUCT_TYPE_CATEGORY_NAMES` in `src/lib/catalogWorkbook.ts` (Tablet/Laptop → Gadgets), add `Laptop` to `CatalogProductType` / `CATALOG_LISTS.productType`, and update tests. Category changes are a DB change (new migration or Owner-approved data change) and may affect storefront collections, filters and delivery-scope defaults — inspect `src/lib/collections.ts` and storefront category usage first. **Do not change categories without an explicit Owner decision.**

### Locked rules for Phase 2 (not implemented yet)
- **Replace Existing:** the latest imported variant set is final truth for that product; missing old variants become **inactive (`is_active = false`), never hard-deleted**; matching must include inactive variants so re-imported ones are reactivated; preserve product specs, media, SEO/content and historical order integrity (`order_items.variant_id` is `on delete restrict`; public reads, `search_public_catalog` and checkout already ignore inactive variants). Products not in the file are untouched.
- **Specs:** product/model level, saved once per model, reused on later stock refresh; normal Replace Existing must not overwrite specs; new models will later need specification enrichment.
- **Media:** manual image upload after import; existing media preserved; importer never deletes media.
- **Blank optional values** stay blank and never erase existing optional values unless an explicit clear action exists; only the locked Stock = 10 default may be applied.
- New products are created as drafts; publish only after validation (primary image required).

### Next steps (in order)
1. Finalize the category structure/mapping above (Owner decision + DB change + mapping code/tests).
2. Browser-test the current Phase 1B staging page with an Owner admin sign-in (both profile examples, Generate Excel → edit → Upload → preview statuses, incl. REPLACE EXISTING for an existing product).
3. Then design/implement Phase 2:
   - DB support for Condition Grade (A++), Battery Health, Cycle Count on `product_variants` (+ variant uniqueness key including them) — new migration
   - New `apply_catalog_bulk_import_v2` RPC with Create / Replace Existing (keep the current RPC for rollback)
   - Safely deactivate missing variants (no hard delete); reactivate re-imported ones
   - Enable actual Excel Apply/import in the UI
   - Decide how blank PTA / Condition / Warranty are handled at import vs publish (the current RPC requires them)
