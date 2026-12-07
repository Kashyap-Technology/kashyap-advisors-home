# Kashyap Advisors — Website Optimization Master Plan

**Version:** 1.0 | **Date:** 2026-12-04 | **Status:** Proposed, pending approval  
**Repository:** https://github.com/Kashyap-Technology/kashyap-advisors-home  
**Production:** https://www.kashyapadvisors.com/ (verify preferred host)  
**Specialist host:** https://italy.kashyapadvisors.com/  
**Suggested repository location:** `docs/WEBSITE_OPTIMIZATION_MASTER_PLAN.md`

## 1. Mission and scope

Improve website performance, Core Web Vitals, accessibility, technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), security, reliability, brand authority and qualified lead conversion. Preserve the current brand, design intent, working functionality and student privacy. Target a 90-day program with independently reviewable changes. A perfect Lighthouse score is not a substitute for real-user performance, accessibility compliance, search visibility or business outcomes.

### Non-negotiable operating rules

- Read this plan, `package.json`, lockfile, `scripts/prerender.mjs`, current source/configuration and existing `audits/` documents before editing. Existing audits may be stale; verify against current HEAD.
- Retain React/Vite/Tailwind unless measurements and a separately approved architecture decision justify migration. Do not introduce paid services without approval.
- Establish an authentic baseline first. Never use an authentication page, error page or redirected unrelated page as evidence of site performance.
- Work in small branches and pull requests. Never merge to `main`, change DNS, disable deployment protection, expose private data or deploy to production without approval. Use approved preview automation bypass secrets only in protected CI.
- Do not invent university data, eligibility rules, scholarship figures, testimonials, partnerships, ratings, registration details or marketing claims. Verify with primary sources or remove/qualify.
- Preserve indexed URLs, form flows, navigation, responsiveness, brand appearance and existing integrations. Do not rewrite working systems simply to comply with a proposed directory layout.
- Every PR must document baseline, changes, test evidence, tradeoffs, unresolved issues and rollback instructions. Do not report tests as passed unless executed successfully.

## 2. Evidence and baseline limitations

Repository inspection on 2026-12-04 found React 19.2, Vite 7.2, React Router 7, Tailwind 4, Motion/Framer Motion, Embla Carousel, and build-time prerendering followed by React hydration. Revalidate versions at implementation time.

Existing source references:

