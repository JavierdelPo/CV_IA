# Tasks: Javier del Pozo Zapirain Portfolio Implementation

- **Specification Reference**: `specs/001-portfolio/spec.md`
- **Plan Reference**: `specs/001-portfolio/plan.md`
- **Constitution**: `.specify/memory/constitution.md`

---

## Phase 1: Project Initialization & Configuration
- [x] **T1.1**: Initialize Vite + React + TypeScript project in `C:\my-portfolio`.
- [x] **T1.2**: Install and configure Tailwind CSS with custom editorial palette and typography.
- [x] **T1.3**: Configure `tsconfig.json` and strict type-checking flags.
- [x] **T1.4**: Configure `.gitignore` to protect `.env*` files (allowing only `.env.example`).
- [x] **T1.5**: Create `.env.example` with `GEMINI_API_KEY=your_gemini_api_key_here`.
- [x] **T1.6**: Copy CV PDF to `public/cv.pdf` for direct downloading.

## Phase 2: Ground Truth Knowledge & Content Structure
- [x] **T2.1**: Author knowledge base in `knowledge/` strictly from `docs/source/cv.pdf`:
  - `knowledge/profile.md`
  - `knowledge/experience.md`
  - `knowledge/education.md`
  - `knowledge/skills.md`
  - `knowledge/volunteering.md`
- [x] **T2.2**: Define TypeScript interface `ContentSchema` in `src/types/content.ts`.
- [x] **T2.3**: Create `src/content/es.json` with authentic, first-person text (no buzzwords).
- [x] **T2.4**: Create `src/content/en.json` with identical structure for English localization.
- [x] **T2.5**: Mark unverified details (e.g. GitHub URL, repo links) explicitly as `TODO`.

## Phase 3: Layout & Accessible Foundations
- [x] **T3.1**: Build shared `<Container>` component guaranteeing single left/right edge alignment across 390px, 1366px, 1440px, and 1920px viewports.
- [x] **T3.2**: Implement `useLanguage` hook and `<LanguageToggle>` component with `localStorage` persistence.
- [x] **T3.3**: Configure accessible typography, focus rings, and high-contrast color variables.
- [x] **T3.4**: Build header with logo, navigation links, language switcher, and CV download CTA.
- [x] **T3.5**: Build footer with copyright, links, and back-to-top trigger.

## Phase 4: Core Sections Implementation
- [x] **T4.1**: Build **Hero Section**:
  - One-line statement: Javier del Pozo Zapirain, Data Analyst at Data Seed Metrics.
  - Location tag: Madrid.
  - Action buttons: "Descargar CV", "Contactar conmigo", and "Ver experiencia".
- [x] **T4.2**: Build **About Section**:
  - Grounded background: ESIC Marketing + Data Science dual foundation.
  - Personal interests: Football, photography, reading, cinema.
- [x] **T4.3**: Build **Interactive Experience Timeline**:
  - Desktop: Horizontal/stepped interactive selection with click and keyboard arrow support.
  - Detail panel displaying dates, entity, bullet points, and tools.
  - Mobile: Clean responsive timeline.
- [x] **T4.4**: Build **Filterable Projects Section**:
  - Category filters (Data Analysis, Operations, Academic).
  - Clean project cards with tool badges.
  - Accessible modal dialog (`role="dialog"`, `aria-modal="true"`, focus trap, `Escape` key close).
- [x] **T4.5**: Build **Skills & Tools Section**:
  - Clear categorization (Data/BI, Business/Events, AI Tools, Languages).
  - Honest indicators without arbitrary fake percentages.
- [x] **T4.6**: Build **Education Section**:
  - ESIC University (Data Science final year & Marketing graduate).
  - Retamar / Fomento Fundación.
  - Volunteering (Cáritas Banco de Alimentos, Campos de Trabajo).
- [x] **T4.7**: Build **Contact Section**:
  - Form with client-side validation (Name, Email, Subject, Message).
  - One-click copy email button with feedback tooltip.
  - LinkedIn profile link.

## Phase 5: Signature Feature Implementation
- [x] **T5.1**: Implement the selected signature interactive feature: **Option 1: Interactive Experience & Impact Matrix** (`ImpactMatrix.tsx`), mapping skills to real experiences.
- [x] **T5.2**: Ensure full keyboard operability and zero layout shift.

## Phase 6: AI Assistant ("Ask About My Profile")
- [x] **T6.1**: Implement `localSearch.ts` for offline/fallback keyword search over `/knowledge/*.md`.
- [x] **T6.2**: Create serverless API handler `api/chat.ts` with `@google/genai`:
  - Rate limiting (max 10 requests/min per IP).
  - Maximum input length restriction (250 chars).
  - Strict system prompt (answers ONLY from knowledge base; admits unknowns; invites direct contact).
  - Fallback model list if primary model is unavailable.
- [x] **T6.3**: Build `<ChatAssistant>` drawer/modal component with lazy loading (`React.lazy`).
- [x] **T6.4**: Ensure floating trigger button is accessible and does not block content on mobile.

## Phase 7: Performance, Accessibility & Multi-Viewport Verification
- [x] **T7.1**: Measure initial JavaScript bundle size (enforce ≤ 150 KB gzipped: achieved **66.6 KB**).
- [x] **T7.2**: Verify `prefers-reduced-motion` compliance across CSS and components.
- [x] **T7.3**: Verify pause-when-off-screen behavior for animations.
- [x] **T7.4**: Test responsive alignment and zero horizontal overflow at 390px, 1366px, and 1440px (verified via Chrome headless screenshots).
- [x] **T7.5**: Run automated Lighthouse audit:
  - Mobile Performance: **100 / 100**
  - Desktop Performance: **100 / 100**
  - Accessibility: **96 / 100**
  - Best Practices: **100 / 100**
  - Cumulative Layout Shift (CLS): **0.000**

## Phase 8: Data Audit & Final Deliverables
- [x] **T8.1**: Comprehensive code search for any invented numbers, fake metrics, or unverified claims.
- [x] **T8.2**: Collate complete list of all `TODO` items requiring user input (GitHub URL, repo URLs).
- [x] **T8.3**: Verify clean build (`npm run build`) and update `tasks.md` with final completion status.
