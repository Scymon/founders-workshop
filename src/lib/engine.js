// ── Business logic engine ────────────────────────────────────────────────────
// Pure functions — no side effects, no imports. Safe to call anywhere.

export const CANVAS_KEYS = [
  'customerSegments', 'valuePropositions', 'channels', 'customerRelationships',
  'revenueStreams', 'keyResources', 'keyActivities', 'keyPartnerships', 'costStructure'
];

export const COMPETENCIES = [
  'financial_fluency', 'customer_insight', 'systems_leverage',
  'strategic_clarity', 'execution_discipline', 'positioning_narrative', 'tax_compliance_fluency'
];

export const COMPETENCY_LABELS = {
  financial_fluency:      'Financial Fluency',
  customer_insight:       'Customer Insight',
  systems_leverage:       'Systems & Leverage Design',
  strategic_clarity:      'Strategic Clarity',
  execution_discipline:   'Execution Discipline',
  positioning_narrative:  'Positioning & Narrative',
  tax_compliance_fluency: 'Tax & Compliance Fluency',
};

// Coherence: 0–100 score based on canvas completeness + alignment signals
export function calculateCoherence(canvas) {
  if (!canvas) return 0;
  let score = 45;
  CANVAS_KEYS.forEach(key => {
    const text = canvas[key] ?? '';
    if (text.length > 45) score += 6;
    else if (text.length > 20) score += 3;
  });
  if (canvas.revenueStreams && canvas.valuePropositions &&
      canvas.revenueStreams.toLowerCase().includes(
        canvas.valuePropositions.toLowerCase().slice(0, 12))) score += 9;
  if (canvas.channels && canvas.customerSegments) score += 7;
  return Math.min(100, Math.max(35, Math.floor(score)));
}

// Unit economics
export function calculateUnitEconomics(m) {
  if (!m) return { ltv: 0, ltvCacRatio: 0 };
  const cm = (m.avg_revenue_per_customer ?? 0) * (m.gross_margin ?? 0.65);
  const ltv = (m.churn_rate_monthly ?? 0) > 0 ? cm / m.churn_rate_monthly : cm * 18;
  const ratio = (m.cac ?? 0) > 0 ? ltv / m.cac : 0;
  return { ltv: Math.round(ltv), ltvCacRatio: Number(ratio.toFixed(2)) };
}

// Runway in weeks
export function calculateRunway(cash, monthlyBurn) {
  if (!monthlyBurn || monthlyBurn <= 0) return Infinity;
  return Math.round((cash / monthlyBurn) * 4.33 * 10) / 10;
}

// Tax position (net income basis with SE tax)
export function calculateTaxPosition(metrics, tax) {
  if (!metrics || !tax) return { estimatedAnnual: 0, quarterlyPayment: 0, salesTaxRisk: false, seTax: 0, netIncome: 0 };
  const annualRevenue = (metrics.monthly_revenue ?? 0) * 12;
  const grossProfit   = annualRevenue * (metrics.gross_margin ?? 0.65);
  const annualOpex    = (metrics.monthly_burn ?? 0) * 12;
  const netIncome     = Math.max(0, grossProfit - annualOpex * 0.8);

  // SE tax for sole props and LLCs (not S-Corps)
  let seTax = 0;
  const entity = tax.entity_type ?? 'SoleProp';
  if (entity === 'SoleProp' || entity === 'LLC') {
    const seBase = Math.min(netIncome * 0.9235, 168600);
    seTax = Math.round(seBase * 0.153);
  }

  const incomeTaxRate = entity === 'SCorp' ? 0.18 : entity === 'LLCS' ? 0.20 : 0.22;
  const taxableIncome = Math.max(0, netIncome - seTax / 2);
  const incomeTax     = Math.round(taxableIncome * incomeTaxRate);
  const estimatedAnnualTax = incomeTax + seTax;

  let salesTaxLiability = 0;
  if (!tax.sales_tax_permit && annualRevenue > 100000) {
    salesTaxLiability = Math.round(annualRevenue * 0.065 * 0.35);
  }

  return {
    estimatedAnnual:  estimatedAnnualTax,
    quarterlyPayment: Math.round((estimatedAnnualTax + salesTaxLiability) / 4),
    salesTaxRisk:     salesTaxLiability > 0,
    seTax,
    netIncome,
  };
}

