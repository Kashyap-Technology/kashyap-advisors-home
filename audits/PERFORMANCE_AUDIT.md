# Performance Audit — PR-01 Baseline

**Date:** 2026-12-04
**Scope:** production homepage evidence available in the supplied Lighthouse artifact, live response headers, current local build output, and baseline blockers. No optimization was implemented in this phase.

## Production snapshot

The report embedded in [`lighthouse/home-mobile.html`](lighthouse/home-mobile.html) was generated at `2026-12-04T07:29:25.649Z` using Lighthouse 13.7.0 and HeadlessChrome 158. Requested and final URL are both `https://www.kashyapadvisors.com/`; the report records document HTTP 200. Its screenshot was inspected and shows the Kashyap Advisors homepage, so this artifact is not the unrelated Vercel login capture described for a different preview in the master plan.

| Metric | One recorded mobile run |
|---|---:|
| Performance | 88 |
| Accessibility | 82 |
| Best practices | 77 |
| SEO | 91 |
| FCP | 2.69 s |
| LCP | 2.69 s |
| Speed Index | 5.26 s |
| TBT | 105.5 ms |
| CLS | 0.013 |
| TTI | 4.37 s |
| Document response time | 37 ms |

The report has no desktop counterpart or repeated runs. It captures a deployed bundle whose filename differs from the local build and must not be attributed to current HEAD. One run cannot establish a median or stable regression threshold. Field CWV (LCP/INP/CLS p75) and real-user performance are not available.

## Current deployed response and payload observations

- Corporate root response: 490-byte HTML shell, HTTP 200, empty `#root`, JS bundle requested. Raw page head contains a generic title and no description, canonical or social metadata. `www` and apex returned the same ETag but both return 200.
- Corporate server: Vercel response headers; `cache-control: public, max-age=0, must-revalidate`, `strict-transport-security: max-age=63072000`; no field data or edge config was available.
- Italy root response: HTTP 200 behind Cloudflare; response includes `rndr-id`, `cache-control: public, max-age=0, s-maxage=300`, `x-content-type-options: nosniff`; provider/origin settings are not confirmed.
- Production route/page payload was not crawled beyond the homepage and the direct route checks recorded in `BASELINE_METRICS.md`.

## Local production-build output

At commit `54700ead`, `npm run build` completed successfully, including `tsc -b`, Vite, and prerendering 13 public routes:

| Artifact | Raw | gzip |
|---|---:|---:|
| Main JS | 424.29 KB | 132.69 KB |
| Main CSS | 103.52 KB | 14.69 KB |

The source asset directory is 3.5 MiB on disk. These figures do not establish initial mobile transfer, responsive candidate selection, image priority, fonts, third-party transfer, or user-visible LCP. They are local artifact baselines only. The output emitted Node `module.register()` deprecation and React DOM warnings for `jsx`/`global` non-boolean attributes; the build still exited successfully.

## Bottlenecks and risks supported by current evidence

1. **Production source drift:** the production corporate shell does not include the prerendered markup and metadata present in the current checkout. Correct deployment identity and preview availability are prerequisites to measuring later source optimizations.
2. **Large local entry assets:** local JS/CSS exceed the master plan's proposed initial compressed budgets (150 KB JS / 40 KB CSS) as raw main files, but the local JS gzip size is 132.69 KB and CSS gzip is 14.69 KB. They are within those proposed compressed limits before route-specific transfer is verified. Do not equate full bundle size to first-load bytes without a waterfall.
3. **Images:** source assets total 3.5 MiB; responsive dimensions/variants and exact critical-image selection were not measured. This justifies inventory in PR-03, not blind conversion or prioritization.
4. **Accessibility/SEO scores:** the single captured run scores 82 and 91 respectively. The exact findings should be inspected from the report before attributing issues to current source; no claim is made that the full source or live site passes/fails a WCAG audit.

## Required evidence to close performance baseline

- A browser-enabled environment with pinned Chrome/Lighthouse versions and access to the correct approved production or preview deployment.
- At least three comparable mobile and three desktop Lighthouse runs for homepage and representative templates; record final URL, identity, device, throttling and median. Save sanitized JSON/HTML, avoiding cookies, authorization headers, query PII and form/student data.
- Network waterfall/HAR or trace with LCP element, critical image/font transfer, request count, long tasks, third parties, console errors and total initial transfer.
- Field CWV and search/index data through approved CrUX/Search Console/Bing access. If insufficient field samples, retain “unknown.”
- Screenshot and functional comparison on the current code deployment before treating its metrics as source baseline.

No production or hosting changes were made. No tests beyond the existing lint and build commands were added or reported.
