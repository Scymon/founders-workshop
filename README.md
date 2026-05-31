# Founder's Workshop

**A serious, executive-grade multi-business operating system for polymath creators and bootstrapped entrepreneurs.**

Built for the founder who runs multiple ventures (creative studios, product lines, media operations, services) and wants MBA-level rigor without the MBA spreadsheet hell — presented in a clean, craftsperson-friendly interface that respects your time and intelligence.

> "The tool I wish I had when I was operating 5 brands under Schimke Studios while ramping Art + POD."

## What It Is

- **Multi-Venture OS**: Add, track, and develop several small businesses in one place. Each venture has its own Business Model Canvas, financial instruments, projections, and decision history.
- **Professional Progression System**: Track real founder competencies (Financial Fluency, Systems Design, Tax & Compliance, etc.) through XP earned from deliberate practice and quarterly reviews. Level up as you get sharper — visible, motivating, and grounded in actual skill development.
- **Decision Simulator & Training Forge**: Run "Quarterly Stress Tests." Make real-world style decisions (pricing, channels, hiring contractors, marketing pushes). See the downstream effects on cash, runway, taxes, and unit economics — plus plain-language after-action reports tied to specific frameworks.
- **Practical Tax & Infrastructure Layer**: Built-in support for entity choice, state nexus/sales tax (MN/WI emphasis), estimated payments, common creative/POD/video deductions, and contractor (1099) implications. Tax impact appears in every projection and simulation because in the real world it moves cash.

This is a **self-contained single-file prototype** (index.html). Double-click to run. No install, no login, no cloud. Your data lives in your browser (export the JSON anytime).

## Core Philosophy

- MBA depth is _computational_, not decorative. The numbers and narratives are derived from real frameworks and formulas (documented in `docs/MBA-UNDER-THE-HOOD.md`).
- Gamification exists only to make progress and deliberate practice visible. It is _not_ a game.
- Every screen connects. Change the Canvas → Sim outcomes and skill suggestions shift. Run a sim → metrics, journal, and XP all update.
- Designed for the polymath creative operator who already thinks in systems, leverage, and pipelines (the same mindset that built production systems with +35% measured gains).

## Quick Start

1. Open `index.html` in Chrome or Edge.
2. On first load you'll see the New Venture wizard — use it (or load the single clean Example Venture).
3. Explore a venture:
   - Edit the **Blueprint** (interactive Business Model Canvas)
   - Play with **Instruments** what-if sliders
   - Go to **Infrastructure & Tax Setup** and set entity + nexus status
   - Hit **Forge** → make a few decisions → Run Quarterly Review
4. Watch your **Skill Ledger** advance.
5. Use the **Codex** (search "tax" or "unit economics") and hit Apply buttons.
6. Export your full state as JSON from the top bar (backup + portability).

## Project Layout

```
founders-workshop/
├── index.html                 # The entire prototype (runnable)
├── README.md                  # This file
├── docs/
│   ├── MBA-UNDER-THE-HOOD.md  # All formulas, scoring logic, tax modeling, references
│   ├── USER-GUIDE.md          # Detailed walkthrough + daily usage patterns
│   └── ROADMAP.md             # Future directions
├── seeds/
│   └── example-venture.json   # One clean, deletable generic example
└── assets/                    # Minimal supporting files (if any)
```

## Current Features

**Portfolio Bench** — A diagram-style overview of all your ventures. Cards are nodes in a real tree layout, connected by SVG branching lines. Drag a card onto another to make it a sub-venture; drag to empty space to detach it back to root level. The layout algorithm automatically positions cards and redraws connections on every change.

**Business Model Canvas (Blueprint tab)** — A live, editable 9-block canvas for each venture. Each block is a free-text textarea. A coherence score (0–100) updates in real time as you fill in blocks, rewarding completeness and internal consistency.