- [`package.json`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/package.json): build/lint scripts and dependencies; no dedicated test scripts observed.
- [`src/components/HeroSection.jsx`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/src/components/HeroSection.jsx): initially invisible hero text, continuous photo flow, backdrop blur, unsubstantiated absolute/superlative claims requiring business review.
- [`src/index.css`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/src/index.css): Google Fonts import requesting five families; animation styles.
- [`src/app/page.jsx`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/src/app/page.jsx): static imports of homepage sections.
- [`src/main.tsx`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/src/main.tsx): hydrateRoot and BrowserRouter.
- [`scripts/prerender.mjs`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/scripts/prerender.mjs): static route HTML, metadata and sitemap generation; hardcoded canonical host and potential base64 image fallback.
- [`src/assets`](https://github.com/Kashyap-Technology/kashyap-advisors-home/tree/main/src/assets): eight destination images total approximately 3.1 MiB in source; actual network transfer not measured.
- [`index.html`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/index.html): existing metadata and unrestricted viewport.
- [`public/robots.txt`](https://github.com/Kashyap-Technology/kashyap-advisors-home/blob/main/public/robots.txt): existing crawl directives and corporate sitemap reference.
- `audits/BASELINE_METRICS.md`, `SEO_AUDIT.md`, `AEO_AUDIT.md`, `GEO_AUDIT.md`, `IMPLEMENTATION_ROADMAP.md`, `TECHNICAL_FINDINGS.json`: reconcile with current source, do not blindly repeat previous fixes.

### Supplied Lighthouse report (INVALID as production baseline)

The audited Vercel preview redirected to `vercel.com/login`. The supplied performance 70, accessibility 91, best practices 96, SEO 100, FCP 2.9 s, LCP 2.9 s, TBT 710 ms, CLS 0.007 and Speed Index 4.6 s may describe the login page. Render-blocking savings, unused JS/CSS, console errors, zoom restrictions and contrast warnings must be reproduced on the actual website before attributing them to Kashyap Advisors.

Production HTTP status, network waterfall, field CWV, rankings, lead conversion and AI citations were not independently established in the preceding audit. No production changes or tests are implied by this document.

## 3. Success metrics and engineering budgets

| Metric | Proposed target | Measurement |
|---|---|---|
| Mobile/desktop Lighthouse performance | >=90 initially, >=95 after stabilization | Median of >=3 comparable runs per template |
| Lighthouse accessibility | 100 aspirational | Automated plus manual WCAG 2.2 AA review |
| Lighthouse SEO / best practices | 100 aspirational | Per template; not a ranking guarantee |
| FCP / LCP | <=1.8 s / <=2.5 s | Lab; LCP field p75 also <=2.5 s |
| TBT / Speed Index | <=200 ms / <=3.4 s | Lab |
| INP / CLS | <=200 ms / <=0.1 | Field p75, when sufficient data exists |
| TTFB | <=800 ms | Diagnostic target, consistent environment |
| Initial compressed JS / CSS | <=150 KB / <=40 KB | Actual transferred bytes on representative cold mobile load |
| Critical fonts / initial images | <=80 KB / <=250 KB | Actual transferred bytes |
| Total initial transfer | <=600 KB | Include HTML and all critical third-party resources |
| Broken internal links / unexpected console errors | 0 | Crawl / functional browser tests |
| Critical or serious axe violations | 0 | Automated plus manual checks |
| Eligible important pages indexed | >=95% planning target | Search Console, excluding intentionally non-indexable pages |
| Organic clicks / qualified organic leads | +30% / +25% planning targets | Compare with validated baseline, seasonality and attribution |
| Expert-reviewed guides / original resources | 30–40 / 5+ aspirational | Editorial inventory, prioritize accuracy |

Budgets are initial proposed constraints, not actual measurements or guaranteed results. Record justified exceptions; tighten only after stable measurements. Do not optimize synthetic scores at the expense of usability. Use field RUM or CrUX/Search Console data where available; mark insufficient data explicitly.

## 4. Execution roadmap and pull request contracts

| PR | Priority | Window | Owner role | Depends on |
|---|---|---|---|---|
| PR-01 Baseline and host discovery | P0 | Days 1–3 | DevOps | None |
| PR-02 Hero and critical rendering | P0 | Days 4–6 | Frontend | 01 |
| PR-03 Responsive images | P1 | Days 4–9 | Frontend | 01 |
| PR-04 Fonts and CSS | P1 | Days 7–10 | Frontend | 01 |
| PR-05 JavaScript and main thread | P1 | Days 8–15 | Frontend | 01,02 |
| PR-06 Accessibility | P1 | Days 10–24 | Frontend | 01 |
| PR-07 Prerender and routing | P1 | Days 10–20 | Engineering | 01 |
| PR-08 Technical SEO and hosts | P1 | Days 15–25 | Engineering | 01,07; host decision |
| PR-09 Metadata and schema | P1 | Days 20–30 | Engineering | 08; verified facts |
| PR-10 Security | P1 | Days 15–30 | DevOps | 01 |
| PR-11 AEO content system | P1 | Days 15–48 | Content + Dev | 07,08; editorial approval |
| PR-12 GEO and brand entity | P1 | Days 22–70 | Marketing + Dev | 08,09; verified facts |
| PR-13 Analytics and CRM | P2 | Days 15–35 | Engineering | 01; privacy approval |
| PR-14 Automated quality gates | P1 | Days 3–30 | DevOps | 01; introduce incrementally |
| PR-15 Original resources and growth | P2 | Days 30–90 | Admissions + Dev | 11,12,13 |

P0 = critical; P1 = high; P2 = growth. Windows are planning estimates, not commitments. Avoid conflicting concurrent edits. Start PR-14 immediately after baseline so later PRs benefit from checks.

### PR-01 — Establish valid baseline and deployment inventory

- [ ] Identify actual deployed commit, production aliases, canonical host, preview authentication and whether Italy host serves shared or distinct content.
- [ ] Verify redirect chains, HTTP status, TLS, compression, cache headers, raw HTML, robots.txt and sitemap on both production hosts and direct routes. Check invalid route status.
- [ ] Run Lighthouse mobile and desktop >=3 times per representative route; validate final URL and page identity. Store JSON/HTML reports safely. Capture HAR/trace with sensitive headers and data removed.
- [ ] Capture bundle sizes, LCP element, waterfall, long tasks, third-party requests, image dimensions, font requests, accessibility violations and console errors.
- [ ] Obtain approved read-only Search Console, Bing Webmaster, analytics and field CWV access; mark unavailable evidence unknown.
- [ ] Update `audits/BASELINE_METRICS.md` and create `audits/PERFORMANCE_AUDIT.md` with commit, date, device, throttling, tool versions and results.

Example commands (use canonical production URL after discovery):

```bash
curl -IL https://kashyapadvisors.com/
curl -IL https://www.kashyapadvisors.com/
curl -IL https://italy.kashyapadvisors.com/
npm ci
npm run lint
npm run build
mkdir -p audits/lighthouse
npx lighthouse https://www.kashyapadvisors.com/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=audits/lighthouse/home-mobile.json \
  --chrome-flags="--headless"
```

Pin CI tool versions; run desktop with `--preset=desktop`. If access is blocked, document the blocker and do not fabricate measurements. Use local production build for separate lab diagnostics, labeled local. Do not disable preview protection.

**Acceptance:** valid, reproducible baseline or explicitly documented blocker; host/route inventory and prioritized evidence-backed backlog; no production changes.

### PR-02 — Hero and critical rendering

- [ ] Remove dependency on mount-time state for hero headline, description and primary CTA visibility. Ensure initial static HTML is readable without JavaScript.
- [ ] Profile `VisaPhotoFlow`, backdrop blur, gradients and continuous animations. Simplify expensive effects, especially on mobile; retain brand aesthetics.
- [ ] Respect reduced motion and provide pause/stop controls for persistent automatic motion where applicable.
- [ ] Verify CTA destination and contact flows; remove or qualify unsupported claims after business review.

**Acceptance:** hero visible in prerendered JS-disabled browser; no hydration errors; mobile/desktop visual review; no functional regressions; compare LCP/TBT and paint profile with baseline.

### PR-03 — Images and media

- [ ] Inventory image dimensions, format, byte size, purpose and consent; identify actual LCP image(s).
- [ ] Use a reproducible Sharp-based build or asset script to generate AVIF/WebP responsive variants (e.g. 320/640/960/1280 widths, without upscaling).
- [ ] Use `srcSet`, `sizes`, intrinsic width/height or aspect ratio, meaningful alt text, lazy loading for below-fold images and async decoding when appropriate. Never lazy-load the LCP image; use eager/high priority only for actual critical image.
- [ ] Avoid loading duplicate carousel images and unnecessary full-resolution media; use fingerprinted CDN-cacheable URLs instead of large data URIs.
- [ ] Target mobile hero 80–150 KB, desktop hero 150–250 KB, destination card 40–100 KB, testimonials 30–70 KB, thumbnails 10–30 KB, logo 5–20 KB where visual quality permits.
- [ ] Verify consent and redact sensitive student/visa document details; remove unapproved assets.

**Acceptance:** responsive selection verified in browser network panel; no broken assets, distortion or CLS regression; document actual initial transfer and image quality.

### PR-04 — Fonts, CSS and network

- [ ] Audit actual usage of Poppins, Roboto, Montserrat, Molle and SUSE Mono; retain only necessary families/weights.
- [ ] Self-host properly licensed WOFF2, preserve Nepali/Devanagari support where required, use `font-display: swap`, preload only critical font(s).
- [ ] Remove obsolete remote imports, unused styles and redundant keyframes after visual testing; use Tailwind content detection correctly.
- [ ] Inspect render-blocking styles and preconnects. Keep only measured critical origins. Verify Brotli/gzip and immutable caching for hashed assets; avoid long immutable caching on HTML.

**Acceptance:** no unnecessary remote font requests; critical font/CSS budgets evaluated; contrast, layout and typography preserved; improved or non-regressed FCP/LCP.

### PR-05 — JavaScript and main-thread optimization

- [ ] Add bundle analysis (e.g. rollup-plugin-visualizer) and inspect compressed entry/chunk sizes, duplicate dependencies and execution time.
- [ ] Consolidate Motion/Framer Motion only if import and build evidence supports it. Use CSS for simple transitions where appropriate.
- [ ] Introduce route-level splitting and defer noncritical interactive widgets, carousel behavior, maps and third-party scripts; preserve useful prerendered HTML and avoid hydration mismatches.
- [ ] Profile long tasks, forced layout/reflow, repeated renders and event listeners; fix measured hotspots. Use React profiling where useful.
- [ ] Avoid unnecessary polyfills, preloads and module requests; keep dependencies compatible with supported browsers.

**Acceptance:** bundle report before/after; initial JS budget or documented exception; lower TBT/main-thread cost on comparable runs; navigation, contact and carousel flows pass.

### PR-06 — Accessibility and UX

- [ ] Audit all templates against WCAG 2.2 AA: contrast (4.5:1 normal text, 3:1 large text), keyboard access, visible focus, semantic landmarks, headings, skip link, accessible names and labels, errors and status messages.
- [ ] Preserve zoom; test at 200% zoom and 320 CSS px reflow; avoid horizontal overflow except legitimate exceptions.
- [ ] Test mobile menu focus management, carousel controls, pause/stop, reduced-motion preference, modal focus trapping/return where applicable and screen-reader behavior.
- [ ] Meet WCAG target-size minimum or applicable exceptions; prefer 44 x 44 CSS px for major touch controls.
- [ ] Use axe-core plus manual keyboard and NVDA/VoiceOver checks. Automated scores are not proof of WCAG compliance.

**Acceptance:** zero critical/serious axe findings; documented manual checklist and remaining exceptions; functional forms and responsive screenshots reviewed.

### PR-07 — Prerender, routes and hydration

- [ ] Verify generated HTML has visible content, unique metadata and working links for each supported route. Test JS-disabled rendering and hydration.
- [ ] Fix asset rewrite/base64 fallback issues only if reproduced; prefer build manifest/fingerprinted assets. Test local `vite preview` and actual Vercel preview.
- [ ] Keep static pages indexable while splitting interactive JS; ensure direct route loading, refresh, client navigation and invalid URLs return appropriate behavior (real 404 where applicable).
- [ ] Centralize route inventory and metadata; avoid duplicate route definitions. Add build validation for generated output.

**Acceptance:** every supported route returns correct HTML and status; unknown routes return 404; no unexpected hydration errors; sitemap/metadata consistency tests pass.

### PR-08 — Technical SEO and domain architecture

Decision required: confirm corporate homepage positioning (broad education consultancy vs Italy-first) and whether the Italy subdomain is distinct or shared content. Do not alter canonical policy until verified and approved.

Proposed ownership: corporate site covers brand, team, locations, services, partnerships and broad country overview; Italy site covers detailed university/course, eligibility, scholarship, costs, visa and deadline resources. For truly duplicate pages choose one owner and appropriate canonical or permanent redirect; genuinely distinct pages self-canonicalize. Do not canonicalize all Italy content to the corporate homepage. Use reciprocal hreflang only for actual language/region equivalents.

- [ ] Establish preferred host, HTTPS and trailing-slash convention; avoid chains and loops. Preserve existing indexed paths or maintain a tested 301/308 redirect map.
- [ ] Validate robots and per-host sitemaps with canonical indexable 200 URLs only. Exclude private/admin/staging content; authentication is required for privacy, not robots.txt.
- [ ] Verify crawlable HTML anchors, meaningful internal links, descriptive page slugs, no orphaned important pages or broken links.
- [ ] Configure approved Search Console domain/URL-prefix properties and Bing Webmaster Tools, submit sitemaps and inspect representative URLs.
- [ ] Propose dedicated routes for about, team, services/admission-assistance, services/visa-guidance, services/scholarship-guidance, country pages, success stories, partnerships, contact, resources, blog, privacy and editorial policy. Add only pages with distinct, useful content.

**Acceptance:** approved URL/host map; successful direct-route/canonical/sitemap checks; no unintentional noindex or cross-host conflicts; indexing monitored, not promised.

### PR-09 — Metadata and structured data

- [ ] Centralize unique titles, descriptions, canonical, robots, Open Graph and social metadata for each template; ensure raw HTML and client navigation remain consistent.
- [ ] Add validated JSON-LD from verified business/content data: Organization, WebSite, WebPage, BreadcrumbList, Service, Article/BlogPosting, Person; LocalBusiness only for verified office(s); VideoObject only for eligible content; FAQPage only for genuine visible FAQs where appropriate.
- [ ] Ensure stable entity IDs, correct URLs, visible-content consistency and no fabricated review/rating data. Schema does not guarantee rich results or AI citations.
- [ ] Validate using Schema.org validator and Google Rich Results Test where applicable; add regression tests.

**Acceptance:** all indexable templates have unique meaningful metadata; applicable schema validates and matches visible content; no canonical conflicts.

### PR-10 — Security and reliability

- [ ] Inventory existing response headers and third-party dependencies before changes. Introduce Content-Security-Policy report-only, review violations, then enforce a tested least-privilege policy.
- [ ] Evaluate HSTS after all relevant hosts support HTTPS; avoid includeSubDomains/preload without explicit review. Set nosniff, Referrer-Policy, Permissions-Policy and CSP frame-ancestors appropriately.
- [ ] Evaluate Trusted Types compatibility and rollout where supported; prevent DOM XSS via safe APIs and avoid untrusted HTML.
- [ ] Verify actual form provider, validation, abuse controls, consent, privacy and retention. Never log personal student data or secrets in analytics, CI or browser diagnostics.
- [ ] Configure dependency scanning and CodeQL where available; triage findings, avoid blind breaking upgrades. Enable Dependabot updates/alerts per repository policy.

**Acceptance:** tested response headers, no broken Tally/WhatsApp/approved integrations, no unresolved critical security findings without approved mitigation; rollback documented.

### PR-11 — AEO and editorial content system

Build a maintainable source-backed content model with slug, title, summary, author, reviewer, publication date, last verification date, applicable intake, audience, official sources, FAQs and update status. Render useful content in static HTML.

Initial Nepal-focused topic clusters: GPA/eligibility; CTEVT/PCL qualifications; DSU scholarships and regional rules; application fees; IELTS and language requirements; financial evidence; English-taught universities; 2027/28 deadlines; student visa documents; work rights and costs. Validate search demand in webmaster tools; do not assume keyword volume.

Article template:

1. Clear question-focused title and direct answer (with qualifications).
2. Eligibility and prerequisites by applicant category/intake.
3. Step-by-step application process and official links.
4. Fees, funding and deadlines with source dates.
5. Relevant FAQs, exceptions and practical examples.
6. Real author/reviewer, last verified date, official references and corrections process.
7. Contextual links and a relevant eligibility/counselling CTA.

**Acceptance:** initial 3–5 expert-reviewed guides with primary citations and valid HTML; no unsupported promises; content model supports subsequent publishing without duplicating templates.

### PR-12 — GEO, entity consistency and brand authority

- [ ] Establish verified legal/brand identity, office address, contact details, credentials, real counsellor profiles and official social links. Use consistent organization identifiers across hosts.
- [ ] Review unsupported claims in hero and other sections (e.g. #1, best, 100% visa success, tuition-free, scholarship maximum). Require evidence, scope, date, sample and eligibility conditions; otherwise remove or qualify.
- [ ] Document crawler policy: allow desired public search retrieval (e.g. Googlebot, Bingbot, OAI-SearchBot, PerplexityBot if desired); training-related crawlers such as GPTBot/ClaudeBot and Google-Extended are separate policy decisions. Verify official current documentation and CDN/WAF behavior before changes.
- [ ] `llms.txt` is optional experimental documentation, not required for Google or a guaranteed ranking/citation factor. Do not make it a release blocker.
- [ ] Publish editorial/corrections policies, author profiles, primary-source citations, dated reference tables and verified original research. Keep data freshness and correction logs.
- [ ] Maintain legitimate Google Business Profile/Bing Places listings, consistent NAP, authentic reviews and relevant partner references. No paid link schemes, fake reviews or doorway pages.
- [ ] Track a fixed 30–50 question panel across AI search systems, recording date, prompt, provider, citations, links, accuracy and variance. Do not promise inclusion or attribute causality without evidence.

**Acceptance:** verified entity facts and crawler policy approved; high-risk claims reviewed; first citation-monitoring baseline recorded; no private content exposed.

### PR-13 — Conversion analytics and CRM

- [ ] Map student funnel: discovery -> guide -> university exploration -> eligibility assessment -> counselling -> application.
- [ ] Add approved analytics events: `view_country`, `view_university`, `whatsapp_click`, `phone_click`, `eligibility_check_start`, `eligibility_check_complete`, `counselling_booked`, `lead_form_submit`, `application_started`, `application_completed` where actual functionality exists.
- [ ] Distinguish external CTA clicks from confirmed submissions. Use authorized provider callbacks/webhooks or CRM records for confirmed leads; deduplicate events and use appropriate consent.
- [ ] Track landing page/source/campaign and destination without transmitting PII or student documents to analytics. Define qualified lead criteria with admissions team.
- [ ] Test clear CTA, form completion, mobile interaction, success/error feedback and accessible validation. Avoid deceptive urgency or guaranteed outcomes.

**Acceptance:** validated event map, no duplicate or fabricated conversions, approved privacy policy/consent, successful test lead flow with synthetic data, CRM attribution where authorized.

### PR-14 — Quality automation and regression protection

- [ ] Add or improve ESLint, Prettier and TypeScript scripts using existing npm lockfile; avoid unrelated formatting churn.
- [ ] Introduce Vitest/React Testing Library for logic/components, Playwright for end-to-end and JS-disabled route tests, axe-core for accessibility.
- [ ] Add Lighthouse CI with pinned tools, repeatable throttling and median-based budgets. Test built static output and separately approved preview/prod endpoints; never audit login pages.
- [ ] Add SEO checks for HTML metadata, canonicals, sitemap, robots, links and status; validate structured data and stale content dates.
- [ ] Add bundle budget, dependency scan and CodeQL workflows as appropriate. Use minimal permissions and secrets; do not expose bypass tokens in logs or artifacts.
- [ ] Start gates in reporting mode where baseline is unknown; enforce stable thresholds after approval. Keep unrelated PRs from failing due to noisy external links or transient third-party failures; triage separately.

**Acceptance:** CI executes on PRs, fails intentional critical regressions in a test branch, retains sanitized evidence, and passes on approved baseline; branch protection changes require approval.

### PR-15 — Original resources and growth

Prioritize by verified demand, admissions expertise and maintenance capacity:

- [ ] Italian public university application fee database.
- [ ] English-taught course directory and 2027/28 deadlines tracker.
- [ ] Regional DSU scholarship comparison and cost calculator.
- [ ] Nepal qualification eligibility guide/checker and document checklist generator.
- [ ] University comparison tool and consented, aggregated student outcomes report.

Use a reviewed public subset of admissions data only; never expose private portal records. Each resource needs source provenance, verification date, owner, methodology, limitations, accessible interface and correction mechanism. Use actual official sources for university facts. Do not present eligibility estimates as official decisions.

**Acceptance:** publish approved high-value resources incrementally; track usage and qualified conversions; verify accuracy, privacy, accessibility and performance before release.

## 5. Content operations and distribution

Start with three well-researched articles per week. Suggested cadence: Monday admissions update, Wednesday scholarship/eligibility guide, Friday comparison or application guide. Repurpose verified content into educational videos/transcripts, social posts and newsletters. Review deadline-sensitive content weekly and immediately after official changes. Assign admissions reviewer and marketing owner; maintain a source log and update history.

Local strategy: maintain accurate Google Business Profile, Bing Places, relevant directories, LinkedIn, YouTube and existing social channels. Seek legitimate university/education publication references; do not create unsupported partnership claims. Test English and Nepali content based on audience needs; only use hreflang for equivalent localized pages.

## 6. CI, rollout and definition of done

PR sequence: branch -> lint/types/build -> unit tests -> browser tests -> accessibility/security checks -> Lighthouse/bundle/SEO checks -> preview review -> explicit approval -> production deployment -> smoke tests and metric comparison.

Required checks, once configured:

- `npm ci`, `npm run lint`, TypeScript check, `npm run build` (including prerender).
- Unit/component and E2E tests for home, country routes, unknown route, mobile menu, contact/CTA, forms, carousel and hydration.
- Automated accessibility and manual review for affected flows.
- Valid generated HTML, metadata, sitemap, robots, internal links and status behavior.
- Comparable performance tests and documented budget exceptions.
- Security checks and no unexpected console errors.
- Screenshot comparison on mobile/desktop; reduced-motion and JS-disabled checks where relevant.
- No private data, secrets, unapproved paid service or unsupported claims.

A PR is done only when implemented, tested, documented, reviewed and supported by evidence. For deployment, record prior known-good deployment ID/commit, rollback steps and affected configuration. If serious regression occurs, stop rollout and request approval for rollback to known-good deployment. Verify production after approved deployment; do not silently change DNS or merge.

### PR report template

```markdown
## Objective and scope
## Baseline evidence (commit, environment, date)
## Files changed and rationale
## Before/after metrics (same test settings)
## Commands executed and actual results
## Functional/accessibility/SEO/security checks
## Screenshots or sanitized report links
## Tradeoffs, exceptions and unverified items
## Deployment/rollback notes
## Approval required
```

## 7. Proposed documentation and tooling layout

Adapt to existing structure; do not move working files solely for aesthetics.

```text
.github/workflows/     ci, lighthouse, accessibility, security, SEO validation
.github/dependabot.yml
AGENTS.md
 audits/               existing audits + performance, accessibility, security
 docs/                 WEBSITE_OPTIMIZATION_MASTER_PLAN.md, PERFORMANCE_BUDGET.md,
                       CONTENT_GUIDELINES.md, SEO_STANDARDS.md, DEFINITION_OF_DONE.md
 scripts/              prerender.mjs, optimize-images.mjs, validate-seo.mjs, check-links.mjs
 tests/                unit, e2e, accessibility
 src/seo/              centralized metadata and structured-data utilities
 public/images/        responsive assets, as appropriate
 public/fonts/         licensed self-hosted fonts, as appropriate
 lighthouserc.cjs      or equivalent supported configuration
 playwright.config.ts
 vercel.json           only if needed and tested
```

## 8. Monitoring and accountability

| Cadence | Review | Suggested owner |
|---|---|---|
| Each PR | Build, tests, performance, accessibility, SEO, security | Engineering |
| Daily | Deployment errors, dependency alerts, lead pipeline health | DevOps / Admissions |
| Weekly | CWV, crawl/indexing, broken links, deadline freshness, AI citation panel | Engineering / Content |
| Monthly | Organic traffic, qualified leads, content performance, brand mentions | Marketing / Lead |
| Quarterly | Domain strategy, budgets, content accuracy and technical debt | Technical + Business leads |

Track baselines, trends and changes in a dated scorecard. Separate lab and field metrics; separate clicks, leads and applications. Evaluate AI citation accuracy rather than inventing a universal GEO score. Account for intake seasonality and small sample sizes.

## 9. Decisions requiring owner approval

- Canonical host and corporate vs Italy specialist positioning; actual shared/distinct deployment architecture.
- Verified company details, claim evidence, editorial responsibility and student media consent.
- AI training crawler policy and privacy/analytics/CRM integrations.
- Proposed performance budgets, staffing, 90-day growth targets and any paid tooling.
- Production deployments, DNS/hosting changes, branch protection, public publication of original resources.

## 10. Codex execution instructions

Act as a principal frontend, performance, SEO, accessibility and security engineer. Read this entire file and all referenced repository documents. Inspect current HEAD; produce an implementation-gap matrix of already implemented, missing, obsolete and unverified items. Respect every operating rule above. Start with PR-01 only; report actual baseline evidence and blockers, then stop for review before proceeding to the next approved PR. Never claim a measurement or test result you did not obtain. Continue in dependency order with small, independently reviewable changes. Preserve functionality and brand identity. Prefer measurable improvements over speculative rewrites. Do not merge or deploy without explicit approval.

Suggested invocation after saving this file in the repository:

```text
Read docs/WEBSITE_OPTIMIZATION_MASTER_PLAN.md completely and treat it as the
project specification. Inspect the current codebase and referenced audit files.
Reconcile existing work, then execute PR-01 only. Run the available validation
commands and produce the required PR report. Stop for review before PR-02.
Do not merge to main or deploy to production without explicit approval.
```

## 11. Primary technical references

Consult current versions at implementation time:

- https://web.dev/articles/vitals
- https://developer.chrome.com/docs/lighthouse/overview/
- https://github.com/GoogleChrome/lighthouse-ci
- https://www.w3.org/TR/WCAG22/
- https://developers.google.com/search/docs
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- https://schema.org/
- https://vercel.com/docs/deployment-protection
- https://platform.openai.com/docs/bots
- https://vite.dev/guide/
- https://playwright.dev/docs/intro

These references are starting points, not evidence that production checks have already passed.
