# Specification: Javier del Pozo Zapirain - Personal Portfolio & Interactive Profile

- **Document Version**: 1.0.0
- **Status**: Pending Human Approval
- **Author**: Antigravity (Pair Programming with Javier del Pozo Zapirain)
- **Path**: `specs/001-portfolio/spec.md`

---

## 1. Executive Summary & Profile Context

This specification outlines the technical architecture, user experience, content model, and functional requirements for the personal portfolio of **Javier del Pozo Zapirain**, Data Analyst at Data Seed Metrics based in Madrid.

### Profile Fact Sheet (Source of Truth: `MY DATA` & `docs/source/cv.pdf`)
* **Full Name**: Javier del Pozo Zapirain
* **Current Role**: Data Analyst
* **Current Company**: Data Seed Metrics
* **Location**: Madrid, Spain (Pozuelo de Alarcón)
* **Email**: jdelpozozapirain@gmail.com
* **LinkedIn**: `https://www.linkedin.com/in/javier-del-pozo-zapirain-5a3127295`
* **GitHub**: `TODO` (User to supply GitHub profile URL)
* **Phone**: +34 669 487 437 (available on CV; optional to expose publicly or gate behind contact)
* **Education**:
  * Título Superior en Data Science en ESIC University (En curso, último año, turno de tarde 17:00–22:00)
  * Grado en Marketing por ESIC University (Graduado)
  * Bachillerato en Fomento Fundación (Colegio Retamar)
* **Professional Experience**:
  * Data Analyst at Data Seed Metrics (Current role)
  * Responsable de Eventos en Executive Forum España (Marzo 2025 – Junio 2026, Madrid): Planificación de ~16 eventos mensuales, acuerdos con hoteles, ponentes, gestión de redes sociales.
  * Profesor Particular (universitarios, Bachillerato y ESO)
  * Monitor y Entrenador: Asociación Cultural Torcal (2018, 2020–2023, 2025), Entrenador en campeonato internacional MIF Fátima (2023).
* **Technical Skills**:
  * Ofimática: Microsoft Excel, Word, PowerPoint
  * Análisis y visualización: Microsoft Power BI
  * Inteligencia artificial: Claude, ChatGPT
* **Languages**: Español (nativo), Inglés (B2)
* **Volunteering**: Banco de Alimentos con Cáritas (2020–2022, coordinador 2 últimos años), Campos de trabajo (Torcal / Parroquia Santa María de Caná en Asturias 2017, Vigo 2018, Burgos 2021).
* **Interests**: Deporte (fútbol), fotografía, lectura y cine.
* **Tone of Voice**: First person, short concrete sentences, zero corporate buzzwords ("synergy", "end-to-end", "cutting-edge" are strictly banned).

---

## 2. User Stories

### US-1: Recruiter in a Hurry (5-Second Evaluation)
> **As a** hiring manager or tech recruiter reviewing dozens of candidate profiles,  
> **I want** to see Javier's core value proposition, current role, location, primary skills, and a direct CV download button above the fold,  
> **So that** I can qualify him within 5 seconds without hunting through menus.

### US-2: International Visitor / English-Speaking Client
> **As an** international recruiter or colleague who does not speak Spanish,  
> **I want** to toggle the entire portfolio language to English with a single click,  
> **So that** all professional roles, education details, and project narratives are presented in fluent, natural English with identical layout and fidelity.

### US-3: Prospect / Recruiter Wishing to Contact Javier
> **As a** visitor interested in collaborating with or interviewing Javier,  
> **I want** to send a message via a simple, accessible contact form with instant field validation, or copy his email with one click,  
> **So that** I can reach out immediately without friction or broken mailto links.

### US-4: Technical Reviewer / Curious Explorer ("Ask About My Profile" AI)
> **As a** team lead or interviewer seeking deeper insights into Javier's background,  
> **I want** to query an embedded AI assistant about his experience, coursework, tools, and availability,  
> **So that** I get instant, accurate, strictly grounded answers directly from his CV and verified data without hallucinations.

### US-5: Detail-Oriented Evaluator (Interactive Experience & Projects)
> **As an** engineering or analytics lead,  
> **I want** to interactively step through Javier's career timeline and explore project details in an accessible modal dialog,  
> **So that** I can understand the context, tools used, and concrete outcomes of his work.

---

## 3. Functional Requirements

### 3.1 Global Navigation & Structure
- **Container Alignment**: All page sections adhere strictly to a single centered layout container with consistent padding across 390px, 1366px, 1440px, and 1920px viewports.
- **Language Switcher**: Toggle between Spanish (`es`) and English (`en`). Content is decoupled into `src/content/es.json` and `src/content/en.json` with identical JSON keys. Language preference is persisted in `localStorage`.
- **Theme / Aesthetics**: High-contrast, authentic editorial styling. No dark neon, no glassmorphism overload, no purple gradients.
- **Accessibility**: Full keyboard accessibility (`Tab`, `Shift+Tab`, `Enter`, `Escape`), visible focus rings, ARIA landmarks, `prefers-reduced-motion` compliance.