**Financial Instruments tab** — Key metrics at a glance (revenue run-rate, cash on hand, gross margin, LTV:CAC ratio) with a directly editable core metrics form so you can enter real numbers. A what-if scenario builder lets you model price changes and marketing spend shifts. A 12-month cash projection chart (Chart.js) includes modeled quarterly tax liabilities.

**Infrastructure Builder tab** — Track and cost the physical, software, and contractor assets that make up your business infrastructure. Monthly and one-time costs roll up into a burn percentage so you can see what your tooling is actually costing you.

**Tax & Compliance tab** — Entity type selection (Sole Prop, LLC S-Corp election, S-Corp), operating state tracking for sales tax nexus, home office deduction tracking, 1099 contractor count with automatic reminders, and quarterly estimated tax modeling. Tax position is calculated on net income with self-employment tax surfaced separately for sole proprietors.

**The Forge** — A quarterly stress test modal where you select decisions you're weighing (marketing push, price change, hire contractor, cost cut) and run a simulation. The sim applies directional effects to your metrics, recalculates tax position, and awards XP to relevant competencies. A repeat-run guard prevents XP farming.

**Skill Ledger** — Seven founder competencies (Financial Fluency, Customer Insight, Systems & Leverage Design, Strategic Clarity, Execution Discipline, Positioning & Narrative, Tax & Compliance Fluency) tracked as 0–100 scores. XP is earned through Forge simulations. A global level and progress bar aggregate across all competencies.

**The Codex** — A searchable knowledge base of business frameworks and tax concepts with "Apply to Current Venture" buttons that navigate you directly to the relevant section of the app.

**Journal & History** — A chronological feed of every simulation run, decision, and XP award across all ventures.

**Data persistence** — All state lives in `localStorage`. Full JSON export and import for backup and portability. Double-confirmed reset option. Auto-save every 45 seconds.

---

## Proposed Features

**Venture header editing** — Venture name, stage, and thesis are locked after creation. An inline edit mode on the venture header would let you update these without recreating the venture or manually editing an exported JSON.

**Infrastructure modal** — The current "Add Asset" flow uses five sequential browser `prompt()` dialogs. A proper slide-in modal with labeled fields, a category dropdown, and a single save action would make asset entry feel like part of the app rather than an afterthought.

**Custom Forge decisions** — The Forge decision palette is hardcoded to four generic options. You should be able to add a free-text decision ("Do the Minneapolis Art Expo in Q3?") with estimated cost, expected revenue lift, and time investment — and get a narrative and cash impact back, turning the Forge into a real pre-decision tool.

**Card detach affordance** — Dragging a child card to empty space to detach it is invisible to anyone who doesn't already know it works. A small detach button on cards that have a parent (or a right-click context menu) would make the hierarchy feel manipulable rather than accidental.

**Skill Ledger activity feed** — XP currently appears in the Ledger with no clear trail. An activity feed showing "ran pricing simulation on Arcane Press → +3 Financial Fluency" would make progression feel earned and auditable rather than arbitrary.

**Mobile navigation** — The sidebar is hidden on small screens with no fallback. A bottom tab bar with the five main sections would make the app usable on a phone — useful at a market booth, in a client meeting, or anywhere away from a desk.

**Expandable Codex** — The Codex has five static entries. You should be able to add your own entries — a pricing model, a lesson learned, a framework you keep returning to — and tag them to specific ventures, turning the Codex into a personal knowledge base.

**Venture report export** — The JSON export is solid for backup but unreadable outside the app. A second export option producing a clean HTML or markdown snapshot of a single venture's canvas, metrics, tax profile, and recent history would let you share it with a CPA, co-founder, or advisor.

Grok's proposals

• Maturing Progression Hook System: The Forge, Skill Ledger, global level, and XP tracking stay as the required dopamine on-ramp that pulls the user in. At Levels 1-3 it delivers clear, immediate competency gains and after-action hits. At Levels 4-7 the same system must be able to drop the bright progression language and XP bars into a quieter, private, archival mode so it stops feeling like a game to a sophisticated operator while still letting them run Forge sessions for structure when they want it.

