# PR-02 — Hero Rendering and Critical Loading

**Branch:** `perf/pr-02-hero-critical-rendering`
**Base checkout:** PR-01 host-discovery branch, commit `54700ead`
**Date:** 2026-12-04
**Scope:** homepage hero only. No route, auth, backend, or deployment changes.

## Changes

- Removed `useEffect`/`useState` visibility gating. The hero headline, description, highlights, and primary CTA now render without an initial `opacity-0` or translated state.
- Removed the hero copy wrapper's entrance transition. The initial heading and CTA have no entrance animation.
- Hid the decorative, continuously scrolling photo flow below the `md` breakpoint. Desktop decoration remains; its existing global `prefers-reduced-motion: reduce` rule disables the marquee animation.
- Removed backdrop blur from the hero badge and highlight cards.
- Limited CTA hover transitions and arrow movement to `motion-safe` so reduced-motion users do not get the hover transforms/transitions.

## Before and after evidence

| Measure | Before | After | Evidence / limitation |
|---|---|---|---|
| Critical hero visibility in source | Initial state false; SSR/first render selected `translate-y-8 opacity-0` until an effect ran after mount. | No visibility state/effect or opacity/translation entrance class on hero content. | Verified source diff and built prerendered homepage HTML. |
| Headline, description, primary CTA in prerendered HTML | Text was present in markup but the whole content wrapper was initially styled invisible. | All three are present; hero markup contains no opacity gate, entrance translation, or backdrop-blur class. | Automated string/class assertion against `dist/index.html` passed after build. |
| Continuous photo flow on mobile | `VisaPhotoFlow` rendered at all viewport sizes. | Decorative flow wrapper is `hidden md:block`; no photo flow is displayed below the `md` breakpoint. | Verified built HTML class. No browser was available for visual/device emulation. |
| Reduced-motion behavior | Existing global CSS already set marquee animation to `none` for `prefers-reduced-motion: reduce`. | Existing marquee rule remains; hero hover transitions are now `motion-safe`. | Built CSS contains `prefers-reduced-motion:reduce` marquee rule and `motion-safe` no-preference rule. |
| Hero backdrop blur layers | 2 (`backdrop-blur-sm` on badge and highlights). | 0. | Source and generated HTML check. |
| Main JS bundle | 424.29 KB raw / 132.69 KB gzip. | 424.26 KB raw / 132.67 KB gzip. | Same repository build settings; Vite output. Difference: -0.03 KB raw / -0.02 KB gzip. |
| Main CSS bundle | 103.52 KB raw / 14.69 KB gzip. | 104.44 KB raw / 14.77 KB gzip. | Same repository build settings; Vite output. Difference: +0.92 KB raw / +0.08 KB gzip, including responsive and motion-safe utilities. |
| Lighthouse LCP / TBT / CLS | The retained single production mobile snapshot recorded 2.69 s / 105.5 ms / 0.013. | Not measured. | No Chrome/Chromium or Lighthouse CLI is available. The retained report's deployed bundle differs from this checkout, so it is not a matched before-run for this code. No performance improvement is claimed. |

## Validation

- `npm run lint` — passed (exit 0); emitted the existing notice that `baseline-browser-mapping` data is over two months old.
- `npm run build` — passed (exit 0); TypeScript check, Vite production build, and prerender of 13 routes completed.
- Built-HTML assertion — passed: headline, description, and CTA are present; critical hero markup has no `opacity-0`, `translate-y-8`, or `backdrop-blur`; photo wrapper is hidden below `md`.
- Built CSS inspection — confirmed the existing reduced-motion marquee rule and generated motion-safe no-preference variant.
- Build still emits existing Node `module.register()` deprecation and React DOM `jsx`/`global` attribute warnings. No browser visual, JS-disabled screenshot, LCP trace, or hydration test was available.

## Tradeoffs and rollback

The animated approval-photo backdrop is removed from mobile and small tablet layouts; it remains on desktop. The badge/highlight background is more opaque after blur removal. These are the only intentional visual changes. No real-user or Lighthouse delta is asserted.

Rollback this PR by reverting the `HeroSection.jsx` change. There is no deployment action in this branch; merging or deploying requires separate approval.
