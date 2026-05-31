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

- MBA depth is *computational*, not decorative. The numbers and narratives are derived from real frameworks and formulas (documented in `docs/MBA-UNDER-THE-HOOD.md`).
- Gamification exists only to make progress and deliberate practice visible. It is *not* a game.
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

Welcome to the Workshop.
