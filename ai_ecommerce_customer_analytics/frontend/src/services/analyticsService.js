import analyticsBundle from "../data/analytics_bundle.json";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export function getStaticBundle() {
  return analyticsBundle;
}

export async function checkBackendHealth() {
  if (!API_BASE) {
    return { connected: false, mode: "artifact", detail: "Python ML Artifact Snapshot (3,000 Records)" };
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${API_BASE}/health`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("API unhealthy");
    const data = await res.json();
    return {
      connected: true,
      mode: "live_api",
      detail: `FastAPI Live (${data.champion_model} • ${data.indexed_customers} rows)`,
      health: data,
    };
  } catch {
    return { connected: false, mode: "artifact", detail: "Python ML Artifact Snapshot (3,000 Records)" };
  }
}

/**
 * Exact client-side mirror of Python's fitted LogisticRegression StandardScaler + OneHotEncoder
 * weights from `model_evaluation.json` when FastAPI server is offline (e.g. static Vercel).
 */
export function scoreCustomerOffline(payload, weights) {
  const totalSpend = Number(payload.orders || 1) * Number(payload.avg_order_value || 1000);
  const full = {
    age: Number(payload.age ?? 34),
    orders: Number(payload.orders ?? 5),
    avg_order_value: Number(payload.avg_order_value ?? 1800),
    support_tickets: Number(payload.support_tickets ?? 1),
    total_spend: totalSpend,
    last_purchase_days: Number(payload.last_purchase_days ?? 30),
    nps_score: Number(payload.nps_score ?? 8),
    app_sessions_30d: Number(payload.app_sessions_30d ?? 20),
    cart_abandonment_rate: Number(payload.cart_abandonment_rate ?? 25),
    device: payload.device || "Mobile",
    acquisition_channel: payload.acquisition_channel || "Organic Search",
    region: payload.region || "India",
  };

  let logit = weights.intercept;
  const attributions = [];
  const labelMap = {
    last_purchase_days: `Recency Gap (${full.last_purchase_days}d since order)`,
    support_tickets: `Support Friction (${full.support_tickets} tickets)`,
    orders: `Order Frequency (${full.orders} orders)`,
    avg_order_value: `Avg Order Value ($${Math.round(full.avg_order_value)})`,
    total_spend: `Lifetime Spend ($${Math.round(full.total_spend).toLocaleString()})`,
    nps_score: `Customer NPS (${full.nps_score}/10)`,
    app_sessions_30d: `30d App Sessions (${full.app_sessions_30d})`,
    cart_abandonment_rate: `Cart Abandonment (${full.cart_abandonment_rate}%)`,
    age: `Customer Age (${full.age}y)`,
  };

  weights.numeric_features.forEach((feat, idx) => {
    const scale = weights.numeric_scales[idx] || 1;
    const z = (full[feat] - weights.numeric_means[idx]) / scale;
    const contrib = z * weights.numeric_coefs[idx];
    logit += contrib;
    attributions.push({
      feature: feat,
      factor: labelMap[feat] || feat,
      log_odds: Number(contrib.toFixed(3)),
      impact_pts: Number((contrib * 22).toFixed(1)),
      positive: contrib < 0,
    });
  });

  const catKeys = [
    `device_${full.device}`,
    `acquisition_channel_${full.acquisition_channel}`,
    `region_${full.region}`,
  ];
  let catSum = 0;
  catKeys.forEach((k) => {
    catSum += weights.categorical_coefs[k] || 0;
  });
  logit += catSum;
  attributions.push({
    feature: "channel_device",
    factor: `Channel/Device (${full.acquisition_channel} / ${full.device})`,
    log_odds: Number(catSum.toFixed(3)),
    impact_pts: Number((catSum * 22).toFixed(1)),
    positive: catSum < 0,
  });

  attributions.sort((a, b) => Math.abs(b.log_odds) - Math.abs(a.log_odds));

  const prob = 1 / (1 + Math.exp(-logit));
  const probPct = Math.round(prob * 100);
  const risk_level = probPct >= 70 ? "Critical Churn" : probPct >= 45 ? "Medium Risk" : "Low Risk";
  const predicted_ltv_12m = Math.round(
    totalSpend * (1 + (1 - prob) * 0.85) * (full.orders >= 5 ? 1.15 : 0.95)
  );

  const recommended_action =
    probPct >= 70
      ? "Emergency Win-Back: Issue 15% retention incentive + <4h priority support SLA escalation."
      : probPct >= 45
      ? "Lifecycle Re-engagement: Automated personalized recommendations + free shipping nudge."
      : "Loyalty Expansion: Invite to VIP early-access tier & high-margin bundle upsell.";

  return {
    source: "Python Trained Weights (Local Inference)",
    churn_probability: Number(prob.toFixed(4)),
    churn_probability_pct: probPct,
    risk_level,
    predicted_ltv_12m,
    recommended_action,
    attributions: attributions.slice(0, 4),
  };
}

export async function runLivePrediction(payload) {
  const weights = analyticsBundle.model_governance.scoring_weights;
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/v1/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        return { source: "Live FastAPI Microservice", ...data };
      }
    } catch {
      // Graceful fallback to Python exported weights
    }
  }
  return scoreCustomerOffline(payload, weights);
}