• Portfolio Capital Allocation Engine: Drag-and-drop hierarchy must drive real calculations so moving resources, burn, or contractors between parent and child ventures immediately updates consolidated runway, tax position, and optionality at the holding level. This turns the Portfolio Bench from a visual tree into the primary place a Level 3+ operator sees which ventures are subsidizing others and what happens when they deliberately starve one to fund another.

• Scalable Tax & Compliance Model: Tax modeling must grow in depth without breaking lower levels. It needs proper S-Corp reasonable compensation, QBI phase-outs, multi-entity flow-through effects, and estimated payment timing. At Level 6-7 the same engine must surface advisor-level questions and let the user adjust assumptions to see multi-year cash deltas that can be logged and exported as evidence.

• Diagnostic Forge Narrative Engine: After-action reports must stop being templated and start reading like a sharp operator talking directly to the user. The narrative pulls actual decision magnitudes, current metrics, tax profile, and portfolio allocations to call out specific cash, tax, and assumption risks. This is the main delivery vehicle for the hook's dopamine hit and the primary place where the models must finally feel like they have teeth instead of demo consequences.

• Persistent Scenario Branching: Instruments what-if changes must be savable as named, comparable futures that survive sessions and can be directly loaded into a Forge run. Outcomes from running the Forge against a saved scenario must be permanently attached to it so the user can later review which assumptions held. At higher levels this becomes the main way an operator pressure-tests capital allocation moves before committing real money.

• Real Data Ingestion + Reconciliation: Users must be able to paste or import actual last-90-days revenue by channel, contractor payments, or simple P&L rows. The system must immediately show deltas between modeled numbers and real data, offer to update live metrics, and create a journaled event. This directly attacks the demo feeling by making Forge and Instruments run on numbers that came from the actual bank instead of optimistic run rates.

• Professional Artifact Export: One-click generation of clean, multi-page PDFs or structured exports containing portfolio overview, selected Forge runs with their full narratives, tax summaries, capital allocation decisions, and private competency evidence. At Levels 5-7 these artifacts must be presentable in advisor or family office settings without the user having to apologize for the source or manually reformat everything.

• Level-Aware Presentation Layer: The interface must intelligently de-emphasize or re-label hook elements (bright level numbers, XP bars, certain Forge button prominence) based on the user's actual venture count, stage data, and self-described level. Lower-level users get the full dopamine surfaces; higher-level users get a quieter default without losing access to the underlying engine. This prevents the tool from continuing to sell the on-ramp to someone who has already passed through it.

• Inter-Venture Dependency and Subsidy Modeling: The system must surface shared costs, shared contractors, channel overlap, and customer overlap between ventures as adjustable allocations. Changes to shared infrastructure must immediately flow through to each venture's unit economics, burn, and tax position. At Level 3+ this makes visible whether a shared resource is still the highest and best use of capital or should be unbundled.

• Private Deliberate Practice Log: All Forge runs, major Instruments scenarios, capital allocation decisions, and competency gains must be archived as a clean, dated, exportable private record separate from the bright in-app progression display. At higher levels this becomes the operator's personal evidence file of rigorous thinking they can actually use with CPAs, partners, or in their own annual reviews.

• Consequence Locking from Instruments into Forge: Any what-if adjustment the user makes must be capable of being locked as a fixed assumption for a specific Forge run so the outcome cannot be gamed by quietly tweaking numbers afterward. The locked scenario and its results must appear together in the journal and in exports. This forces the hook to deliver honest diagnostic power instead of feel-good simulations.

• Quarterly Ritual Scaffolding and Archiving: The Forge must support a guided end-of-quarter flow that walks the user through reviewing each active venture (or the whole portfolio), choosing decisions that mirror real upcoming choices, running the simulation, reading the narrative out loud, and archiving the full result with one click. This turns the required hook into a repeatable operating rhythm instead of an ad-hoc button the user sometimes remembers to press.

---

## Important Disclaimers

