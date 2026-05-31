# Founder's Workshop — Roadmap & Evolution

## v0.1 (Current — May/June 2026)

**Status**: Prototype delivered and immediately usable.

**Core Delivered**:
- Self-contained single-file executive dashboard
- Multi-venture portfolio + deep per-venture workspace
- Interactive Business Model Canvas with live coherence scoring
- Financial instruments + what-if projections (with tax drag)
- Infrastructure & Tax Setup section (entity, nexus, deductions, contractors)
- Quarterly Forge simulator with narrative after-action reports
- Professional Skill Ledger (7 competencies including Tax Fluency) + XP progression
- Searchable Codex with Apply actions + training scenarios
- Full localStorage persistence + JSON export/import
- Excellent New Venture wizard
- Clean executive visual language (no toy aesthetics)

**Known Limitations** (by design):
- Pure client-side only
- Simplified tax model (educational estimates)
- No real data connectors
- Single user

---

## v0.2 Priorities (Next 4–8 Weeks)

### High Value / Relatively Low Effort
1. **PWA + Offline** — Manifest + service worker so it can be "installed" on desktop and used reliably offline. Icon + nice install prompt.
2. **Improved Tax Modeling** — Add simple quarterly estimated payment calendar view. Better modeling of QBI deduction phase-outs and reasonable salary for S-Corp.
3. **Better Narrative Engine** — More dynamic, less templated after-action text. Pull specific phrases from the actual decision magnitudes and current metrics.
4. **Print / PDF Founder Brief** — One-click beautiful multi-page export (portfolio overview + per-venture one-pagers + skill snapshot + tax summary). Use browser print + CSS or jsPDF.
5. **Decision Log + Manual Journal Improvements** — Richer tagging, ability to link a journal entry to a specific venture + quarter.

### Medium Effort / High Leverage
6. **Real Data Import Bridges** (manual but smooth):
   - CSV import for "Monthly P&L" rows → auto-updates metrics and runs a reconciliation view.
   - Simple "Last 90 days revenue by channel" paste area that feeds Canvas + assumptions.
7. **Multiple "What-If" Saved Scenarios** per venture (branching futures you can compare).
8. **Contractor & 1099 Tracker** — Lightweight table inside Infrastructure (name, amount paid YTD, 1099 status). Feeds tax estimates.
9. **Competency "Missions"** — Small, optional guided exercises ("Go update your actual pricing page and come back and log the change") that award bonus XP.

### Polish & Trust
10. **Onboarding Tour** (5–7 step interactive overlay for first real use).
11. **"Compare to Benchmarks"** panel (anonymized, conservative ranges for creative services / art-POD / media ops).
12. **Accessibility pass** (keyboard, ARIA, contrast).

---

## v0.3+ (Larger Bets)

- **AI Mentor Layer** (via Grok skills): A companion `skills/founders-workshop.md` that can:
  - Ingest your exported JSON + current questions
  - Propose specific real-world experiments
  - Help you prepare talking points for your actual CPA
  - Generate custom scenario packs ("What if Etsy changes its fees again?")
- **Light Backend Option** (Supabase / PocketBase / self-hosted): Optional sync across devices + versioned history. Still exportable.
- **Multi-Founder / Small Team** mode (read-only viewer links, shared notes on ventures).
- **Deeper Financials**: Simple chart of accounts, actual categorized transactions (still educational).
- **Visual Systems Canvas** (spiritual successor to Townmap.Directory patterns): A spatial "map" view of how your ventures, channels, and leverage points interconnect.
- **Integration Points** (read-only first):
  - Read Stripe / Gumroad / Etsy CSV exports
  - Pull basic P&L from QuickBooks Online or Wave (via user-initiated export)
- **Mobile-First Companion** (very constrained view) or dedicated Tauri/Electron desktop wrapper for nicer native feel + auto-backups.

---

## Philosophical Guardrails for All Future Versions

1. **Never become a toy**. Progression and simulation must stay grounded in real frameworks and real cash/tax consequences.
2. **Data sovereignty first**. The JSON export must always be a first-class, complete artifact. No vendor lock-in.
3. **Respect the user's actual operating reality** (5+ brands, art/POD ramp, high-volume video systems, private R&D sandbox kept separate). Never force the tool to become "the business" instead of a thinking instrument.
4. **Tax & compliance modeling must always carry strong, visible disclaimers** and point toward real professionals.
5. **Keep the barrier to entry extremely low** (still runnable as a single HTML file for v0.2 at minimum).

---

## How to Contribute / Evolve This (You or Future Grok)

- The canonical source is the single `index.html` + these docs.
- When making changes, update `MBA-UNDER-THE-HOOD.md` first, then the implementation.
- For any tax-related modeling changes, add a note in the Codex entry and the simulation narrative generator.
- New competencies or major framework additions should be discussed against the user's real portfolio (Schimke Studios + Art/POD + future tooling products).

---

**Current Version**: 0.1 (Tax & Infrastructure layer complete)  
**Next Milestone Target**: v0.2 with PWA + improved tax calendar + better narrative engine (target: ~6 weeks after v0.1 delivery)

This is a tool built to compound. Use it, break it, export the data, tell us what actually helped you make a better decision in the real world.
