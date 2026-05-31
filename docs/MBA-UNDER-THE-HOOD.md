# MBA Under the Hood — Founder's Workshop v0.1

This document is the single source of truth for every calculation, scoring rule, simulation behavior, and modeling assumption in the prototype.

**Critical Disclaimer**: This is educational scenario-modeling software. It is not a substitute for a CPA, enrolled agent, attorney, or qualified financial advisor. All tax numbers are simplified estimates for learning purposes only. Real tax situations are far more nuanced (especially around entity elections, multi-state nexus, depreciation, qualified business income deductions, etc.).

---

## 1. Core Data Model

```ts
interface Business {
  id: string
  name: string
  thesis: string
  stage: 'Discovery' | 'Validation' | 'Traction' | 'Scale'
  canvas: BusinessModelCanvas
  metrics: CurrentMetrics
  tax: TaxProfile
  assumptions: BusinessAssumptions
  history: HistoryEntry[]
}

interface BusinessModelCanvas {
  customerSegments: string
  valuePropositions: string
  channels: string
  customerRelationships: string
  revenueStreams: string
  keyResources: string
  keyActivities: string
  keyPartnerships: string
  costStructure: string
}

interface CurrentMetrics {
  monthlyRevenueRunRate: number
  grossMarginPercent: number
  cashOnHand: number
  activeCustomers: number
  avgRevenuePerCustomer: number
  monthlyBurn: number
  ltv: number
  cac: number
  churnRateMonthly: number
}

interface TaxProfile {
  entityType: 'SoleProp' | 'LLCS' | 'SCorp'
  states: string[]           // e.g. ['MN', 'WI']
  salesTaxPermit: boolean
  nexusNotes: string
  homeOfficeSqFt: number
  majorDeductionsYtd: string[]
  contractor1099Count: number
  estimatedQuarterlyTax: number   // baseline estimate
}

interface BusinessAssumptions {
  startingCapital: number
  targetGrossMargin: number
  priceElasticity: number        // e.g. -1.2
  marketingCACMultiplier: number
}
```

---

## 2. Business Model Canvas Coherence Scoring

`scoreCanvasCoherence(canvas)` returns 0–100.

**Heuristics (simplified but directionally correct)**:
- Each block filled with >40 characters → +8–10 points
- Revenue Streams references Value Props or Customer Segments → +12
- Channels support at least one Customer Segment → +10
- Cost Structure references Key Activities or Resources → +8
- Penalties for obvious contradictions (e.g., high-touch relationships described but only self-serve channels listed)
- Stage-appropriate expectations (Discovery stage gets more leniency on completeness)

Maximum = 100. Displayed with breakdown in the UI.

---

## 3. Unit Economics (Core)

```js
// Contribution Margin per customer
const contributionMargin = avgRevenuePerCustomer * grossMarginPercent

// Simple LTV (infinite horizon, monthly churn)
const ltv = contributionMargin / churnRateMonthly

// Payback period in months (rough)
const paybackMonths = cac / (avgRevenuePerCustomer * grossMarginPercent * (1 - churnRateMonthly))

// LTV : CAC ratio
const ltvCacRatio = ltv / cac
```

These feed the Instruments dashboard and are recalculated live on any metrics change.

---

## 4. Financial Projections

`projectFinancials(business, months = 12)`

Simple but correct monthly cash flow model:

- Starting cash = current cashOnHand
- Monthly revenue = revenueRunRate * (1 + small growth factor based on stage + marketing decisions)
- Monthly gross profit = revenue * grossMargin
- Monthly opex (burn) adjusted by decisions
- **Tax drag** applied quarterly (see Tax section below)
- Ending cash each month = previous + inflows - outflows - taxPayments

Runway (weeks) = (cashOnHand / max(1, monthlyBurn)) * 4.33

The 4-quarter summary table and Chart.js projection use this engine.

---

## 5. Tax & Compliance Modeling (New in v0.1)

This is the area most expanded per user feedback.

### 5.1 Entity Types (Simplified Effects)

| Entity     | Pass-through | QBI Deduction | Self-Employment Tax | Estimated Payment Burden | Notes for Creative Solopreneur |
|------------|--------------|---------------|---------------------|--------------------------|--------------------------------|
| Sole Prop  | Yes          | Up to 20%     | Full on net profit  | High (quarterly)         | Simplest, common starting point |
| LLCS (S election) | Yes     | Up to 20%     | Only on salary portion| Medium                   | Popular for studios once profitable |
| S-Corp     | Yes          | Up to 20%     | Only on reasonable salary | Lower (payroll + estimates) | Requires payroll, more admin |