### 3.2 Page Sections
1. **Header & Navigation**:
   - Javier del Pozo Zapirain branding.
   - Navigation links: About, Experience, Projects, Skills, Contact.
   - Quick action: Language toggle (`ES` / `EN`) + CV Download CTA.
2. **Hero Section**:
   - Single-line concise headline stating identity and discipline.
   - Location tag: Madrid, Spain.
   - Current status: Data Analyst at Data Seed Metrics.
   - Primary CTAs: "Download CV" (direct download of `cv.pdf`) and "Contact Me".
3. **About Section**:
   - First-person, grounded biography reflecting Javier's transition from Marketing graduate to Data Science specialist and Data Analyst.
   - Core ethos: pragmatic, structured, analytical, hands-on.
   - Personal interests (football, photography, reading, cinema, volunteering) presented cleanly as character context.
4. **Interactive Experience Timeline**:
   - Desktop: Horizontal or stepped interactive timeline where clicking or using keyboard arrows selects a role and reveals the detailed panel (dates, entity, responsibilities, tools).
   - Mobile: Vertical fluid timeline with expand/collapse detail views.
   - Real data entries:
     - Data Analyst at Data Seed Metrics (Current)
     - Responsable de Eventos at Executive Forum España (03/2025 – 06/2026)
     - Profesor Particular & Monitor / Entrenador (Asociación Cultural Torcal, MIF Fátima)
     - Voluntariado (Cáritas Banco de Alimentos, Campos de Trabajo)
5. **Projects Section**:
   - Filterable cards by category (e.g., Data Analysis, Marketing & BI, Academic Projects).
   - Card displays title, brief summary, tool badges (Power BI, Excel, etc.), and "View Details" trigger.
   - Accessible Modal (`role="dialog"`, `aria-modal="true"`, focus trapped, `Escape` to close): Detailed explanation of problem, methodology, tools, and results.
   - *Note*: If external GitHub repositories or live URLs are not yet public, cards clearly display "Academic / Corporate Project - Details on Request" or `TODO` for public repo links.
6. **Skills & Tooling Section**:
   - Grouped logically:
     - Data Analysis & BI: Microsoft Power BI, Excel (Advanced modeling)
     - Business & Marketing: Event Management, Corporate Coordination, Stakeholder Communication
     - Modern AI Tooling: Claude, ChatGPT for workflow acceleration
     - Languages: Spanish (Native), English (B2)
   - Visual indicators that avoid arbitrary percentage bars (no fake "90% skill" bars).
7. **Education & Certifications Section**:
   - Título Superior en Data Science — ESIC University (In progress, final year)
   - Grado en Marketing — ESIC University (Graduated)
   - Bachillerato — Fomento Fundación / Colegio Retamar
8. **Contact Section**:
   - Functional contact form: Name, Email, Subject, Message.
   - Client-side validation with readable error messages.
   - Direct contact links: Email copy button (`jdelpozozapirain@gmail.com`), LinkedIn profile link.
9. **Footer**:
   - Copyright © Javier del Pozo Zapirain.
   - Open-source repository link (or `TODO`).
   - Quick language toggle and back-to-top link.

### 3.3 Signature Interactive Feature (To be chosen by User)
Three candidates are proposed in Section 6. Upon approval, one will be integrated without adding performance bloat.

### 3.4 AI Assistant ("Ask About My Profile")
- **Interface**: Floating button activating a drawer or modal dialog. Lazy-loaded to preserve the initial bundle budget (≤ 150 KB).
- **Knowledge Base**: `/knowledge/*.md` files written strictly and exclusively from `MY DATA` and `docs/source/cv.pdf`.
- **RAG & Inference Pipeline**:
  - Gemini API integration via `@google/genai` executed in a serverless endpoint (`/api/chat`).
  - Fallback mechanism: Local keyword/BM25 search if no API key is provided or if external API quota is exceeded.
  - IP-based rate limiting & maximum prompt length enforcement.
  - Strict system prompt: Answer ONLY about Javier del Pozo Zapirain using provided facts. If unknown or not covered, explicitly say so and suggest contacting Javier directly at `jdelpozozapirain@gmail.com`.
  - Zero hallucination guarantee.

---

## 4. Acceptance Criteria (Given / When / Then)

### Scenario 1: Initial Page Load & Performance Budget
- **Given** a visitor loads the portfolio on mobile or desktop on a standard 4G connection,
- **When** the page finishes initial render,
- **Then** the initial JavaScript bundle is ≤ 150 KB gzipped, Lighthouse Performance is ≥ 90 (Mobile) / ≥ 95 (Desktop), Accessibility is ≥ 95, and CLS is < 0.1.

### Scenario 2: Language Switching Fidelity
- **Given** the visitor is viewing the website in Spanish (`es`),
- **When** they click the English language toggle (`EN`),
- **Then** all navigation items, hero copy, timeline details, project cards, modal text, and contact labels switch immediately to English without reloading the page, and the selection is saved in `localStorage`.

