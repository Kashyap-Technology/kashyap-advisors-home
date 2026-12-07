# PR-03 — Automated Responsive Image Optimization

**Branch:** `perf/pr-03-responsive-images`
**Base checkout:** PR-02 branch at `54700ead`
**Date:** 2026-12-04
**Scope:** destination images, flags, and Kashyap Advisors logo. No route, authentication, backend, or deployment behavior changed.

## Changes

- Added `npm run images:optimize`, a repeatable ImageMagick asset script. It generates AVIF destination variants at 320, 640, 960, 1280 and 1600 pixels; WebP flag variants at 64 and 128 pixels; 128/256-pixel logo WebP variants; and a 64-pixel PNG favicon.
- The script checks file-size budgets: destination candidates through 960w <=100 KB, 1280/1600w <=250 KB, flags <=5 KB, brand WebP <=20 KB, favicon <=15 KB, and the optimized shared PNG <=50 KB. It needs ImageMagick with AVIF support; this run used ImageMagick 7.1.2-36. Generated assets are checked in, so production builds do not require ImageMagick.
- Converted the oversized transparent 504x495 logo PNG from 201,024 bytes to a 256-color 44,690-byte PNG for existing social metadata. Header/footer now use 128/256w WebP; `index.html` uses a 64w favicon.
- Added one shared country-image manifest and used responsive `srcSet`/`sizes` for homepage destination cards, country flags, the Italy hero flag, header/footer logo, and country-detail hero/flag images. Explicit dimensions are set for layout stability.
- Destination card/flag images and footer logo are lazy-loaded with async decoding. The actual country-detail hero image is eager/high priority; visible but non-LCP header and flag images are eager/low priority.
- Added a narrowly scoped Vite inline-asset exception for optimized flags so their `srcSet` candidates remain emitted image files rather than data URLs. This avoids base64 candidates and keeps them independently selectable.

## Before and after metrics

| Asset group | Before | After | Result / qualification |
|---|---:|---:|---|
| 8 original destination images | 3,252,471 bytes total | Each has 320/640/960/1280/1600w AVIF candidates. | All 960w cards are 28,520–97,336 bytes. Across all eight images, the 640w candidates total 286,974 bytes; 960w candidates total 559,291 bytes. These are candidate-set totals, not a measured browser transfer. |
| 8 original flag files | 29,722 bytes total | 16 WebP candidates total 10,422 bytes (64w: 3,756 bytes; 128w: 6,666 bytes). | Browser picks by rendered size/DPR; individual candidates are 160–2,562 bytes. |
| Logo PNG used by header/footer | 201,024 bytes | Visible logo assets are 5,934 bytes (128w) and 13,514 bytes (256w); optimized PNG is 44,690 bytes. | PNG reduction: 77.8%. Header/footer transfer candidates are 93.3–97.0% smaller than the prior PNG. Logo transparency is preserved. |
| Main JS bundle | 424.26 KB raw / 132.67 KB gzip | 423.78 KB raw / 131.68 KB gzip | -0.48 KB raw / -0.99 KB gzip vs PR-02 build. |
| Main CSS bundle | 104.44 KB raw / 14.77 KB gzip | 105.22 KB raw / 14.80 KB gzip | +0.78 KB raw / +0.03 KB gzip. |
| Lighthouse / LCP / TBT / CLS | PR-01 retained single mobile snapshot: 2.69 s / 105.5 ms / 0.013. | Not remeasured. | Browser/Lighthouse executable remains unavailable. No performance score or field improvement is claimed. |

The Malta image was compared at display size between the original and quality-60 AVIF; no material visual difference was observed in that spot check. The logo was visually checked for color and transparency. No automated perceptual image-quality test or full browser screenshot comparison was run.

## Validation

- `npm run images:optimize` — passed with all configured byte budgets.
- `node --check scripts/optimize-images.mjs` — passed.
- `npm run lint` — passed (exit 0); the existing stale `baseline-browser-mapping` notice remains.
- `npm run build` — passed; TypeScript check, Vite build and prerender of 13 routes completed. The existing Node `module.register()` and React `jsx`/`global` warnings remain.
- Built-HTML asset check — passed for homepage and `/country/italy/`: all `srcSet` candidates resolve to built files; responsive images include `sizes`, width, height, loading and async decoding. Homepage contains 19 such responsive images; country detail has a responsive hero marked eager/high priority.
- Browser network-panel selection, CLS trace, mobile/desktop screenshot comparison and Lighthouse before/after were not available. Actual transfer depends on viewport/DPR and lazy-load behavior.

## Exact changed files

- `index.html`
- `package.json`
- `vite.config.ts`
- `scripts/optimize-images.mjs`
- `src/components/CountriesSection.jsx`
- `src/components/CountryDetail.jsx`
- `src/components/FooterSection.jsx`
- `src/components/Header.jsx`
- `src/components/HeroSection.jsx`
- `src/data/countriesData.js`
- `src/data/countryImageSources.js`
- `public/kasyap_advisors.png`
- `public/favicon-64.png`
- `public/images/brand/kashyap-advisors-128.webp`
- `public/images/brand/kashyap-advisors-256.webp`
- 40 AVIF files: `src/assets/optimized/countries/{austria,cyprus,georgia,germany,italy,malta,netherlands,uk}-{320,640,960,1280,1600}.avif`
- 16 WebP files: `src/assets/optimized/flags/{at,cy,de,gb,ge,it,mt,nl}-{64,128}.webp`

The pre-existing untracked `audits/PR-02_HERO_RENDERING.md` from the prior checkout was not changed by PR-03.
