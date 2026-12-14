# Portfolio Context

Updated: 2026-12-11. Read `AGENTS.md`.

## Current Task

- Dec 14 homepage rollout approved. Revamp moved to `/` with PCB, proof strip and localized enquiry. Next 16.3.7 build, 53 checks and desktop/mobile smoke passed. Pending push and production route checks; Vercel CLI auth denied sender settings read. Earlier revamp at `feature/client-revamp` and copy at `.preview/client-copy-before-story/`.
- Objective: implement the agreed testimonials first draft, including public presentation and admin management. Owner: docs/testimonials-feature.md on feature/testimonials.
- Status: Parent review active in the task order on feature/testimonials.
- Completed: Separated the testimonials draft from the independent maintenance changes.
- Scope/approval: local first-draft code, design and migration authorized. Testimonials database/Storage promotion awaiting user approval; local branch commit authorized; no remote writes, push or deployment. Cleanup completed.
- Verification: 34 focused tests passed, and the live PCB gzip response decoded and parsed. Remote database/Storage unverified.
- Remaining: follow the ordered task table below.

| Order | Task | State | Exit condition |
| ---: | --- | --- | --- |
| 1 | Clean up untracked work | done | Upwork retained/ignored, other untracked files removed, candidate dependencies unwired. |
| 2 | Design testimonials feature | done | Agreed public layout, admin editor and optional LinkedIn profile saved in docs/testimonials-feature.md. |
| 3 | Implement agreed testimonials design | done | Separated 4:5 frames, no arrows/dots and affected checks complete. |
| 4 | Review first draft and enable persistence | active | User design review, approved remote migration and authenticated database/Storage/cache verification. |

Loading investigation is deferred. User-reported >10s visible skeleton followed by content before PCB remains unresolved; earlier checks did not reproduce that natural sequence. The local candidate and untracked investigation reports were removed at user request. Retained release records: docs/releases/2026-11-06-public-loading.md and docs/releases/2026-11-08-loading-correction.md. Existing ignored diagnostic artifacts were not changed.

### Previous completed Upwork drafting (preserve)

- Three Catalog offers, proposed terms, FAQs, setup and media briefs saved in `docs/upwork-project-catalog-guide.md`. Text-led EDD/leads profile covers saved as v2 in `docs/upwork-media/`; v1 retained, prompts/review in `docs/upwork-media/README.md`. Covers are 1448x1086, under2MB, with explanations/three features/smaller graphics. Pending: commercial review, reuse rights, remaining diagrams/demos/Catalog covers, editor entry and publication. No Upwork writes or live transactions performed. Preserve Horecah feature-only contribution and lead-activity wording.

### Previous completed recovery (preserve)

- 2026-10-16: user-approved Supabase recovery complete. Linked project restored from INACTIVE to ACTIVE_HEALTHY through authenticated Management API without content/schema/deployment changes or credential disclosure. Anonymous published reads HTTP200; three case-study schemas, six approved SVG hashes, and three production routes verified. Existing contact/admin and browser limitations remain below.

### Previous completed feature (preserve)

- PCB parent feature and all ten delivery tasks complete. iPad glow physically accepted as clearer/responsive; application63fa2d2 deployed successfully. Bounded shared mask/tone density and 420px output budget preserve geometry, palettes, native gestures, one active/one preparing region and reduced motion. See docs/releases/v2-touch-quality.md.
- First-paint atomic PCB-before-UI correction remains live; plain visible-band geometry prefetch adds no raster allocation. Release/new-contact boundary flushing preserves lifecycle events. Build/TypeScript, affected unit tests, Chromium/WebKit slow-network, fresh/repeated/edge/new-band and hybrid/reduced-motion checks passed. See docs/releases/v2-pcb-first-paint.md and docs/releases/v2-touch-delivery.md.
- Physical iPad confirmed Safari momentum-scroll taps can produce no input; limitation documented and user accepted proceeding. Preserve native scrolling/pinch, contact movement, halo/flame/trails and six-second hold/fade; do not enlarge full-region rasters blindly. Prior release authorization covered verified commit/push/deploy; all three CMS promotions verified complete. No unfinished feature work; contact/admin follow-ups remain below.

### Routing task outcome (preserve)

2026-11-21: GPT-6.2 Sol and GPT-6 Luna only. Registry, launch guard and session policy verified with 28 tests and three trusted hooks. Live Sol 6.2 worker execution and spawn interception unverified. Prior evidence and upgrade scope: `docs/agent/delegation-system.md`.

### Previous task outcome (preserve)

Accepted PCB redesign separates static snapshots, native desktop SVG and bounded touch Canvas. Preserve PCG geometry, immediate contact/drag, native scroll/pinch zoom, flame/flicker/trails, six-second hold then opacity/size fade, hybrid separation and live reduced-motion teardown. iPad snapshot zoom softness accepted. Grey `#13181d`, EDD main `#0c3264`, depth `#315686`, blue center `#4aa8ff` with pink halo; CSS underlays remain. Estimated static backing 153.8 MiB DPR2 / 346 MiB DPR3 is not measured memory or speedup. Reopen only for reproduced lag/crash/blanking or material softness; `prototypes/pcb-derivative-compiler/README.md`.

## Status Ledger

