const PROJECTS_DATA = {
    beforethenumbers: {
        title: 'Before the Numbers (PH)',
        category: 'Next.js & MongoDB HealthTech Platform',
        summary: 'Full-stack preventative metabolic health and community platform for Filipino families, pairing curated evidence, early-warning trackers, and ancestral nutrition blueprints with an integrated PWA ecosystem.',
        architecture: [
            { label: 'Frontend & Full-Stack Core', detail: 'Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4 with custom route middleware and TipTap rich-text authoring.' },
            { label: 'Backend & Database', detail: 'Versioned REST API (/api/v1/*) backed by MongoDB & Mongoose 9 schemas (Posts, Community Threads/Replies, Learning Resources, Leads, Consent Records, DeviceSync).' },
            { label: 'Infrastructure & Tooling', detail: 'Docker Compose local database parity, scheduled cron sync (/api/v1/cron/learning-sync), and signed asset download tokens.' }
        ],
        engineering: [
            { label: 'Validation & Data Integrity', detail: 'Strict Zod 4 schema validation across lead capture, subscriptions, and learning resource endpoints, plus consent & data-request audit logging.' },
            { label: 'Integrations & Automation', detail: 'Brevo email service integration, AI qualifier service, automated podcast/authority learning sync, and QR code generation for PWA/device sync.' },
            { label: 'Data Migration & SEO', detail: 'Custom TypeScript migration scripts (WordPress-to-Next.js and posts-to-community threads) alongside structured JSON-LD SEO/GEO schemas.' }
        ],
        qa: [
            { label: 'Multi-Layer Test Suite', detail: 'Jest unit/integration tests paired with Playwright E2E and regression suites (tests/e2e/regression) plus a custom environment sanity check (tests/sanity_check.ts).' },
            { label: 'Code & Type Safety', detail: 'TypeScript 5.9 type checking and ESLint enforcement across components, services, and API routes.' },
            { label: 'Delivery Workflow', detail: 'Git feature-branch workflow with .env template parity and staging verification before production deployment.' }
        ],
        links: [
            { label: 'Visit Live Site', url: 'https://www.beforethenumbers.org' }
        ]
    },
    solarcalc: {
        title: 'Off-Grid Solar Calculator',
        category: 'React + TypeScript Engineering & Simulation Suite',
        summary: 'Full-featured off-grid solar engineering suite for sizing appliance loads, PV arrays, LiFePO4 battery banks, inverters, MPPT/PWM charge controllers, and AWG wire gauges compliant with NEC/IEEE standards.',
        architecture: [
            { label: 'Frontend & Prerendering', detail: 'React 19, TypeScript, Vite 8, Tailwind CSS 4, and React Router 7 with a custom static prerendering pipeline (scripts/prerender.ts) for fast SEO-ready pages.' },
            { label: 'Backend & Localization', detail: 'Vercel serverless API functions (api/), Supabase integration, and multi-language i18next / react-i18next localization.' },
            { label: 'Media Automation', detail: 'Remotion programmatic video pipeline (remotion/) generating animated solar engineering explainer shorts.' }
        ],
        engineering: [
            { label: 'Modular Sizing Engine', detail: 'Decoupled calculation suite (calculateApplianceLoad, calculateSolarPanels, calculateBatteryBank, calculateInverterSize, calculateChargeController, calculateWireGauge, calculateMasterSystem).' },
            { label: 'NEC/IEEE & Regional Data', detail: 'Voltage-drop, ampacity, Voc cold-weather derating, and inverter surge math backed by regional peak-sun-hour and appliance preset databases.' },
            { label: 'Cost & Spec Simulation', detail: 'Real-time reactive recalculation across system voltage (12V/24V/48V), autonomy days, DoD, and estimated system cost ranges.' }
        ],
        qa: [
            { label: 'Build-Gated Sanity Check', detail: 'Automated domain sanity script (tests/sanity_check.ts) validating presets, battery/inverter/AWG outputs, and cost bounds inside npm run build.' },
            { label: 'Unit & Linting Suite', detail: 'Vitest + happy-dom unit tests, oxlint static analysis, and TypeScript (tsc -b) strict compilation.' },
            { label: 'Deployment Pipeline', detail: 'Vercel edge deployment gated by tsc -b && tsx tests/sanity_check.ts && vite build && npm run prerender.' }
        ],
        links: [
            { label: 'Visit Live Site', url: 'https://www.offgridsolarcalculator.com' }
        ]
    },
    glycosense: {
        title: 'GlycoSense (AI Health Companion)',
        category: 'React HealthTech SaaS & Decoupled Rebuild',
        summary: 'AI-driven metabolic health companion for tracking glucose readings, meals, biomarkers, and medications—currently live on Base44 while actively being rebuilt into a standalone, vendor-independent React architecture.',
        architecture: [
            { label: 'Frontend & UI System', detail: 'React 18, Vite 6, Tailwind CSS, Radix UI primitives, Recharts data visualizations, and React Hook Form with Zod validation.' },
            { label: 'Service & Data Abstraction', detail: 'Decoupled client service layer (glucoseService, mealService, biomarkerService, aiService, storageAdapter) bridging Base44 SDK toward a standalone DB/AI backend.' },
            { label: 'State & Routing', detail: 'TanStack React Query for caching/sync and React Router 6 across 15+ views (Dashboard, Readings, MealPlans, HealthCoach, RiskAssessment, Community).' }
        ],
        engineering: [
            { label: 'Migration-Ready Adapter Pattern', detail: 'Abstracted storage and AI service interfaces (storageAdapter.js, aiService.js) so persistence and LLM providers can be swapped without rewriting UI pages.' },
            { label: 'Clinical & Nutrition Workflows', detail: 'Structured logging for glucose readings, meal plans, medications, medical records, and backup/export (jsPDF, html2canvas).' },
            { label: 'Auth & Payments Scaffolding', detail: 'OAuth consent flow, authService, and Stripe client integration prepared for standalone SaaS deployment.' }
        ],
        qa: [
            { label: 'Unit & Service Testing', detail: 'Vitest + Testing Library + jsdom test suite covering service modules (tests/services/) alongside a custom sanity check (tests/sanity_check.ts).' },
            { label: 'Static Analysis', detail: 'ESLint (React Hooks & Refresh rules) and TypeScript jsconfig typechecking (tsc -p ./jsconfig.json).' },
            { label: 'Staged Rollout', detail: 'Live Base44 staging demo paired with incremental local rebuild verification.' }
        ],
        links: [
            { label: 'Open Live Demo (Base44)', url: 'https://glyco-sense-stage.base44.app/' }
        ]
    },
    sari: {
        title: 'Sari-Sari-Manager',
        category: 'Offline-First POS & Inventory SaaS (PWA)',
        summary: 'Mobile-first, offline-capable Point-of-Sale and inventory SaaS for neighborhood retail stores, pairing local IndexedDB speed with cloud sync and camera barcode scanning.',
        architecture: [
            { label: 'Frontend & Offline PWA', detail: 'React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, React Router 7, and vite-plugin-pwa for installable mobile use.' },
            { label: 'Local-First & Cloud Sync', detail: 'Dexie (IndexedDB) via dexie-react-hooks for instant offline transactions, paired with Supabase (@supabase/supabase-js) cloud persistence.' },
            { label: 'Auth & Integrations', detail: 'Google OAuth (@react-oauth/google & gapi-script) alongside html5-qrcode camera barcode scanning.' }
        ],
        engineering: [
            { label: 'Offline-First POS Engine', detail: 'Transactions, stock deductions, and ledger updates execute locally in IndexedDB so checkouts never stall on weak store Wi-Fi.' },
            { label: 'Camera Barcode Scanning', detail: 'Integrated html5-qrcode scanner for rapid SKU lookup, cart additions, and inventory receiving.' },
            { label: 'Cloud Backup & Sync', detail: 'Supabase synchronization and Google integration keeping store records safe across devices.' }
        ],
        qa: [
            { label: 'Unit & Component Suite', detail: 'Vitest + Testing Library (@testing-library/react, user-event, happy-dom/jsdom) with coverage reporting.' },
            { label: 'Type & Lint Safety', detail: 'Strict TypeScript (tsc -b) and ESLint React Hooks/Refresh checks.' },
            { label: 'Field-Conditions QA', detail: 'Tested on mobile viewports for camera focus speed, touch ergonomics, and offline-to-online recovery.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'http://sari-manager.vercel.app/' }
        ]
    },
    secretary: {
        title: 'mySecretary',
        category: 'AI Meeting & Workflow Automation (PWA)',
        summary: 'AI meeting assistant that automates audio transcription, executive summarization, and structured action-item extraction across cloud or local LLMs.',
        architecture: [
            { label: 'Dual Inference Backend', detail: 'Python (FastAPI) & Node.js orchestration supporting both Cloud LLM APIs and privacy-first Local LLM runtimes.' },
            { label: 'Frontend & Hosting', detail: 'PWA client deployed on Vercel with Render-hosted API workers for async transcription/summarization.' },
            { label: 'Auth & Pipelines', detail: 'OAuth/JWT session security and structured REST endpoints for meeting artifacts.' }
        ],
        engineering: [
            { label: 'Automated NLP Pipeline', detail: 'Multi-stage workflow: audio/transcript ingestion, speaker-aware summarization, and JSON task extraction.' },
            { label: 'Provider Abstraction', detail: 'Unified adapter interface allowing seamless switching between Cloud and Local LLM deployments.' },
            { label: 'Schema Validation', detail: 'Strict validation on extracted action items (owner, due date, priority) before UI rendering.' }
        ],
        qa: [
            { label: 'API & Pipeline Testing', detail: 'Postman test suites verifying upload limits, timeout handling, and malformed transcript recovery.' },
            { label: 'TDD Parser Checks', detail: 'Unit tests ensuring reliable task extraction across varied meeting formats.' },
            { label: 'Staging-to-Production', detail: 'Git branch previews verified on both Cloud and Local LLM demo environments.' }
        ],
        links: [
            { label: 'Cloud Demo', url: 'https://mysecretary-ten.vercel.app/' },
            { label: 'Local LLM Demo', url: 'https://meeting-agent-opal.vercel.app/' }
        ]
    },
    tunaflow: {
        title: 'TunaFlow',
        category: 'Industrial Yield Monitoring (PWA)',
        summary: 'Specialized manufacturing yield monitoring system for canned tuna production, replacing paper tallies with rapid pallet-level digital tracking.',
        architecture: [
            { label: 'Client Application', detail: 'High-contrast, tablet/mobile-friendly PWA deployed on Vercel for factory-floor use.' },
            { label: 'Backend & Data', detail: 'Modular backend API (Node.js / PHP Laravel compatible) storing batch, pallet, and yield-variance records.' },
            { label: 'Reporting Layer', detail: 'Aggregated shift and batch yield metrics exposed via clean REST endpoints.' }
        ],
        engineering: [
            { label: 'Rapid Floor Entry', detail: 'Streamlined pallet-by-pallet input flow with instant weight/yield variance validation to catch anomalies early.' },
            { label: 'Offline PWA Support', detail: 'Service worker caching ensures floor operators never lose active shift entries during network blips.' },
            { label: 'Data Integrity', detail: 'Strict numeric bounds and batch-ID checks preventing duplicate or corrupted pallet logs.' }
        ],
        qa: [
            { label: 'Validation & TDD', detail: 'Unit-tested yield percentage formulas and batch aggregation rules.' },
            { label: 'API Verification', detail: 'Postman regression checks for pallet submission and shift summary endpoints.' },
            { label: 'Usability QA', detail: 'Tested for large tap targets and readability under fast-paced floor conditions.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'https://tuna-wiping-monitoring.vercel.app/' }
        ]
    },
    techcare: {
        title: 'TechCare.Dev+',
        category: 'Service Booking, Chat & POS Platform (PWA)',
        summary: 'All-in-one platform for independent service providers combining appointment booking, real-time client chat, and integrated POS billing.',
        architecture: [
            { label: 'Full-Stack Platform', detail: 'PWA built on Base44 with modular Node.js (NestJS/Express) service patterns for bookings, messaging, and billing.' },
            { label: 'Real-Time & Auth', detail: 'JWT/OAuth role separation (provider vs. client) with real-time chat state synchronization.' },
            { label: 'Deployment', detail: 'Managed cloud hosting with environment-isolated staging and production builds.' }
        ],
        engineering: [
            { label: 'Unified Booking + POS', detail: 'Seamless transition from confirmed service appointment to itemized POS invoice without re-entering data.' },
            { label: 'Real-Time Chat Integration', detail: 'Contextual client-provider messaging tied directly to active service tickets.' },
            { label: 'Input & State Guards', detail: 'Double-booking prevention and payment-status state machine validation.' }
        ],
        qa: [
            { label: 'API & Role Testing', detail: 'Postman collections verifying booking conflicts, invoice totals, and role-based access boundaries.' },
            { label: 'Cross-Platform QA', detail: 'Manual web and mobile testing across booking, chat, and checkout flows.' },
            { label: 'Git Release Discipline', detail: 'Structured staging verification before promoting updates to live users.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'https://techcare-dev.base44.app/' }
        ]
    },
    bsci: {
        title: 'BSCI Compliance & Monitoring System',
        category: 'Multi-Tenant Compliance & Audit Web App',
        summary: 'Multi-tenant compliance and audit-readiness platform for manufacturing facilities working under the amfori BSCI Code of Conduct (PA 1 – PA 13).',
        architecture: [
            { label: 'Client Monorepo', detail: 'React 18, TypeScript, Vite 5, Tailwind CSS, TanStack React Query, React Router 7, Recharts dashboards, and vite-plugin-pwa.' },
            { label: 'Backend & ORM', detail: 'Express 5 TypeScript API (server/) backed by Prisma 5 ORM, JWT/bcryptjs auth, AWS S3 document storage, and node-cron scheduled jobs.' },
            { label: 'Bulk Data Processing', detail: 'Streaming JSON/CSV/Excel ingestion (stream-json, csv-parse, xlsx) and multipart file uploads via Multer.' }
        ],
        engineering: [
            { label: 'Multi-Tenant Isolation', detail: 'Tenant-scoped Prisma models and migration scripts (migrate_to_multi_tenant.ts) isolating permits, sites, assets, and workforce 201-files.' },
            { label: 'Automated Expiry Alerts', detail: 'Scheduled node-cron jobs paired with Brevo email notifications for upcoming permit and license renewals.' },
            { label: 'Executive Audit Views', detail: 'Interactive Recharts compliance dashboards and unified UI-to-API system mapping.' }
        ],
        qa: [
            { label: 'API & E2E Testing', detail: 'Jest + Supertest backend integration tests alongside Playwright end-to-end suites (e2e/).' },
            { label: 'Code Quality Gates', detail: 'Husky pre-commit hooks, lint-staged, and Prettier formatting across client and server.' },
            { label: 'Deployment', detail: 'Vercel monorepo build pipeline with Prisma client generation and multi-tenant migration checks.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'https://bsci-cms.vercel.app/permits' }
        ]
    },
    church: {
        title: 'Church Financial Management System',
        category: 'Full-Stack Web PWA & Expo Mobile Suite',
        summary: 'Transparent financial stewardship platform enabling churches and non-profits to track tithes, designated funds, and expense approvals across web and mobile.',
        architecture: [
            { label: 'Monorepo & Shared Domain', detail: 'TypeScript workspaces sharing @church-financial-app/domain business rules across backend, web PWA (public/), and mobile.' },
            { label: 'Backend & Database', detail: 'Express 5 API (src/server/) with layered domain/ and repositories/ architecture backed by MongoDB 7, hosted on Vercel.' },
            { label: 'Mobile Companion', detail: 'React Native 0.88 + Expo 58 app (apps/mobile) using expo-secure-store and expo-updates.' }
        ],
        engineering: [
            { label: 'Layered Domain Design', detail: 'Strict separation between pure financial domain logic, MongoDB repository adapters, and Express HTTP controllers.' },
            { label: 'Cross-Platform Parity', detail: 'Shared domain package guarantees identical fund-allocation and ledger rules on web PWA and iOS/Android.' },
            { label: 'Graceful Runtime', detail: 'Standalone Express server with clean MongoDB connection lifecycle and SPA routing fallback.' }
        ],
        qa: [
            { label: 'Automated Test Suites', detail: 'Node/tsx test runner covering core financial tests (tests/**/*.test.ts) and mobile domain tests (tests/mobile/**/*.test.ts).' },
            { label: 'System Sanity Check', detail: 'Dedicated tests/sanity_check.ts verification script plus mobile TypeScript typecheck.' },
            { label: 'Delivery Workflow', detail: 'Monorepo governance with documented roadmap and Vercel deployment parity.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'https://church-financial-app.vercel.app/' }
        ]
    },
    studystudio: {
        title: 'Study Studio (Medical Learning)',
        category: 'FastAPI AI Study Generator & PWA',
        summary: 'AI-assisted medical study platform converting dense course PDFs into 2-column print/iPad PDFs, interactive HTML reviewers, auto-play flashcards, and 100-item practice exams.',
        architecture: [
            { label: 'Backend & Rendering', detail: 'Python 3.11, FastAPI, Uvicorn, Jinja2 templates, PyMuPDF figure extraction, and ReportLab 2-column PDF generation.' },
            { label: 'Dual Database & Auth', detail: 'Neon Postgres (pooled + unpooled schema init via psycopg) with automatic SQLite fallback, scrypt session cookies, and 6-digit SMTP OTP.' },
            { label: 'Deployment & PWA', detail: 'Containerized Dockerfile running on Railway with iPad/mobile PWA manifest and offline-ready HTML deliverables.' }
        ],
        engineering: [
            { label: 'Deterministic Rendering & Guardrails', detail: 'Structured renderers (pdf_renderer, html_renderer, flashcards_renderer, mcq_renderer) paired with guardrails.py and sanitizer.py to keep outputs grounded in source JSON.' },
            { label: 'Dual AI Workflows', detail: 'Supports free 1-click prompt export for ChatGPT/Gemini/Claude JSON import, or direct PDF upload with BYOK localStorage API keys.' },
            { label: 'Privacy-First Storage', detail: 'Ephemeral job directories automatically prune uploaded PDFs and cropped figures immediately after output generation.' }
        ],
        qa: [
            { label: 'Pytest & Sanity Suite', detail: 'Automated pytest suite (tests/) and tests/sanity_check.py validating renderers, parsers, auth lockouts, and guardrails.' },
            { label: 'Auth Security Controls', detail: '5-attempt OTP lockout, 60-second resend cooldown, and signed session cookies.' },
            { label: 'Containerized Delivery', detail: 'Reproducible Docker build with bundled fonts and Railway production environment parity.' }
        ],
        links: [
            { label: 'Open Live Demo', url: 'https://mystudy.up.railway.app/' }
        ]
    }
};

function createListItem(label, detail) {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = `${label}: `;
    li.append(strong, document.createTextNode(detail));
    return li;
}

function populateModalList(listEl, items) {
    listEl.replaceChildren(...items.map(({ label, detail }) => createListItem(label, detail)));
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Accessible Mobile Navigation
    const mobileMenu = document.querySelector('#mobile-menu');
    const navLinks = document.querySelector('#primary-nav');

    const setMenuOpen = (isOpen) => {
        if (!mobileMenu || !navLinks) return;
        navLinks.classList.toggle('active', isOpen);
        mobileMenu.setAttribute('aria-expanded', String(isOpen));

        const bars = mobileMenu.querySelectorAll('.bar');
        if (bars.length === 3) {
            bars[0].style.transform = isOpen ? 'rotate(-45deg) translate(-5px, 6px)' : 'none';
            bars[1].style.opacity = isOpen ? '0' : '1';
            bars[2].style.transform = isOpen ? 'rotate(45deg) translate(-5px, -6px)' : 'none';
        }
    };

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            const isCurrentlyOpen = navLinks.classList.contains('active');
            setMenuOpen(!isCurrentlyOpen);
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenuOpen(false);
                mobileMenu.focus();
            }
        });
    }

    // 2. Smooth Scroll for Hero & Technical Evaluator Links
    document.querySelectorAll('.hero-btns a, .tech-link').forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Skills View Toggle (Business Capabilities vs. Full Tech Stack)
    const toggleStackBtn = document.querySelector('#toggle-tech-stack');
    const capabilitiesView = document.querySelector('#business-capabilities-view');
    const techStackView = document.querySelector('#tech-stack-view');
    const skillsViewDesc = document.querySelector('#skills-view-desc');

    if (toggleStackBtn && capabilitiesView && techStackView) {
        toggleStackBtn.addEventListener('click', () => {
            const showTechStack = toggleStackBtn.getAttribute('aria-expanded') !== 'true';
            toggleStackBtn.setAttribute('aria-expanded', String(showTechStack));
            toggleStackBtn.textContent = showTechStack ? 'Show Business Capabilities' : 'Show Full Tech Stack';

            capabilitiesView.hidden = showTechStack;
            techStackView.hidden = !showTechStack;

            if (skillsViewDesc) {
                skillsViewDesc.textContent = showTechStack
                    ? 'Full underlying developer stack—switch back to view business capabilities.'
                    : 'Business outcomes delivered—switch views to inspect the full underlying developer stack.';
            }
        });
    }

    // 4. Reusable Technical Deep-Dive Modal (<dialog>)
    const modal = document.querySelector('#project-modal');
    const modalTitle = document.querySelector('#modal-title');
    const modalCategory = document.querySelector('#modal-category');
    const modalSummary = document.querySelector('#modal-summary');
    const modalArchitecture = document.querySelector('#modal-architecture');
    const modalEngineering = document.querySelector('#modal-engineering');
    const modalQa = document.querySelector('#modal-qa');
    const modalLinks = document.querySelector('#modal-links');
    const modalCloseBtn = document.querySelector('#modal-close-btn');
    const modalDoneBtn = document.querySelector('#modal-done-btn');

    if (modal) {
        const openProjectModal = (projectKey) => {
            const data = PROJECTS_DATA[projectKey];
            if (!data) return;

            modalTitle.textContent = data.title;
            modalCategory.textContent = data.category;
            modalSummary.textContent = data.summary;

            populateModalList(modalArchitecture, data.architecture);
            populateModalList(modalEngineering, data.engineering);
            populateModalList(modalQa, data.qa);

            const linkNodes = data.links.map(({ label, url }) => {
                const a = document.createElement('a');
                a.href = url;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.textContent = label;
                return a;
            });
            modalLinks.replaceChildren(...linkNodes);

            modal.showModal();
            modalCloseBtn?.focus();
        };

        document.querySelectorAll('.btn-deep-dive').forEach((btn) => {
            btn.addEventListener('click', () => {
                const projectKey = btn.dataset.project;
                if (projectKey) openProjectModal(projectKey);
            });
        });

        modalCloseBtn?.addEventListener('click', () => modal.close());
        modalDoneBtn?.addEventListener('click', () => modal.close());

        modal.addEventListener('close', () => {
            modal.returnValue = '';
        });

        // Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const isOutsideDialog = (event) => {
                const rect = modal.getBoundingClientRect();
                return (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                );
            };

            let pressedOutside = false;
            modal.addEventListener('pointerdown', (event) => {
                pressedOutside = isOutsideDialog(event);
            });
            modal.addEventListener('pointerup', (event) => {
                if (pressedOutside && isOutsideDialog(event)) {
                    modal.close();
                }
                pressedOutside = false;
            });
        }
    }
});
