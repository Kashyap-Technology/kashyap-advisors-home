# Baseline Metrics — PR-01 Host Discovery

**Measured:** 2026-12-04 (live HTTP headers observed 08:21 UTC; Lighthouse artifact captured 07:29 UTC)
**Repository commit:** `54700ead04777bdaca3d0e754ac52156d92eb987`
**Branch:** `docs/pr-01-baseline-host-discovery`
**Purpose:** establish the evidence available before performance or implementation work. This is a mixed baseline: live production evidence, one retained Lighthouse run, and a local build baseline. Do not combine these environments or treat missing field data as a pass.

## Environment and evidence quality

| Evidence | Environment and identity | Quality / limitation |
|---|---|---|
| Production HTTP | Direct requests to the two named hosts from this environment on 2026-12-04 | Status and headers reproduced. No hosting account, DNS console, deployment ID, Search Console, Bing Webmaster, analytics, or CDN configuration access was available. |
| Lighthouse | Retained `audits/lighthouse/home-mobile.html`; Lighthouse 13.7.0, HeadlessChrome 158, mobile emulation, simulated throttling; final URL `https://www.kashyapadvisors.com/` | The embedded report identifies the production URL, HTTP 200 and Kashyap Advisors page title; its final screenshot was visually checked and shows the site. It is one run only and cannot supply the plan-required >=3-run median. The report’s measured deployed artifact differs from current repository output. |
| Local build | Commit above, Node v26.13.1, npm 12.2.3, dependency tree from checked-in lockfile; `npm run build` | Build/prerender succeeded. Local artifact metrics describe the checkout, not live production. |
| Field / business data | CrUX/Search Console/Bing Webmaster/analytics not connected | CWV p75, index coverage, queries, qualified leads and conversion rates remain unknown. |

## Production host and route baseline

| Request | Observed result | Finding |
|---|---|---|
| `http://kashyapadvisors.com/` | 308 to `https://kashyapadvisors.com/`, then 200 | HTTP upgrades to HTTPS, but stays on apex. |
| `http://www.kashyapadvisors.com/` | 308 to `https://www.kashyapadvisors.com/`, then 200 | HTTP upgrades to HTTPS, but stays on `www`. |
| `https://kashyapadvisors.com/` | 200, Vercel; HTML is 490 bytes | Apex serves an empty `#root` SPA shell. |
| `https://www.kashyapadvisors.com/` | 200, Vercel; same 490-byte entity/ETag as apex | `www` and apex both serve 200. No preferred-host redirect or canonical was present in raw homepage HTML. |
| `https://italy.kashyapadvisors.com/` | 200, Cloudflare front; response includes `rndr-id` | Separate live deployment from corporate Vercel response. Raw HTML has a title, description, robots, Open Graph, canonical and hreflang. Its homepage canonical points to `https://kashyapadvisors.com/`; the English hreflang also points there and the Italian alternate points to apex `/it/`. Upstream platform identity is not confirmed from repository/credentials. |
| Corporate `/robots.txt` and `/sitemap.xml` | Both 404, Vercel `NOT_FOUND` | Current live corporate crawler files are missing despite files/generation in the checkout. |
| Italy `/robots.txt` | 200, Cloudflare front | Live policy is not the checked-in policy. Wildcard says `search=yes,ai-train=no,use=reference` and `Allow: /`; GPTBot, ClaudeBot, Google-Extended and several other training/third-party agents are explicitly disallowed. OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot and Bingbot have no individual stanza and fall under wildcard. No sitemap line is present. |
| Italy `/sitemap.xml` | 404 | No sitemap at this URL. |
| Corporate `/guides/italy/`, its three guide URLs, `/country/italy/` | 404 | The current checkout’s guides and generated country route are not available on live corporate production. |
| Corporate `/unlikely-path/` | 404 | Invalid route returns 404 on live Vercel. |

Corporate direct homepage raw HTML has a generic title (`Kashyap Advisors`), no meta description, no canonical, no Open Graph, and an empty React mount. It requests a JS bundle; page content therefore depends on JavaScript on that host. The live Italy root returns meaningful head metadata and a distinct Italy page, but its cross-host canonical points to the corporate homepage. These are observations on 2026-12-04, not claims about the unobserved deployment commit or future responses.

