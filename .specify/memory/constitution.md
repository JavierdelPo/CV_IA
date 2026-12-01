# Constitution: Core Principles for Javier del Pozo Zapirain's Portfolio

## 1. Truth First (Rule Zero)
- **Absolute Grounding**: Every single fact, number, date, URL, domain, tool, metric, or availability statement must come strictly and directly from verified user data or the official CV (`docs/source/cv.pdf`).
- **Zero Fabrication**: No invented metrics (no fake "99% accuracy", "millions of rows", "<80ms latency"). No fake client names, fictitious case studies, or fabricated GitHub usernames or URLs.
- **Explicit Gaps**: If any data point is missing or unverified (e.g., GitHub profile link, sample writing voice snippet, specific repo URLs), it must be explicitly designated as `TODO` and brought to the user's attention.

## 2. Secrets & Security
- **Server-Side Only**: All API credentials (specifically `GEMINI_API_KEY`) must reside strictly in serverless runtime environments (`.env.local` for local execution, Vercel Environment Variables in production). Never expose secrets in client bundles or client JavaScript.
- **Git Hygiene**: `.env*` must be included in `.gitignore` (except `.env.example`, which must contain only placeholder tokens such as `GEMINI_API_KEY=your_gemini_api_key_here`).

## 3. Performance Budget
- **Lighthouse Thresholds**:
  - Performance: ≥ 90 (Mobile) / ≥ 95 (Desktop).
  - Accessibility: ≥ 95.
  - Cumulative Layout Shift (CLS): < 0.1.
- **Bundle Constraints**: Initial JavaScript bundle ≤ 150 KB gzipped. AI Assistant chat modal and below-the-fold assets must be code-split and dynamically imported / lazy-loaded.
- **Animation Stewardship**: Continuous or loop animations must pause when out of viewport. Strict compliance with `prefers-reduced-motion` across all visual transitions.
- **Zero Heavy 3D Bloat**: No Three.js, GSAP, or heavy decorative animation frameworks. Use lightweight CSS, Canvas 2D, and Framer Motion thoughtfully.

## 4. Accessibility (a11y) & Usability
- **WCAG AA Standards**: Color contrast ratios ≥ 4.5:1 for body copy and ≥ 3:1 for large display text and interactive UI borders.
- **Keyboard Operability**: Full navigation capability via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Escape`, arrow keys for timeline and tabs).
- **Visible Focus**: Clear, high-visibility focus indicators on all interactive targets.
- **Semantic Structure**: Proper landmark tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), valid ARIA attributes (`aria-expanded`, `aria-modal`, `role="dialog"`), and alt text for all meaningful visual assets.

## 5. Responsive Consistency
- **Single Alignment Container**: All sections must align to a consistent left/right edge inside a shared max-width container across target viewports: 390px (mobile), 1366px (laptop), 1440px (desktop), and 1920px (ultrawide).
- **Zero Horizontal Overflow**: Zero horizontal scrollbars (`overflow-x: hidden` / containment) across all screen widths.
- **Human-Centric Styling**: Bespoke editorial identity tailored to a Data Analyst with marketing background. Strict ban on generic AI template clichés (neon cyber glow, glassmorphism overload, purple gradients, monospace body fonts, glitch/scramble text effects).

## 6. Verification Before Done
- **Deterministic Validation**: Code must compile without errors (`npm run build`), pass type checking (`tsc --noEmit`), and be visually verified in a live local dev server before declaring completion.
- **Multi-Device Audit**: Verification at 390px, 1366px, and 1440px viewports.
- **Data Integrity Sweep**: Full repository scan for ungrounded claims, unauthorized numbers, or unflagged `TODO` items.

## 7. Human Approves Publishing
- **Human Governance**: The human creator approves the specification, the visual direction, and the interactive signature feature before any application code is implemented. The final deployment and publishing require explicit human sign-off.
