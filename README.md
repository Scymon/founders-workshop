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