The live Italy robots policy also includes Cloudflare-managed crawler blocks beyond the named model-training tokens. Its `Content-Signal` header comment explains search, AI input and training as separate uses; the wildcard declaration explicitly states search and training but omits `ai-input`. This is a published signal, not access control or proof that any crawler fetched the site. Corporate robots are absent (404), so the source policy does not currently establish corporate production behavior.

The corporate apex and `www` both returned the same HTML entity and ETag, but separate HTTPS 200 responses. A content-level duplicate check across the full route sets was not possible because the corporate guide and country URLs returned 404; the Italy host’s complete route inventory was not yet established.

## Lighthouse snapshot — production homepage, mobile, one run

Source: embedded JSON in `audits/lighthouse/home-mobile.html`; `fetchTime` `2026-12-04T07:29:25.649Z`; final URL matches requested URL. The retained report’s screenshot confirms the Kashyap Advisors site rather than a Vercel login page. This supersedes earlier audit notes that classified a different preview/login capture as the supplied Lighthouse evidence; those notes do not describe this particular artifact.

| Metric | Observed value |
|---|---:|
| Performance | 88 / 100 |
| Accessibility | 82 / 100 |
| Best practices | 77 / 100 |
| SEO | 91 / 100 |
| First Contentful Paint | 2.69 s |
| Largest Contentful Paint | 2.69 s |
| Speed Index | 5.26 s |
| Total Blocking Time | 105.5 ms (displayed 110 ms) |
| Cumulative Layout Shift | 0.013 |
| Time to Interactive | 4.37 s |
| Root document response time | 37 ms (displayed 40 ms) |
| Network requests | 114 |

This is an authentic, useful snapshot, not a reproducible baseline median. No desktop run, second/third mobile run, route-template run, HAR scrub, or browser interaction trace was available. The saved report’s production bundle hash (`index-BtUZMbqF.js`) differs from the current local build hash, so do not attribute its results to the checked-out implementation.

## Local build baseline

Executed at commit `54700ead` on 2026-12-04:

- `npm run lint`: exit 0. ESLint emitted a notice that the local `baseline-browser-mapping` dataset is over two months old; this command does not lint `.jsx` files under the current ESLint file pattern.
- `npm run build`: exit 0; TypeScript project check, Vite production build, and prerender completed. Prerender reports 13 public routes and writes `dist/sitemap.xml`.
- `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`: local requests returned 200 for `/`, `/country/italy/`, all four guide routes, `/robots.txt`, and `/sitemap.xml`. Vite preview also returned 200 for `/unlikely-path/` via SPA fallback, unlike production Vercel's 404. This documents local preview behavior; it does not establish production deployment rewrites.
- Vite output: JavaScript 424.29 KB raw / 132.69 KB gzip; CSS 103.52 KB raw / 14.69 KB gzip. These are bundle artifact sizes, not total transferred bytes on a cold mobile session.
- Source assets in `src/assets`: 3.5 MiB on disk (`du -ch`, rounded). This is not the selected responsive image transfer size.
- Existing build output warnings: Node `module.register()` deprecation and React DOM warnings for non-boolean `jsx` and `global` attributes. They did not fail the build.
- No production code was changed for PR-01. Local build artifacts are ignored/generated and are not deployment evidence.

## Not measured / blockers

- Repeatable mobile and desktop Lighthouse medians (>=3 each): no Chrome/Chromium executable or Lighthouse CLI is installed in this environment. The retained single-run report does not satisfy the plan’s repeatability criterion.
- Field LCP/INP/CLS and indexation/queries: Search Console, CrUX and Bing Webmaster access not connected.
- Deployment commit, Vercel project/aliases, Italy upstream ownership, Cloudflare rules, WAF/bot behavior, cache configuration and request logs: no account/configuration access. Response headers identify Vercel on corporate and Cloudflare in front of Italy; the Italy origin provider is unconfirmed.
- Full Italy public-route inventory, Italy status/metadata checks beyond `/`, `robots.txt`, and `sitemap.xml`; crawler user-agent fetch tests; production rendered-DOM comparison and complete link crawl: not completed in PR-01.
- Visual/accessibility manual checks, axe report, test lead submission, and consented student media review: no browser automation and no owner approval/data were available.

See [`PERFORMANCE_AUDIT.md`](PERFORMANCE_AUDIT.md) for the evidence-based baseline and limitations, and [`IMPLEMENTATION_GAP_ANALYSIS.md`](IMPLEMENTATION_GAP_ANALYSIS.md) for source/deployment drift and remaining work.