### Scenario 3: Timeline Keyboard Navigation
- **Given** a keyboard-only user tabs into the Experience section,
- **When** they press Arrow Right / Arrow Left (or Tab through milestone buttons) and hit Enter/Space,
- **Then** the corresponding experience role highlights with a visible focus indicator, and the detail panel updates its content dynamically with proper ARIA live announcement.

### Scenario 4: Project Detail Modal Accessibility
- **Given** a user opens a project detail modal,
- **When** the modal appears,
- **Then** focus is trapped within the modal, scrolling on the background body is prevented, pressing `Escape` closes the modal, and focus returns to the initiating card button.

### Scenario 5: Contact Form Validation
- **Given** a user tries to submit the contact form with an invalid email or empty message,
- **When** they click "Submit",
- **Then** submission is halted, visible inline error messages identify the exact invalid fields, and focus moves to the first invalid input.

### Scenario 6: AI Assistant Strict Truthfulness
- **Given** a user asks the AI assistant: *"Did Javier build a machine learning model for NASA?"* (or any ungrounded fact),
- **When** the query is evaluated,
- **Then** the assistant responds that this information is not part of Javier's verified background and offers to connect via his contact email.

### Scenario 7: Gemini API Server-Side Security
- **Given** the portfolio is built and inspected in browser dev tools,
- **When** the client-side JavaScript bundles, network requests, and environment variables are analyzed,
- **Then** `GEMINI_API_KEY` is completely absent from all client bundles and network payloads, and is invoked only inside `/api/chat`.

---

## 5. Out of Scope

- User authentication / login systems.
- Heavy 3D graphics, WebGL canvases, Three.js or GSAP animations.
- Dynamic CMS or database backend (content is statically compiled from JSON/Markdown).
- Direct payment processing or e-commerce features.
- Automated unsolicited scraping or spamming mechanisms.

---

## 6. Design Proposals & Interactive Feature Options

*(Presented for human selection as part of Step 2)*

### Visual Direction Options
1. **Direction A — "Editorial Data Minimalist" (Recommended)**
   - **Palette**: Deep Navy (`#0A192F`), Slate Grey (`#4A5568`), Crisp Alabaster (`#F7FAFC`), Accent Amber/Ochre (`#D97706`), Neutral White (`#FFFFFF`).
   - **Typography**: `Instrument Sans` / `Plus Jakarta Sans` for titles + `Inter` for body copy.
   - **Personality**: Grounded, intellectual, precise — evokes high-end analytical publications (e.g., Financial Times / Economist data journalism).
2. **Direction B — "Nordic Studio Warmth"**
   - **Palette**: Deep Espresso/Charcoal (`#1E1E24`), Warm Bone White (`#F9F6F0`), Sage Green (`#4E6E58`), Rust Accent (`#C85A32`), Card Oatmeal (`#EFECE6`).
   - **Typography**: `Fraunces` or `Newsreader` (Editorial Serif) for headers + `Geist` or `Inter` for clean sans body copy.
   - **Personality**: Thoughtful, craftsmanship-driven, approachable — conveys human-centric data storytelling.
3. **Direction C — "Monochrome Industrial Metric"**
   - **Palette**: True Neutral Charcoal (`#121214`), Steel Gray (`#71717A`), Clean Snow (`#FAFAFA`), Vibrant International Klein Blue (`#2563EB`) as sharp intentional data accent.
   - **Typography**: `Space Grotesk` for data headers + `Geist` for body copy.
   - **Personality**: High clarity, modern efficiency, structured logic — mirrors contemporary data observability dashboards without gimmicks.

### Signature Interactive Feature Options
1. **Option 1 — "Interactive Experience & Impact Matrix" (Recommended)**
   - An interactive two-dimensional matrix linking Javier's concrete experiences (Data Seed Metrics, Executive Forum, Torcal, University) directly with the specific tools and skills applied (Power BI, Excel, Event Strategy, AI tools), allowing recruiters to click any skill to highlight where it was proven in practice.
2. **Option 2 — "Executive Event Operations & Data Walkthrough"**
   - A step-by-step case study slider dissecting how Javier coordinated and delivered 16 high-level executive corporate forums per month at Executive Forum España, tracking the workflow from speaker outreach to live operations and post-event reporting.
3. **Option 3 — "Recruiter Quick-Filter Mode"**
   - A top-bar toggle: *"View as: Recruiter (2 min read) | Data Lead (Technical depth) | Full Story"*, instantly adjusting the timeline and project card detail levels dynamically with fluid layout animations.

---

## 7. Approval & Sign-Off

- [ ] **Constitution Approved**: `.specify/memory/constitution.md`
- [ ] **Specification Approved**: `specs/001-portfolio/spec.md`
- [ ] **Visual Direction Selected**: Option A / Option B / Option C
- [ ] **Signature Feature Selected**: Option 1 / Option 2 / Option 3
- [ ] **Permission to proceed to Plan & Application Code**: Awaiting User Confirmation
