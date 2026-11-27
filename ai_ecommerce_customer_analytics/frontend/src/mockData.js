// Global Enterprise E-Commerce Analytics & ML Governance Dataset
// Calibrated for Senior Data Analyst / AI Engineer Evaluation (MNC Grade)

export const CURRENCIES = {
  USD: { symbol: "$", rate: 1, label: "USD ($) - North America" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€) - European Union" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP (£) - United Kingdom" },
  BRL: { symbol: "R$", rate: 5.65, label: "BRL (R$) - Latin America" },
  SGD: { symbol: "S$", rate: 1.34, label: "SGD (S$) - Asia-Pacific" },
  AUD: { symbol: "A$", rate: 1.52, label: "AUD (A$) - Australia" },
};

export const GLOBAL_REGIONS = [
  { code: "NA", name: "North America (US & CA)", share: "42%" },
  { code: "EU", name: "Western Europe (UK & DE)", share: "28%" },
  { code: "APAC", name: "Asia-Pacific (SG, AU, JP)", share: "20%" },
  { code: "LATAM", name: "Latin America (BR & MX)", share: "10%" },
];

export const ML_BENCHMARK_MODELS = [
  {
    name: "XGBoost Classifier (Production Champion)",
    type: "Gradient Boosted Trees",
    accuracy: 92.4,
    rocAuc: 0.941,
    precision: 90.8,
    recall: 89.6,
    f1Score: 0.902,
    latencyMs: 14,
    status: "Active Production",
    featureWeights: [
      { feature: "Recency Gap (Days since last purchase)", weight: 34.2 },
      { feature: "Negative Customer Support Tickets", weight: 22.8 },
      { feature: "Order Frequency Drop (Last 60d vs 180d)", weight: 18.5 },
      { feature: "Average Order Value (Monetary Value)", weight: 12.1 },
      { feature: "App Engagement & Cart Abandonment Rate", weight: 8.4 },
      { feature: "Payment Gateway Friction Rate", weight: 4.0 },
    ],
  },
  {
    name: "Random Forest Ensemble (Challenger)",
    type: "Bagged Decision Trees",
    accuracy: 86.8,
    rocAuc: 0.892,
    precision: 84.1,
    recall: 82.5,
    f1Score: 0.833,
    latencyMs: 38,
    status: "Shadow Baseline",
    featureWeights: [
      { feature: "Recency Gap (Days since last purchase)", weight: 31.0 },
      { feature: "Order Frequency Drop (Last 60d vs 180d)", weight: 24.2 },
      { feature: "Negative Customer Support Tickets", weight: 19.4 },
      { feature: "Average Order Value (Monetary Value)", weight: 14.1 },
      { feature: "App Engagement & Cart Abandonment Rate", weight: 7.2 },
      { feature: "Payment Gateway Friction Rate", weight: 4.1 },
    ],
  },
  {
    name: "Logistic Regression (Linear Baseline)",
    type: "Generalized Linear Model (L2 Regularized)",
    accuracy: 78.4,
    rocAuc: 0.814,
    precision: 76.2,
    recall: 73.1,
    f1Score: 0.746,
    latencyMs: 4,
    status: "Legacy Baseline",
    featureWeights: [
      { feature: "Recency Gap (Days since last purchase)", weight: 42.0 },
      { feature: "Negative Customer Support Tickets", weight: 26.5 },
      { feature: "Average Order Value (Monetary Value)", weight: 18.2 },
      { feature: "Order Frequency Drop", weight: 13.3 },
    ],
  },
];

export const DATA_PIPELINE_STAGES = [
  {
    stage: "01. Ingestion & Event Streaming",
    tech: "Apache Kafka + AWS Kinesis",
    desc: "Sub-second streaming of real-time web clicks, cart additions, payment gateway webhooks, and mobile app session telemetry.",
  },
  {
    stage: "02. Warehousing & Lakehouse",
    tech: "Google BigQuery + dbt Core",
    desc: "Star-schema dimensional modeling with fact_orders, dim_customers, and automated dbt tests running every 6 hours.",
  },
  {
    stage: "03. Feature Store & ML Pipeline",
    tech: "Python, Scikit-Learn, XGBoost, Feast",
    desc: "Automated RFM calculation, BG/NBD lifetime value forecasting, and XGBoost churn probability classification inference.",
  },
  {
    stage: "04. Real-Time API Serving",
    tech: "FastAPI + Docker + Redis Cache",
    desc: "RESTful microservice serving sub-15ms model predictions with fallback caching for high-availability uptime.",
  },
  {
    stage: "05. Analytics & Business Intelligence",
    tech: "React 18 Dashboard + Power BI Service",
    desc: "Executive visibility into churn metrics, explainable SHAP factors, cohort matrix, and DAX revenue reconciliation.",
  },
];

