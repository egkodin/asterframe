# Production quality floor

Use the checks relevant to the surface and platform. They are test prompts, not evidence that an implementation passed.

### Accessibility

- semantic elements and correct accessible names;
- visible keyboard focus and complete keyboard path;
- normal text contrast ≥4.5:1; large text ≥3:1 at 18pt regular (24 CSS px) or 14pt bold (about 18.67 CSS px), with applicable exceptions; compare unrounded ratios and verify the actual background, themes, and states;
- no color-only meaning;
- aim for 44×44 CSS px comfortable touch targets where touch is expected; verify the applicable WCAG target-size criterion and its exceptions separately;
- labels remain visible; errors are associated with fields and announced appropriately;
- native controls and correct overlay/tab semantics; modal focus trapping/restoration, Escape and keyboard paths where applicable; no focus trap in ordinary tooltips/popovers;
- reduced-motion support and no seizure-prone flashing;
- charts have text/table fallbacks when required.

### Responsive behavior

- mobile-first hierarchy, not merely shrinking desktop;
- no accidental page overflow; necessary wide data views may use a deliberate accessible horizontal scroller;
- use readable type for the platform; 16px mobile body text is a useful starting point, not a WCAG compliance test;
- controlled line length: roughly 35–60 characters mobile, 60–75 desktop;
- safe handling of long labels, localization, zoom, landscape, dynamic viewport units, and fixed UI offsets;
- test representative breakpoints with actual copy, long/localized content, zoom, safe areas, input devices, and persistent controls;
- avoid nested scroll regions unless the task needs them; preserve data and keyboard access instead of clipping to hide overflow.

### Performance

- reserve media dimensions to avoid CLS;
- prioritize the real LCP asset, lazy-load below the fold;
- avoid unnecessary client components and third-party scripts;
- keep interaction feedback immediate and per-frame work within budget;
- virtualize genuinely large lists;
- do not animate layout for decoration;
- clean up effects, observers, timers, and listeners;
- diagnose with real measurements when performance is in scope; distinguish lab Lighthouse results from field Core Web Vitals and never invent improvements.

### Content and states

- real content or clearly marked placeholders; never invent proof, statistics, testimonials, or customers;
- active voice and stable action vocabulary;
- explicit loading, empty, error, success, disabled, hover, focus, pressed, and destructive-confirmation states where relevant;
- errors explain what happened and what the user can do next;
- empty states guide a useful first action;
- preserve drafts, filters, selection, pagination, and navigation state when the task requires them;
- use appropriate inline errors, toast/status messages, and persistent banners; critical recovery instructions must not disappear;
- prevent duplicate submissions, expose pending work, and support cancellation/retry only when the underlying operation supports it; never fake a backend, success, or rollback;
- distinguish tabs from route navigation, defaults from one-run overrides, and selection from nested row actions; expose action scope clearly.

### Code

- work with the existing framework and styling strategy;
- no dependency added without a concrete benefit and version verification;
- one source of truth for tokens;
- Flexbox for one-dimensional layout, Grid for two-dimensional layout;
- semantic z-index scale;
- no arbitrary “9999” layering;
- no selector-specificity collisions or duplicated parallel systems;
- preserve public behavior and tests unless the user requests a breaking change;
- keep comments that explain real constraints, contracts, security, or edge cases; remove trivial narration in touched code when useful, preserving legal notices and executable behavior in comment-only tasks.
