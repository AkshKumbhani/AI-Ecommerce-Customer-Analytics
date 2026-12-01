// Unified Enterprise Analytics Store
// Backed directly by Python ETL & Scikit-Learn Pipeline outputs (`analytics_bundle.json`)
import analyticsBundle from "./data/analytics_bundle.json";

export const CURRENCIES = {
  INR: { symbol: "₹", rate: 1, short: "INR (₹)", label: "INR (₹) — India" },
  USD: { symbol: "$", rate: 0.012, short: "USD ($)", label: "USD ($) — United States" },
  EUR: { symbol: "€", rate: 0.011, short: "EUR (€)", label: "EUR (€) — Europe" },
  GBP: { symbol: "£", rate: 0.0095, short: "GBP (£)", label: "GBP (£) — United Kingdom" },
  SGD: { symbol: "S$", rate: 0.016, short: "SGD (S$)", label: "SGD (S$) — Singapore" },
};

export const CHANNELS = [
  { name: "Organic Search", roi: "820%", cac: 180, quality: "Very High" },
  { name: "Google Ads", roi: "340%", cac: 640, quality: "High" },
  { name: "Social Media", roi: "210%", cac: 890, quality: "Medium" },
  { name: "Referral Partner", roi: "540%", cac: 320, quality: "High" },
  { name: "Email Marketing", roi: "940%", cac: 95, quality: "Highest" },
];

export const ENTERPRISE_CUSTOMERS = analyticsBundle.customers;
export const COHORT_RETENTION_DATA = analyticsBundle.cohort_retention;
export const ML_BENCHMARK_MODELS = analyticsBundle.model_governance.models;
export const DRIFT_MONITOR_DATA = analyticsBundle.model_governance.drift_monitor;
export const DATA_QUALITY_CHECKS = analyticsBundle.quality_checks;
export const BUNDLE_METADATA = analyticsBundle.metadata;

export const DATA_PIPELINE_STAGES = [
  {
    stage: "01. Unified Lakehouse ETL (`etl_pipeline.py`)",
    tech: "Python 3 + Pandas + NumPy",
    desc: `Ingests and preserves all ${analyticsBundle.metadata.india_rows.toLocaleString()} Indian hub accounts and unifies ${analyticsBundle.metadata.global_rows.toLocaleString()} Global hub records (${analyticsBundle.metadata.dataset_rows.toLocaleString()} total), enforcing zero-null & zero-duplicate schema checks.`,
  },
  {
    stage: "02. RFM & Behavioral Feature Store",
    tech: "Quantile Binning + Cohort Windowing",
    desc: "Computes Recency-Frequency-Monetary (RFM) scores, 30-day session velocity, cart abandonment rate, NPS proxy, and 6-month retention cohort matrices.",
  },
  {
    stage: "03. Multi-Model ML Benchmarking (`ml_pipeline.py`)",
    tech: "Scikit-Learn HistGB / RF / Logistic Regression",
    desc: `5-Fold Stratified Cross-Validation & 80/20 holdout evaluation on ${analyticsBundle.model_governance.test_samples} test vectors, selecting ${analyticsBundle.metadata.champion_model} by ROC-AUC with permutation importance & PSI drift.`,
  },
  {
    stage: "04. Production Inference API (`app.py`)",
    tech: "FastAPI + Pydantic v2 + Joblib + Docker",
    desc: "Serves validated /api/v1/predict scoring, /api/v1/simulate unit-economics modeling, and /api/v1/copilot/query SQL-backed NLP endpoints.",
  },
  {
    stage: "05. BI & Decision Workbench",
    tech: "React 18 + Chart.js + Power BI (.pbix)",
    desc: "Interactive ROC-AUC curves, Confusion Matrix, SHAP-style local feature attribution sandbox, Customer Explorer (3,000 rows), and Power BI executive model.",
  },
];

/**
 * Unit-Economics Retention Elasticity Simulation (matches backend `run_whatif_simulation`).
 */
export function calculateWhatIfImpact(customers, discountPct, supportReductionHrs) {
  let targetedAtRisk = 0;
  let savedCustomers = 0;
  let retainedLtv = 0;
  let marginPool = 0;
  let ticketOpsCost = 0;
  let discountCost = 0;

  // Diminishing marginal retention uplift for excessive discounts
  const discountLift = 28 * (1 - Math.exp(-discountPct / 16));
  const slaLift = 0.85 * supportReductionHrs;
  const totalReduction = Math.min(65, discountLift + slaLift);

  customers.forEach((c) => {
    if (c.churn_probability >= 45) {
      targetedAtRisk += 1;
      ticketOpsCost += (c.support_tickets || 0) * 1.6;
      const newProb = Math.max(5, c.churn_probability - totalReduction);
      if (newProb < 45) {
        savedCustomers += 1;
        const survFactor = 1 + ((100 - newProb) / 100) * 0.85;
        retainedLtv += Math.round(c.total_spend * survFactor);
        const effMargin = Math.max(0.04, (c.gross_margin_pct || 0.3) - (discountPct / 100) * 0.65);
        marginPool += c.total_spend * effMargin;
        discountCost += c.total_spend * (discountPct / 100) * 0.45;
      }
    }
  });

  const totalCost = Math.round(discountCost + ticketOpsCost + savedCustomers * 14);
  const netProfit = Math.round(marginPool - (ticketOpsCost + savedCustomers * 14));
  const roiMultiple = totalCost > 0 ? Math.max(0, netProfit / totalCost).toFixed(2) : "0.00";

  return {
    targetedAtRisk,
    savedCustomers,
    revenueSaved: retainedLtv,
    campaignCost: totalCost,
    netProfit,
    roiMultiple,
  };
}

export function computeDiscountSensitivityCurve(customers, supportReductionHrs) {
  const points = [];
  for (let d = 5; d <= 40; d += 5) {
    const sim = calculateWhatIfImpact(customers, d, supportReductionHrs);
    points.push({
      discount: `${d}%`,
      netProfit: sim.netProfit,
      roi: Number(sim.roiMultiple),
      saved: sim.savedCustomers,
    });
  }
  return points;
}
