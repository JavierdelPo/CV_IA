# Technical Plan: Javier del Pozo Zapirain Portfolio

- **Path**: `specs/001-portfolio/plan.md`
- **Specification Reference**: `specs/001-portfolio/spec.md`
- **Constitution Reference**: `.specify/memory/constitution.md`

---

## 1. Stack & Tooling Selection

| Layer | Technology | Rationale & Justification |
| :--- | :--- | :--- |
| **Bundler & Build Tool** | **Vite** | Sub-second HMR, optimized Rollup bundling, native ES modules, lightweight tree-shaking needed to maintain the ≤150 KB initial bundle budget. |
| **UI Framework** | **React 18 / 19** + **TypeScript** | Strict type safety, component modularity, seamless accessibility primitives, and clean state management. |
| **Styling** | **Tailwind CSS** | Zero-runtime CSS, precise breakpoint management, purgeable utility classes ensuring a minimal CSS footprint (<10 KB gzipped). |
| **Motion** | **Framer Motion** | Declarative layout animations, springs, automatic `prefers-reduced-motion` integration, pause-when-off-screen controls without the overhead of GSAP or Three.js. |
| **Icons** | **Lucide React** | Tree-shakeable, clean SVGs that align with modern editorial data aesthetics. |
| **AI SDK** | **@google/genai** | Official Google GenAI SDK for Gemini API integration, executed exclusively within serverless endpoints. |
| **Deployment Target** | **Vercel** | Edge/Serverless functions support (`/api/chat`), global CDN caching, native preview deployments, and zero-config HTTPS. |

---

## 2. System Architecture & Directory Structure