- **This is educational modeling software**, not accounting or tax preparation software.
- Tax calculations are simplified estimates for learning and scenario planning only. They do **not** replace a CPA or enrolled agent.
- Always consult qualified professionals for actual tax filings, entity formation, and compliance in your jurisdiction(s).

## For the Builder (Future You or Future Grok Sessions)

See `docs/ROADMAP.md` for evolution ideas (PWA install, real data import, AI mentor integration via skills, etc.).

A companion skill (`skills/founders-workshop.md` in the parent workspace) can be created later to help you:

- Populate real data from your actual businesses
- Interpret simulation outputs against real constraints
- Design next-quarter experiments

## Credits & Lineage

Built in the user's Grok workspace (`D:\dev\AI\grok\`) as a direct response to the need for a serious tool that matches the operating reality of a 5-brand creative systems architect running Art/POD ramps and high-velocity media production while thinking in pipelines, leverage, and long-term compounding.

Inspired by real tools the user has already shipped (Shorts Machine, Townmap.Directory canvas UIs) and the same systems-thinking that once lived inside corporate design systems and now powers independent creative empires.

---

**Status**: v0.1 Prototype — immediately usable, high-craft, executive-grade.

Open it. Add your real ventures. Run the numbers. Get sharper.

---

## v0.2 Rebuild Specification

### Decision Summary

The v0.1 prototype proved the concept. The v0.2 rebuild is a clean rewrite that preserves what worked — the portfolio bench tree, the glassmorphic style, the gamified progression system, the tax modeling depth — and replaces what didn't: the single-file architecture, the localStorage persistence, and the hardcoded prototype constraints.

This is not an incremental improvement. It is a proper application built with a production-grade stack from the start.

---

### Stack

**Tauri 2** is the native desktop shell. It wraps the Svelte frontend in a native window, provides access to the file system and SQLite database via Rust plugins, handles auto-update via GitHub Releases, and produces a proper installable `.exe` on Windows. Tauri was chosen over Electron because it is dramatically smaller, faster, and uses the system webview rather than bundling Chromium.

**Svelte 5 + Vite** is the frontend framework. Svelte compiles to vanilla JS with no virtual DOM overhead, making it the lightest possible framework for a reactive dashboard. Its reactivity model — where `$state`, `$derived`, and `$effect` replace the current global mutation pattern — maps cleanly onto the existing app's data flow. Vite provides instant hot module replacement during development so every file save appears in the running app window immediately, identical to working on a React web app.

**Tailwind v4** replaces the CDN Tailwind used in v0.1. The custom design tokens — the chartreuse accent (`#b4ff39`), dark panel backgrounds, border opacities — are defined once in a config file and referenced everywhere instead of being scattered as inline hex values throughout the markup.

**SQLite via `tauri-plugin-sql`** replaces localStorage. SQLite is a real relational database stored as a single file on the user's machine. It has no size cap, survives browser clears, supports proper queries for consolidated portfolio views, and maintains full relational history without the v0.1 problem of everything living in one unstructured JSON blob.

**GitHub Releases** serves the auto-update manifest. When a new version is published as a GitHub Release, the app checks on startup and prompts the user to update. No separate server infrastructure required.

---

### Database Schema

The schema is designed so each venture is fully self-contained in its own rows, while cross-venture queries (consolidated cash, total runway, portfolio-level tax position) are natural aggregations rather than hacks on a JSON blob.

**ventures** — one row per venture. Stores id, name, thesis, stage, parent\_id (nullable, for the tree hierarchy), entity\_type, created\_at, updated\_at. The parent\_id foreign key on the same table is what drives the portfolio tree — a venture with a null parent\_id is a root node, everything else is a child.

**canvas\_blocks** — one row per Business Model Canvas block per venture. Stores venture\_id, block\_key (customerSegments, valuePropositions, etc.), and content. Separating canvas blocks into their own table means coherence scoring is a query rather than a JSON parse, and individual blocks can be updated without touching the whole venture row.