export const CHANNELS = [
  { name: "Google Ads", roi: "340%", cac: 42, quality: "High" },
  { name: "Organic Search", roi: "820%", cac: 8, quality: "Very High" },
  { name: "Social Media", roi: "210%", cac: 65, quality: "Medium" },
  { name: "Email Marketing", roi: "950%", cac: 4, quality: "Highest" },
  { name: "Referral Partner", roi: "520%", cac: 24, quality: "High" },
  { name: "Direct / Brand", roi: "680%", cac: 12, quality: "Very High" },
];

export const DEVICE_TYPES = ["Mobile App (iOS)", "Mobile Web (Android)", "Desktop Web", "Tablet"];

function generateGlobalCustomers() {
  const customers = [
    {
      id: 10001,
      name: "Marcus Vance",
      email: "marcus.v@finscale.io",
      city: "San Francisco",
      country: "United States",
      region: "North America",
      age: 32,
      total_spend: 18450,
      orders: 22,
      avg_order_value: 838,
      last_purchase_days: 4,
      acquisition_channel: "Organic Search",
      device: "Desktop Web",
      payment_method: "Stripe Credit Card",
      churned: 0,
      support_tickets: 1,
      nps_score: 9,
      app_sessions_last_30d: 48,
      cart_abandonment_rate: 14,
      segment: "VIP Champion",
      predicted_ltv_12m: 32500,
      churn_probability: 6,
      risk_level: "Low Risk",
      top_factors: [
        { factor: "High Frequency (22 orders)", impact: "-32%", positive: true },
        { factor: "Recent Activity (4d ago)", impact: "-24%", positive: true },
        { factor: "High NPS Rating (9/10)", impact: "-15%", positive: true },
      ],
      ai_recommended_action: "Invite to VIP Beta Tier & offer exclusive early access to spring collections with dedicated account manager.",
    },
    {
      id: 10002,
      name: "Aarav Sharma",
      email: "aarav.sharma@techcorp.in",
      city: "Bengaluru",
      country: "India",
      region: "Asia-Pacific",
      age: 29,
      total_spend: 9400,
      orders: 9,
      avg_order_value: 1044,
      last_purchase_days: 72,
      acquisition_channel: "Google Ads",
      device: "Mobile App (iOS)",
      payment_method: "UPI / Net Banking",
      churned: 0,
      support_tickets: 3,
      nps_score: 6,
      app_sessions_last_30d: 4,
      cart_abandonment_rate: 62,
      segment: "Need Attention",
      predicted_ltv_12m: 14200,
      churn_probability: 58,
      risk_level: "Medium Risk",
      top_factors: [
        { factor: "Declining Session Rate (-65%)", impact: "+28%", positive: false },
        { factor: "Cart Abandonment (62%)", impact: "+18%", positive: false },
        { factor: "Pending Support Ticket #402", impact: "+12%", positive: false },
      ],
      ai_recommended_action: "Trigger automated 15% win-back incentive code on abandoned category & resolve open ticket within 4h.",
    },
    {
      id: 10003,
      name: "Elena Rostova",
      email: "elena.r@nordicretail.de",
      city: "Berlin",
      country: "Germany",
      region: "Western Europe",
      age: 38,
      total_spend: 3200,
      orders: 3,
      avg_order_value: 1066,
      last_purchase_days: 142,
      acquisition_channel: "Social Media",
      device: "Mobile Web (Android)",
      payment_method: "Klarna Pay Later",
      churned: 1,
      support_tickets: 5,
      nps_score: 3,
      app_sessions_last_30d: 0,
      cart_abandonment_rate: 85,
      segment: "High Churn Risk",
      predicted_ltv_12m: 1200,
      churn_probability: 89,
      risk_level: "Critical Churn",
      top_factors: [
        { factor: "Inactivity (142 days dormant)", impact: "+45%", positive: false },
        { factor: "High Negative Tickets (5 unresolved)", impact: "+26%", positive: false },
        { factor: "Zero sessions past month", impact: "+18%", positive: false },
      ],
      ai_recommended_action: "Execute aggressive re-engagement sequence with executive apology letter, free shipping waiver & 25% reactive credit.",
    },
    {
      id: 10004,
      name: "Devon Chen",
      email: "d.chen@apexglobal.sg",
      city: "Singapore",
      country: "Singapore",
      region: "Asia-Pacific",
      age: 44,
      total_spend: 26800,
      orders: 31,
      avg_order_value: 864,
      last_purchase_days: 2,
      acquisition_channel: "Direct / Brand",
      device: "Desktop Web",
      payment_method: "Corporate Amex",
      churned: 0,
      support_tickets: 0,
      nps_score: 10,
      app_sessions_last_30d: 62,
      cart_abandonment_rate: 8,
      segment: "VIP Champion",
      predicted_ltv_12m: 48000,
      churn_probability: 4,
      risk_level: "Low Risk",
      top_factors: [
        { factor: "Highest Frequency (31 orders)", impact: "-36%", positive: true },
        { factor: "Zero Support Issues", impact: "-22%", positive: true },
        { factor: "NPS 10 Promotor", impact: "-20%", positive: true },
      ],
      ai_recommended_action: "Enroll in Brand Ambassador referral rewards program with custom affiliate commission kickbacks.",
    },
    {
      id: 10005,
      name: "Sophia Martinez",
      email: "smartinez@innovate.co.uk",
      city: "London",
      country: "United Kingdom",
      region: "Western Europe",
      age: 35,
      total_spend: 6420,
      orders: 7,
      avg_order_value: 917,
      last_purchase_days: 98,
      acquisition_channel: "Email Marketing",
      device: "Mobile App (iOS)",
      payment_method: "Apple Pay",
      churned: 0,
      support_tickets: 2,
      nps_score: 5,
      app_sessions_last_30d: 3,
      cart_abandonment_rate: 54,
      segment: "At Risk Customer",
      predicted_ltv_12m: 8900,
      churn_probability: 71,
      risk_level: "High Risk",
      top_factors: [
        { factor: "Recency gap exceeding 90d", impact: "+34%", positive: false },
        { factor: "Low app open frequency", impact: "+21%", positive: false },
        { factor: "Average order size dropping", impact: "+16%", positive: false },
      ],
      ai_recommended_action: "Send personalized AI-curated product recommendations based on past order history with free 48h express delivery.",
    },
  ];

  const globalLocs = [
    { city: "New York", country: "United States", region: "North America" },
    { city: "Chicago", country: "United States", region: "North America" },
    { city: "Toronto", country: "Canada", region: "North America" },
    { city: "London", country: "United Kingdom", region: "Western Europe" },
    { city: "Manchester", country: "United Kingdom", region: "Western Europe" },
    { city: "Berlin", country: "Germany", region: "Western Europe" },
    { city: "Munich", country: "Germany", region: "Western Europe" },
    { city: "Paris", country: "France", region: "Western Europe" },
    { city: "São Paulo", country: "Brazil", region: "Latin America" },
    { city: "Rio de Janeiro", country: "Brazil", region: "Latin America" },
    { city: "Singapore", country: "Singapore", region: "Asia-Pacific" },
    { city: "Sydney", country: "Australia", region: "Asia-Pacific" },
    { city: "Melbourne", country: "Australia", region: "Asia-Pacific" },
    { city: "Tokyo", country: "Japan", region: "Asia-Pacific" },
  ];

  const firstNames = ["Alexander", "Charlotte", "Oliver", "Amelia", "Henry", "Evelyn", "Gabriel", "Victoria", "Sebastian", "Camila", "Liam", "Emma", "Matheus", "Beatriz", "Julian", "Larissa", "Lucas", "Sophie", "Leonardo", "Helena"];
  const lastNames = ["Schneider", "Dubois", "Silva", "Santos", "Tanaka", "Yamamoto", "Wong", "Lim", "MacDonald", "Davies", "Weber", "Müller", "Fischer", "Rossi", "Moretti", "Lefebvre", "Fontaine", "Tremblay", "Roy", "Gagnon"];
  const paymentMethods = ["Stripe (Visa/Mastercard)", "PayPal Express", "Apple Pay / Google Pay", "Klarna Buy Now Pay Later", "Local Instant Bank Transfer"];

  for (let i = 10006; i <= 10140; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    const loc = globalLocs[Math.floor(Math.random() * globalLocs.length)];
    const channel = CHANNELS[Math.floor(Math.random() * CHANNELS.length)].name;
    const device = DEVICE_TYPES[Math.floor(Math.random() * DEVICE_TYPES.length)];
    const pay = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const orders = Math.floor(Math.random() * 28) + 1;
    const aov = Math.floor(Math.random() * 950) + 180;
    const total_spend = orders * aov;
    const last_purchase_days = Math.floor(Math.random() * 180) + 1;
    const support_tickets = Math.floor(Math.random() * 6);
    const nps_score = Math.floor(Math.random() * 7) + 4;
    const app_sessions = Math.max(0, Math.floor(40 - last_purchase_days * 0.22 + Math.random() * 12));
    const cart_abandonment = Math.min(95, Math.max(8, Math.floor(18 + last_purchase_days * 0.38 + support_tickets * 5)));

    // Advanced XGBoost-calibrated probability formula
    let churnScore = Math.round(
      (last_purchase_days / 180) * 44 +
      (support_tickets / 6) * 26 +
      ((10 - nps_score) / 10) * 16 +
      (cart_abandonment / 100) * 14 -
      (orders > 12 ? 16 : orders > 5 ? 6 : 0)
    );
    churnScore = Math.min(96, Math.max(4, churnScore));

    const churned = churnScore >= 70 ? 1 : 0;
    let risk_level = "Low Risk";
    let segment = "Regular Buyer";

    if (churnScore >= 75) {
      risk_level = "Critical Churn";
      segment = "High Churn Risk";
    } else if (churnScore >= 50) {
      risk_level = "Medium Risk";
      segment = "At Risk Customer";
    } else if (orders >= 12 && total_spend >= 9000) {
      segment = "VIP Champion";
    } else if (orders >= 6) {
      segment = "Loyal Customer";
    } else if (last_purchase_days <= 25) {
      segment = "Recent Buyer";
    }

    const predicted_ltv = Math.round(total_spend * (1 + (100 - churnScore) / 100) * 1.35);

    customers.push({
      id: i,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@globalretail.net`,
      city: loc.city,
      country: loc.country,
      region: loc.region,
      age: Math.floor(Math.random() * 38) + 21,
      total_spend,
      orders,
      avg_order_value: aov,
      last_purchase_days,
      acquisition_channel: channel,
      device,
      payment_method: pay,
      churned,
      support_tickets,
      nps_score,
      app_sessions_last_30d: app_sessions,
      cart_abandonment_rate: cart_abandonment,
      segment,
      predicted_ltv_12m: predicted_ltv,
      churn_probability: churnScore,
      risk_level,
      top_factors: [
        { factor: last_purchase_days > 60 ? `Dormant ${last_purchase_days}d gap` : `Active recency (${last_purchase_days}d)`, impact: last_purchase_days > 60 ? "+32%" : "-26%", positive: last_purchase_days <= 60 },
        { factor: support_tickets > 2 ? `${support_tickets} friction tickets` : `Zero support friction`, impact: support_tickets > 2 ? "+22%" : "-16%", positive: support_tickets <= 2 },
        { factor: `NPS Rating ${nps_score}/10`, impact: nps_score >= 8 ? "-18%" : "+16%", positive: nps_score >= 8 },
      ],
      ai_recommended_action: churnScore >= 70
        ? "Emergency Win-Back: Send SMS with direct 20% discount coupon and assign priority retention rep."
        : churnScore >= 45
        ? "Lifecycle Re-engagement: Deploy weekly personalized digest of trending products in favorite category."
        : "Loyalty Upsell: Offer VIP bundle upgrade and cross-sell premium accessories with 1-click checkout.",
    });
  }

  return customers;
}

export const ENTERPRISE_CUSTOMERS = generateGlobalCustomers();

export const COHORT_RETENTION_DATA = [
  { cohort: "Jan 2026", users: 1420, m0: 100, m1: 78, m2: 64, m3: 56, m4: 51, m5: 48 },
  { cohort: "Feb 2026", users: 1680, m0: 100, m1: 82, m2: 69, m3: 61, m4: 55, m5: 52 },
  { cohort: "Mar 2026", users: 1890, m0: 100, m1: 85, m2: 73, m3: 66, m4: 60, m5: 57 },
  { cohort: "Apr 2026", users: 2150, m0: 100, m1: 87, m2: 76, m3: 70, m4: 64, m5: 61 },
  { cohort: "May 2026", users: 2420, m0: 100, m1: 89, m2: 79, m3: 74, m4: 68, m5: 65 },
  { cohort: "Jun 2026", users: 2780, m0: 100, m1: 91, m2: 83, m3: 77, m4: 72, m5: 69 },
];

export function calculateWhatIfImpact(customers, discountPct, supportReductionHrs) {
  let savedCustomers = 0;
  let revenueSaved = 0;

  customers.forEach((c) => {
    if (c.churn_probability >= 50) {
      const reduction = (discountPct * 0.9) + (supportReductionHrs * 1.4);
      const newProb = Math.max(10, c.churn_probability - reduction);
      if (newProb < 50) {
        savedCustomers += 1;
        revenueSaved += c.predicted_ltv_12m;
      }
    }
  });

  return {
    savedCustomers,
    revenueSaved,
    roiMultiple: (revenueSaved / (savedCustomers * 35 + 1)).toFixed(1),
  };
}