```text
C:\my-portfolio\
├── .specify/
│   └── memory/
│       └── constitution.md        # Core engineering principles & Rule Zero
├── specs/
│   └── 001-portfolio/
│       ├── spec.md                # Requirements, user stories, acceptance criteria
│       ├── plan.md                # Architecture, technical choices, decisions
│       └── tasks.md               # Verifiable task breakdown
├── AGENTS.md                      # AI agent guardrails, commands, definition of done
├── docs/
│   └── source/
│       └── cv.pdf                 # Ground truth CV document
├── knowledge/                     # Source of truth for AI Assistant (RAG)
│   ├── profile.md                 # Biographical, location, contact, current role
│   ├── experience.md              # Work history (Data Seed Metrics, Executive Forum)
│   ├── education.md               # ESIC Data Science, Marketing, Retamar
│   ├── skills.md                  # Power BI, Excel, AI, Languages
│   └── volunteering.md            # Cáritas, Torcal, Sports
├── api/                           # Vercel Serverless Functions
│   └── chat.ts                    # Gemini API endpoint with rate limiting & fallback
├── public/
│   ├── cv.pdf                     # Public download target
│   └── favicon.svg                # Clean geometric brandmark
├── src/
│   ├── assets/                    # Static visual assets
│   ├── content/
│   │   ├── es.json                # Complete Spanish copy (Identical structure)
│   │   └── en.json                # Complete English copy (Identical structure)
│   ├── components/
│   │   ├── common/
│   │   │   ├── Container.tsx      # Shared single-alignment container (390/1366/1440/1920px)
│   │   │   ├── Button.tsx         # Accessible interactive button with visible focus
│   │   │   ├── Modal.tsx          # Focus-trapped accessible dialog
│   │   │   └── LanguageToggle.tsx # ES / EN selector with state persistence
│   │   ├── hero/                  # Headline, one-line identity, CTAs
│   │   ├── about/                 # Grounded biography & personal interests
│   │   ├── experience/            # Interactive timeline & responsive detail drawer
│   │   ├── projects/              # Filterable project cards & accessible modal
│   │   ├── signature/             # Selected interactive signature feature
│   │   ├── skills/                # Grounded technical skill visualizer
│   │   ├── education/             # ESIC degrees & academic milestones
│   │   ├── contact/               # Validated contact form & direct reach-out
│   │   └── chat/                  # "Ask about my profile" AI assistant (lazy-loaded)
│   ├── hooks/
│   │   ├── useLanguage.ts         # Language context and storage hook
│   │   ├── useInViewAnimation.ts  # Animation observer that pauses when off-screen
│   │   └── useKeyboardTrap.ts     # A11y keyboard focus trap
│   ├── lib/
│   │   ├── localSearch.ts         # In-memory keyword search fallback for RAG
│   │   └── constants.ts           # Route, layout, and rate limit constants
│   ├── types/
│   │   └── content.d.ts           # Strict TypeScript schema for bilingual content
│   ├── App.tsx                    # Root layout with lazy-loaded modules
│   ├── index.css                  # Tailwind base & custom focus styles
│   └── main.tsx                   # React DOM entry point
├── .env.example                   # GEMINI_API_KEY=your_key_here
├── .gitignore                     # Node modules, dist, and .env* (except .env.example)
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Key Architectural Decisions & Trade-Offs

### 3.1 Strict Separation of Content & Bilingual Architecture
- **Decision**: Store all UI text in `src/content/es.json` and `src/content/en.json` backed by a unified TypeScript interface (`ContentSchema`).
- **Rationale**: Guarantees parity between Spanish and English versions. Changes to copy or new translation strings produce compile-time type errors if a key is missed in either language.
- **Rule Zero Compliance**: Every string in `es.json` and `en.json` is traced directly to `docs/source/cv.pdf` and verified user information.

### 3.2 Server-Side Only AI Assistant with Keyword Fallback
- **Decision**: The Gemini API key is never bundled in client code. Requests go through `/api/chat.ts`.
- **Edge Security & Rate Limiting**: The endpoint inspects `x-forwarded-for` to enforce a rate limit of 10 requests per minute per IP, rejecting payloads exceeding 250 characters.
- **Keyword Fallback**: If `GEMINI_API_KEY` is not configured locally or in staging, the client transparently falls back to `localSearch.ts`, which extracts relevant facts from `/knowledge/*.md` via keyword matching, ensuring the portfolio is 100% testable offline and without paid tokens.

### 3.3 Performance Budget Enforcement (≤ 150 KB Initial Bundle)
- **Lazy Loading**: The AI chat assistant component (`<ChatAssistant />`) and project modal components are dynamically imported using `React.lazy()` and `Suspense`.
- **CSS Strategy**: Tailwind CSS purges all unused utilities during the Rollup production build, yielding a minimal stylesheet (<10 KB gzipped).
- **Reduced Motion**: Motion hooks check `window.matchMedia('(prefers-reduced-motion: reduce)')` to disable animated transitions automatically for users who request it.

### 3.4 Shared Container Alignment Strategy
- **Decision**: All major sections wrap their content in a shared `<Container>` component.
- **Rules**:
  - Max width clamped at `max-w-6xl` (1152px) or `max-w-7xl` (1280px) to provide balanced margins at 1366px, 1440px, and 1920px.
  - Consistent horizontal padding (`px-4 sm:px-6 lg:px-8`) ensuring identical left and right alignment on 390px mobile viewports.
  - Strict prevention of overflow: `overflow-x: hidden` on root elements.

---

## 4. Verification & Testing Strategy

1. **Compilation Check**: `npm run build` must complete with zero errors.
2. **Type Safety**: `npm run type-check` (running `tsc --noEmit`) must report 0 diagnostics.
3. **Responsive Visual Testing**:
   - Dev server inspected at 390 × 844 px (iPhone 12/13/14), 1366 × 768 px (standard laptop), and 1440 × 900 px (desktop).
4. **Lighthouse Audit**: Run Google Lighthouse audits on production preview build. Validate:
   - Performance ≥ 90 (Mobile) / ≥ 95 (Desktop).
   - Accessibility ≥ 95.
   - Cumulative Layout Shift (CLS) < 0.1.
5. **Truthfulness & Data Audit**:
   - Automated grep for forbidden buzzwords ("synergy", "cutting-edge", "end-to-end", "seamless").
   - Verification that every metric and date matches `docs/source/cv.pdf`.
   - Comprehensive inventory of all remaining `TODO` fields.