**metrics** — one row per venture storing the current financial snapshot: monthly\_revenue\_run\_rate, gross\_margin\_percent, cash\_on\_hand, monthly\_burn, active\_customers, avg\_revenue\_per\_customer, cac, churn\_rate\_monthly. This is the live numbers the Instruments tab reads and writes.

**metrics\_history** — append-only log of metrics snapshots. Every time a Forge simulation runs or the user manually saves a scenario, a row is written here with a timestamp. This is what makes the 12-month projection chart meaningful over time and enables the persistent scenario branching proposed in the feature list.

**tax\_profiles** — one row per venture. Stores entity\_type, operating\_states (JSON array), sales\_tax\_permit, home\_office\_sq\_ft, contractor\_1099\_count, estimated\_quarterly\_tax, major\_deductions (JSON array).

**infrastructure\_items** — one row per asset per venture. Stores venture\_id, name, category, monthly\_cost, one\_time\_cost, notes. These roll up into burn calculations automatically.

**forge\_runs** — one row per Forge simulation. Stores venture\_id, decisions (JSON), narrative, xp\_gains (JSON), tax\_impact (JSON), was\_repeat, created\_at. The full simulation output is preserved permanently rather than only the last journal entry surviving.

**journal\_entries** — one row per event across all ventures. Stores venture\_id, type (simulation, decision, milestone, note), note text, xp\_gains (JSON), created\_at. Replaces the in-memory journal array from v0.1 with no cap on entries and proper cross-venture querying.

**founder\_profile** — single row. Stores level, xp, competency scores (one column per competency), gamification\_enabled (boolean). The gamification toggle lives here rather than in a settings file so it travels with exports.

**scenarios** — named saved what-if states per venture. Stores venture\_id, name, metrics\_snapshot (JSON), assumptions (JSON), created\_at. These feed directly into Forge runs for consequence-locked simulations.

---

### Component Architecture

The Svelte component tree mirrors the existing app's navigation structure but with clean separation of concerns. Every section that was a `div` conditionally shown or hidden in v0.1 becomes its own component with its own file.

**App.svelte** is the root. It initializes the database connection, loads founder profile and venture list, and renders the shell: top bar, sidebar, and the active view. Global state (current venture, current tab, founder XP) lives here as Svelte 5 `$state` runes and is passed down via props or Svelte context.

**PortfolioBench.svelte** owns the diagram view. The two-pass tree layout algorithm, the SVG connector drawing, and the drag-and-drop logic all move here from the current inline functions. It reads the ventures list with their parent\_id relationships from the database and computes positions on every render. The card component is extracted as **VentureCard.svelte** — receives a venture object as a prop, handles its own drag events, emits events upward for parent changes.

**VentureWorkspace.svelte** is the per-venture container. It owns the tab navigation (Blueprint, Instruments, Infrastructure, Tax) and passes the current venture down to each tab component. Tab state is local to this component.

**BlueprintTab.svelte** renders the Business Model Canvas grid. Each block is an editable textarea that writes directly to the canvas\_blocks table on change. Coherence score is a derived value computed from the nine block contents.

**InstrumentsTab.svelte** renders the metrics dashboard, the core metrics editor form, the what-if sliders, and the projection chart. The metrics editor writes to the metrics table. The projection chart reads from metrics\_history for context and computes forward from current metrics.

**InfrastructureTab.svelte** renders the infrastructure list and the add-asset modal. The modal is a proper slide-in panel with a form — no browser `prompt()` dialogs.

**TaxTab.svelte** renders the tax and compliance form. Writes to tax\_profiles on change and reads the computed tax position from the engine.

**ForgeModal.svelte** renders the quarterly stress test. Decisions are selectable from a default palette and can be extended with free-text custom decisions. On execution it writes to forge\_runs and journal\_entries and dispatches XP updates to the founder profile.

**SkillLedger.svelte** renders competency bars and the activity feed. The feed reads from journal\_entries filtered to events with xp\_gains, showing each event as a dated line with the competency and points earned.

