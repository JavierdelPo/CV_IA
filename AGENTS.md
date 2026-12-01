# AGENTS.md: Operational Guardrails & Guidelines for AI Agents

This repository houses the personal CV/portfolio website for **Javier del Pozo Zapirain**. Any AI agent operating within this codebase must strictly comply with the policies, workflows, commands, and definition of done specified below.

---

## 1. Core Operating Commands

| Command | Purpose | When to Run |
| :--- | :--- | :--- |
| `npm run dev` | Starts Vite local development server on port 5173 | During active component and layout development. |
| `npm run build` | Compiles TypeScript and creates optimized production Rollup bundle in `/dist` | Before declaring any task complete or committing changes. |
| `npm run preview` | Serves the production `/dist` bundle locally | Prior to Lighthouse audits and bundle measurement. |
| `npx tsc --noEmit` | Strict type verification across all TypeScript files | After modifying content types, components, or API routes. |

---

## 2. Inviolable Agent Rules

### Rule Zero: Absolute Grounding (Never Invent Anything)
- Every single fact, job title, company name, metric, percentage, date, URL, or tool **must** originate directly from `MY DATA` or `docs/source/cv.pdf`.
- **Strictly Banned**:
  - Invented metrics (e.g., "processed 500,000 rows", "improved latency by 45%", "99.9% uptime").
  - Fabricated client names, fake projects, or synthetic awards.
  - Made-up GitHub usernames, domain names, or social links.
- If any detail is missing or unverified, you **must** write `"TODO"` and catalog it explicitly.

### Rule One: Security & Secrets Hygiene
- `GEMINI_API_KEY` must **only** be read inside serverless execution contexts (`/api/chat.ts`).
- Never pass or expose API keys into Vite client code (`import.meta.env.VITE_*` must never contain secrets).
- Ensure `.gitignore` ignores all `.env*` files except `.env.example` (which must contain dummy values only).

### Rule Two: Zero Heavy 3D or Decorative Bloat
- **Prohibited Libraries**: Three.js, `@react-three/fiber`, GSAP, Lottie, or heavy canvas particle generators.
- Use only lightweight CSS, Canvas 2D, SVG, and Framer Motion for clean, purposeful interaction.

### Rule Three: Tone of Voice & Editorial Rigor
- First-person perspective ("I am", "I analyzed", "I organized").
- Short, concrete, grounded sentences.
- **Banned Buzzwords**: "synergy", "end-to-end", "seamless", "cutting-edge", "game-changer", "passionate evangelist", "holistic".

### Rule Four: Performance & Accessibility Budgets
- Initial gzipped JavaScript bundle must be **≤ 150 KB**.
- Continuous animations must pause when off-screen; all motion must respect `prefers-reduced-motion`.
- Single shared `<Container>` ensures consistent horizontal alignment across 390px, 1366px, 1440px, and 1920px. Zero horizontal scroll overflow.
- 100% keyboard navigable with visible focus states.

---

## 3. Definition of Done (DoD)

An agent may only mark a task or phase as complete when all of the following conditions are met:
1. [ ] **Build Validation**: `npm run build` succeeds cleanly with zero errors.
2. [ ] **Type Safety**: `npx tsc --noEmit` reports zero type errors.
3. [ ] **Rule Zero Sweep**: Codebase has been grepped to confirm no hallucinated numbers, dates, or companies exist.
4. [ ] **Responsive Validation**: Verified at 390px, 1366px, and 1440px with zero layout breakage or overflow.
5. [ ] **A11y & Keyboard Check**: All interactive elements (timeline, modal, contact form, chat drawer) are operable via keyboard alone (`Tab`, `Enter`, `Escape`).
6. [ ] **Tasks Up-to-Date**: Progress is accurately marked in `specs/001-portfolio/tasks.md`.
7. [ ] **Human Sign-Off**: No application code is written until the human approves `specs/001-portfolio/spec.md`.