| Area | Status / evidence | Next action or reopening condition |
| --- | --- | --- |
| Agent memory | Sol 6.2/Luna, independent routing and progressive context | Three trusted hooks; live Sol 6.2 spawn, interception and savings unverified. |
| Product/site | App Router portfolio, admin/contact; senior full-stack and practical UI/UX positioning | Preserve design and required interactions; `docs/agent/architecture.md`. |
| Public data | Anonymous cached published reads, website-only fallback, validated database-only case studies | Preserve invalidation after admin mutations and availability semantics. |
| Delivery Intelligence promotion | verified complete | 2026-09-30 anonymous document and paired Storage hashes verified; `docs/releases/v2-promotion.md`. |
| Leads Management promotion | verified complete | Same evidence; retain lead-activity wording. |
| Horecah promotion | verified complete | Same evidence; retired website action removed, published study retained. |
| PCB artwork/rendering | Four new approved compositions; home repository-owned, studies Storage-owned | Preserve geometry/lens pairs, opaque diagrams and one responsive composition. |
| Reveal motion | CSS first entrance; JS owns initially below-fold targets at 94% line | Preserve progressive enhancement, route rebinding and reduced motion. |
| Admin/auth/contact | Implemented; full authenticated browser edit review pending | Local Resend key rejected; verify production sender/env. Gmail unbuilt. |
| Identity/deployment | `https://freebirdworks.com`; `main` `c88a1de` | Vercel `dpl_2CyphmTEau9qecjzfzSs6y8HP2QZ`; Next 16.3.7. Live canonical/OG, sitemap/robots, PCB gzip and old 307 verified. |
| Dependencies | Active Next16.3.7 matches pushed main; Zod4.6.7 and source-map-js1.2.2 retained | Pushed PCB route verified with one gzip layer and identity parity. |
| Runtime/build | 2026-12-14 localhost dev :3000 PID20812 | Home and preview return 200; referenced CSS and JS load. Reinspect before process changes. |
| Git/GitHub | Public `akashdas98/portfolio-nextjs`; domain release pushed to `main` | Revamp is uncommitted on `main`. Testimonials draft on its branch. Upwork drafts ignored. |
| Main push gate | Fail-closed check of outgoing CMS dependencies | Domain release passed; tested merge tree with missing Testimonials status and pending branch both blocked. |
| Future Work/products | Direction approved in principle, implementation deferred | `docs/work-and-products-overhaul.md`; start only when requested. |

## Known Issues

- Natural long-skeleton/split-appearance failure remains unresolved. Candidate and untracked investigation reports removed at user request on 2026-11-17; no complete-fix claim.

- Safari/WebKit can withhold touch/pointer events for a tap during native momentum scrolling; controlled physical iPad capture demonstrated missing input. Native scrolling/pinch preserved; no guessed coordinates/custom scrolling. Browser limitation remains; docs/releases/v2-touch-delivery.md.

- Nov10 dependency advisories fixed locally with fresh zero production audit; live deployment remains prior version until release. Next lint remains invalid; TypeScript baseUrl removed.
- Mojibake was reported; read UTF-8 and distinguish terminal display before editing.
- Local Resend credentials failed HTTP401; production sender/env and full admin login/edit browser verification pending. Direct email fallback preserved. Supabase historical success does not replace live evidence.
- LAN uses intentional `192.168.0.*`; inspect actual listeners/assets/cache, never trust saved processes. .next is single-writer. Git access uses safe-directory, never ACL changes.
- Current validated documents/seeds override older plans. No executable DB content; server-only secrets; admin requires ADMIN_EMAILS and matching RLS rows. Lifecycle checker cannot observe uncaptured work.

## Next Recommended Steps

Switch to feature/testimonials to resume at task 4. Review the local homepage at `/#testimonials`, then obtain approval before applying the remote migration. See the restart checkpoint in `docs/testimonials-feature.md`. Loading investigation remains deferred and unresolved.

1. Retain production contact sender verification and full authenticated admin login/edit review as follow-up work; direct email fallback remains available.
2. Monitor renewed PCB crashes, blanking, drag lag or unacceptable zoom softness. First-paint correction is live verified; preserve atomic viewport publication before UI and belowfold preparation. See docs/releases/v2-pcb-first-paint.md.
3. Keep Work/products and Gmail implementation deferred until explicitly requested.

## Recent Changes

- 2026-12-08: Client preview reuses site components and omits PCB. Direct implementation fit one route and shared defaults. Original proof strip and alternating bands retained. Website-first hero and five offers use buyer keywords including landing pages, lead capture, and CRM integrations. TypeScript, four browser widths and six CTA routes passed; earlier no-JS and mocked submission checks passed. Homepage and demo outer row lines removed and checked at four widths; table header divider checked with local fixture. No publish or CMS writes.

- 2026-11-18: User-requested portrait/editorial revision on the actual homepage. Shared renderer now uses a featured first quote and framed photos/initials; three optimized fictional portraits added. No remote writes; docs/testimonials-feature.md and docs/testimonial-portrait-assets.md own evidence/prompts.

- 2026-11-17: Testimonials first draft implemented with optional LinkedIn, responsive public cards, shared editor preview, admin controls and local migration. Build/TS, six tests and browser checks pass. Remote setup awaiting approval; docs/testimonials-feature.md owns evidence and next steps.

- 2026-10-16: User-authorized Supabase restore completed from INACTIVE to ACTIVE_HEALTHY through shell Management API using saved CLI authentication. Anonymous documents/schema, six approved artwork hashes, and all three live case-study routes verified; no content, schema or deployment changes.

- 2026-09-30: iPad glow quality corrected and physically accepted; application63fa2d2 deployed, live six-variant output/four routes verified. Shared bounded density removes viewport/tone sampling losses; source geometry/static renderer preserved. Build/TS and targeted browser/tests pass; native inertial-tap browser limitation documented. See docs/releases/v2-touch-quality.md.