In the model:
- Sole Prop → highest "estimated quarterly tax" drag in early simulations
- S-Corp election (when revenue justifies) reduces self-employment tax drag but adds baseline payroll cost (~$3–4k/year modeled)

### 5.2 Sales Tax / Nexus (MN/WI Emphasis)

- User sets primary states + "salesTaxPermit" flag.
- When simulated revenue in a state crosses approximate economic nexus thresholds (modeled simply), a warning + liability spike appears in the next quarter's cash flow.
- Crossing nexus without permit flag checked → narrative explicitly calls out "Register for sales tax permit (MN ST-19 or equivalent) before next quarter" and applies a conservative 6.5–8.5% liability on the taxable portion of revenue (services vs digital goods distinction noted in Codex).

### 5.3 Key Deductions Tracked (Creative/POD/Video Context)

- Home office (sq ft method — simplified $5/sqft/month modeling)
- Software & cloud tools
- Equipment / depreciation (straight-line 3–5 yr)
- Education / courses / conferences
- Contractor payments (1099s) — also triggers "will need 1099-NEC filing" flag when count > 0 and payments > $600

These reduce the modeled taxable income inside `calculateTaxPosition()`.

### 5.4 calculateTaxPosition(business)

Returns:
- Estimated annual tax liability (current run-rate annualized)
- Quarterly payment suggestion
- Current quarter cash impact (for projections)
- Flags: "nexusRisk", "missing1099s", "homeOfficeOverstatedRisk", etc.

This function is called on every metrics or tax profile change and feeds both the Instruments "Tax Health" pill and the Forge results.

---

## 6. The Simulation Engine — `simulateQuarter(business, decisions)`

Decisions are a set of toggles + magnitudes chosen in the Forge UI:

Examples:
- `marketingPush: 0.30` (30% spend increase)
- `priceTest: -0.10` or `+0.15`
- `newChannel: 'Etsy' | 'Direct' | 'Workshop'`
- `hireContractor: true`
- `costCut: 0.12`

**Effects applied (order matters, documented in code)**:

1. Revenue elasticity from price changes
2. CAC and volume impact from marketing / channel decisions
3. Gross margin shifts (rare)
4. Burn rate changes (hiring, tools, cost cuts)
5. **Tax position recalculation** (entity change, contractor added, revenue now crosses nexus in a state)
6. Random-ish but seeded variance based on stage + coherence score (lower coherence = higher chance of "surprise" negative event)
7. After-action narrative generation (template + dynamic clauses referencing specific frameworks + tax implications)

**XP Awards** (light but real):
- Good LTV:CAC discipline or pricing test → Financial Fluency +1 to +3
- Adding first contractor with proper 1099 thinking → Tax Fluency +2
- Improving Canvas completeness significantly → Strategic Clarity
- etc.

The narrative always includes 1–2 sentences on tax/cash flow consequences when relevant.

---

## 7. Founder Competencies & XP

Current tracked set (7):

1. **Financial Fluency** — Unit economics, pricing, cash awareness
2. **Customer Insight** — Discovery, JTBD, segmentation
3. **Systems & Leverage Design** — Pipelines, automation, repeatable processes (core user strength)
4. **Strategic Clarity** — Canvas coherence, positioning, bets
5. **Execution Discipline** — Follow-through, measurement, iteration speed
6. **Positioning & Narrative** — Value prop, channels, storytelling
7. **Tax & Compliance Fluency** — Entity, nexus, deductions, contractor rules (new)

Level = floor(totalXP / 1200) or similar geometric thresholds.
Titles: Operator (L1–2) → Builder (L3–4) → Architect (L5–6) → Steward (L7+)

Milestones are written to journal and displayed in the Ledger.

---

## 8. References & Further Reading (Curated)

**Core Frameworks**
- Business Model Canvas — Osterwalder & Pigneur
- The Lean Startup + Running Lean — Eric Ries, Ash Maurya
- Jobs to be Done — Christensen, Ulwick
- Unit Economics deep dives — various (First Round, a16z, ProfitWell)

**Small Business Tax & Entity (US, practical)**
- IRS Publication 535 (Business Expenses)
- IRS Publication 334 (Tax Guide for Small Business)
- Minnesota Department of Revenue — ST-19 permit, nexus guidance
- Wisconsin DOR — seller's permit and economic nexus rules
- "S-Corp vs LLC" decision frameworks from reputable CPAs (not YouTube gurus)

All Codex entries link back to these or equivalent primary sources.

---

**Version**: 0.1 (May 2026)  
**Last major update**: Tax & Infrastructure layer added per user request

This document will be expanded as the prototype evolves. When in doubt, the actual JS implementation in `index.html` is the executable spec — this document explains the intent and formulas behind it.