**Codex.svelte** renders the searchable knowledge base. Entries are seeded from a static array but the table supports user-added entries in v0.2.

**Journal.svelte** renders the full event feed across all ventures with no artificial cap, paginated from the journal\_entries table.

**SettingsModal.svelte** handles export, import, reset, gamification toggle, and data management. Export produces both a full JSON backup and a per-venture HTML report.

---

### Design System

The v0.2 design system is a formalized version of what v0.1 arrived at through iteration. The core aesthetic is **dark glassmorphic with chartreuse structural accents** — surfaces that feel like frosted dark glass, with the chartreuse used only for hierarchy signals and active states, not decoration.

The Tailwind config defines the full token set: `--color-accent` (`#b4ff39`), `--color-accent-dark` (`#9ee32e`), `--color-bg` (`#0a0a0a`), `--color-panel` (`#161616`), `--color-panel-elevated` (`#1f1f1f`), `--color-border` (`rgba(255,255,255,0.07)`). Every component uses these tokens — no hardcoded hex values in markup.

Glass panels use `backdrop-filter: blur(24px)` with `background: rgba(12,12,12,0.72)` and a 1px white/7% border. Elevated panels (modals, dropdowns) use a slightly higher opacity and stronger blur. The hierarchy is: background → panel → elevated panel → modal.

Typography uses Chakra Petch for display headings and navigation labels (the industrial uppercase feel), and Instrument Sans for body text and data values. Tabular nums are enabled globally for all financial figures so numbers don't shift width as they update.

The chartreuse accent appears on: active nav items (left border), active card selection (ring), SVG connector lines in the portfolio tree, primary buttons, XP and progress bars, coherence scores, and metric highlights. It does not appear on decorative elements, hover states of non-interactive items, or body text.

---

### Gamification Layer

Gamification is a first-class, non-optional core feature. It can be visually quieted via a settings toggle but the underlying system always runs. The design principle is **war room scoreboard, not mobile game** — the progression should feel like evidence of serious work, not a reward for clicking buttons.

The seven competencies (Financial Fluency, Customer Insight, Systems & Leverage Design, Strategic Clarity, Execution Discipline, Positioning & Narrative, Tax & Compliance Fluency) remain. XP awards are tied to specific deliberate actions: running a Forge simulation with real decisions, updating metrics with actual data, completing a full canvas, hitting tax compliance milestones. The repeat-run guard remains and is extended — the same decision combination on the same venture within the same calendar week awards no XP.

The global level and XP bar live in the top bar at all levels. The competency bars in the Skill Ledger show scores, recent gains, and the activity feed. At higher levels the activity feed becomes the primary motivation surface — a record of rigorous thinking — rather than the level number itself.

---

### Migration from v0.1

The v0.1 JSON export format is supported as an import target in v0.2. On import, the app reads the existing JSON structure, maps ventures into the new schema, creates canvas\_blocks rows from the canvas object, writes metrics, tax\_profiles, and infrastructure\_items from their respective objects, and imports journal entries into the new journal\_entries table. Founder profile XP and competencies carry over directly.

The v0.1 seed data (Arcane Press, Velocity Systems, Forge & Co) is preserved as the default onboarding dataset in v0.2, giving the user an immediate working example that reflects real creative business types.

---

### Development Workflow

Run `npm run tauri dev` to start. Tauri opens a native app window. Vite serves the Svelte frontend with hot module replacement — every file save updates the running window instantly. The SQLite database is created automatically on first run in the app's data directory.

To ship an update: bump the version in `tauri.conf.json`, push a tagged release to GitHub, and attach the built installers. The app checks the GitHub Releases API on startup and prompts the user to download and install the update. No separate update server required.

---

### What This Is Not

This is not a SaaS product. It is not multi-user. It does not sync to the cloud. It does not require an account or internet connection to run. It is a serious local tool for a single operator who wants MBA-level rigor on their own machine, with their own data, under their own control.

Welcome to the Workshop.