// 12-month cash projection
export function projectFinancials(metrics, tax, months = 12) {
  if (!metrics) return [];
  const taxPos = calculateTaxPosition(metrics, tax ?? {});
  let cash = metrics.cash_on_hand ?? 0;
  const results = [];
  for (let mo = 1; mo <= months; mo++) {
    const rev   = (metrics.monthly_revenue ?? 0) * (1 + (mo > 3 ? 0.012 : 0));
    const gross = rev * (metrics.gross_margin ?? 0.65);
    const opex  = metrics.monthly_burn ?? 0;
    const taxHit = mo % 3 === 0 ? taxPos.quarterlyPayment : 0;
    cash = Math.round(cash + gross - opex - taxHit);
    results.push({ month: mo, cash: Math.max(0, cash), taxPaid: taxHit });
  }
  return results;
}

// XP and level math
export function computeLevel(xp) {
  return Math.floor(xp / 1200) + 1;
}

export function xpForLevel(level) {
  return level * 1200;
}

export function levelProgress(xp) {
  const level   = computeLevel(xp);
  const prevXP  = (level - 1) * 1200;
  const nextXP  = level * 1200;
  return Math.min(100, Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100));
}

// Forge simulation
export function simulateQuarter(metrics, tax, decisions, lastReviewTimestamp) {
  const now       = Date.now();
  const isRepeat  = (now - (lastReviewTimestamp ?? 0)) < 90 * 1000;

  const m = { ...metrics };
  const narrative = [];
  const xpGains   = {};

  if (isRepeat) {
    return {
      metrics: m,
      narrative: 'Rapid repeat review — no competency progress recorded.',
      xpGains: {},
      taxImpact: calculateTaxPosition(m, tax),
      wasRepeat: true,
      timestamp: now,
    };
  }

  if (decisions.marketingPush) {
    const lift = decisions.marketingPush * 0.7;
    m.monthly_revenue = Math.round(m.monthly_revenue * (1 + lift));
    m.cac = Math.round((m.cac ?? 0) * (1 + decisions.marketingPush * 0.4));
    narrative.push(`Marketing push of +${Math.round(decisions.marketingPush * 100)}% drove revenue but increased CAC.`);
    xpGains.financial_fluency = 2;
  }

  if (decisions.priceChange) {
    const elasticity = -1.1;
    const volImpact  = decisions.priceChange * elasticity * -0.01;
    m.avg_revenue_per_customer = Math.round((m.avg_revenue_per_customer ?? 0) * (1 + decisions.priceChange * 0.01));
    m.monthly_revenue = Math.round(m.monthly_revenue * (1 + volImpact));
    narrative.push(`Pricing ${decisions.priceChange > 0 ? 'increase' : 'decrease'} of ${Math.abs(decisions.priceChange)}% applied.`);
    xpGains.financial_fluency = (xpGains.financial_fluency ?? 0) + 3;
  }

  if (decisions.hireContractor) {
    m.monthly_burn = Math.round((m.monthly_burn ?? 0) * 1.18);
    narrative.push('Added contractor. Monthly burn increased 18%. 1099 obligations now active.');
    xpGains.tax_compliance_fluency = 4;
    xpGains.execution_discipline   = 1;
  }

  if (decisions.costCut) {
    m.monthly_burn = Math.round((m.monthly_burn ?? 0) * (1 - decisions.costCut));
    narrative.push(`Cut ${Math.round(decisions.costCut * 100)}% of non-essential fixed costs.`);
    xpGains.execution_discipline = (xpGains.execution_discipline ?? 0) + 2;
  }

  const newTax = calculateTaxPosition(m, tax);
  if (newTax.salesTaxRisk) {
    narrative.push('Revenue trajectory now crosses economic nexus — sales tax permit recommended.');
    xpGains.tax_compliance_fluency = (xpGains.tax_compliance_fluency ?? 0) + 2;
  }

  xpGains.strategic_clarity = 2;

  if (narrative.length === 0) narrative.push('Reviewed current quarter with no major decisions. Baseline maintained.');

  return {
    metrics: m,
    narrative: narrative.join(' '),
    xpGains,
    taxImpact: newTax,
    wasRepeat: false,
    timestamp: now,
  };
}

// Format helpers
export function fmt$(n) {
  if (n == null || isNaN(n)) return '$0';
  if (Math.abs(n) >= 1000000) return '$' + (n / 1000000).toFixed(1) + 'M';
  if (Math.abs(n) >= 1000)    return '$' + (n / 1000).toFixed(0) + 'k';
  return '$' + Math.round(n).toLocaleString();
}

export function fmtRunway(weeks) {
  if (!isFinite(weeks)) return '∞';
  return weeks + 'w';
}

export function genId() {
  return 'v-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
}
