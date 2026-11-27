// Enterprise E-Commerce Analytics Mock Dataset & Simulation Engine
// Built for Tier-1 Product & Data Science Evaluation

export const CURRENCIES = {
  USD: { symbol: "$", rate: 1, label: "USD ($)" },
  INR: { symbol: "₹", rate: 86.5, label: "INR (₹)" },
  EUR: { symbol: "€", rate: 0.94, label: "EUR (€)" },
  GBP: { symbol: "£", rate: 0.81, label: "GBP (£)" },
};

export const CITIES = [
  "New York", "San Francisco", "London", "Berlin", "Singapore",
  "Bengaluru", "Mumbai", "Tokyo", "Toronto", "Sydney", "Dubai", "Paris"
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

// Generates 120 realistic high-fidelity customer records with comprehensive transactional & behavioural attributes
function generateEnterpriseCustomers() {
  const customers = [];
  const baseProfiles = [
    {
      id: 10001,
      name: "Marcus Vance",
      email: "marcus.v@finscale.io",
      city: "San Francisco",
      age: 32,
      total_spend: 18450,
      orders: 22,
      avg_order_value: 838,
      last_purchase_days: 4,
      acquisition_channel: "Organic Search",
      device: "Desktop Web",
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
      age: 29,
      total_spend: 9400,
      orders: 9,
      avg_order_value: 1044,
      last_purchase_days: 72,
      acquisition_channel: "Google Ads",
      device: "Mobile App (iOS)",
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
      age: 38,
      total_spend: 3200,
      orders: 3,
      avg_order_value: 1066,
      last_purchase_days: 142,
      acquisition_channel: "Social Media",
      device: "Mobile Web (Android)",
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
      age: 44,
      total_spend: 26800,
      orders: 31,
      avg_order_value: 864,
      last_purchase_days: 2,
      acquisition_channel: "Direct / Brand",
      device: "Desktop Web",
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
      age: 35,
      total_spend: 6420,
      orders: 7,
      avg_order_value: 917,
      last_purchase_days: 98,
      acquisition_channel: "Email Marketing",
      device: "Mobile App (iOS)",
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

  customers.push(...baseProfiles);

  const firstNames = ["James", "Emma", "Liam", "Olivia", "Noah", "Ava", "William", "Isabella", "Benjamin", "Mia", "Priya", "Rahul", "Ananya", "Vikram", "Sneha", "Karan", "Rohan", "Meera", "Tariq", "Fatima", "Chen", "Wei", "Chloe", "Lucas", "Mateo"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Patel", "Kaur", "Singh", "Shah", "Gupta", "Miller", "Davis", "Wilson", "Taylor", "Anderson", "Thomas", "Jackson", "White", "Harris", "Martin"];

  for (let i = 10006; i <= 10120; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const channel = CHANNELS[Math.floor(Math.random() * CHANNELS.length)].name;
    const device = DEVICE_TYPES[Math.floor(Math.random() * DEVICE_TYPES.length)];
    const orders = Math.floor(Math.random() * 25) + 1;
    const aov = Math.floor(Math.random() * 850) + 250;
    const total_spend = orders * aov;
    const last_purchase_days = Math.floor(Math.random() * 180) + 1;
    const support_tickets = Math.floor(Math.random() * 6);
    const nps_score = Math.floor(Math.random() * 7) + 4;
    const app_sessions = Math.max(0, Math.floor(35 - last_purchase_days * 0.2 + (Math.random() * 15)));
    const cart_abandonment = Math.min(95, Math.max(10, Math.floor(20 + last_purchase_days * 0.35 + support_tickets * 6)));

    // Machine Learning style churn probability calculation
    let churnScore = Math.round(
      (last_purchase_days / 180) * 45 +
      (support_tickets / 6) * 25 +
      ((10 - nps_score) / 10) * 15 +
      (cart_abandonment / 100) * 15 -
      (orders > 10 ? 15 : orders > 5 ? 5 : 0)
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
    } else if (orders >= 12 && total_spend >= 8000) {
      segment = "VIP Champion";
    } else if (orders >= 6) {
      segment = "Loyal Customer";
    } else if (last_purchase_days <= 25) {
      segment = "Recent Buyer";
    }

    const predicted_ltv = Math.round(total_spend * (1 + (100 - churnScore) / 100) * 1.25);

    customers.push({
      id: i,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
      city,
      age: Math.floor(Math.random() * 35) + 22,
      total_spend,
      orders,
      avg_order_value: aov,
      last_purchase_days,
      acquisition_channel: channel,
      device,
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
        { factor: last_purchase_days > 60 ? `Dormant ${last_purchase_days}d gap` : `Active recency (${last_purchase_days}d)`, impact: last_purchase_days > 60 ? "+30%" : "-25%", positive: last_purchase_days <= 60 },
        { factor: support_tickets > 2 ? `${support_tickets} friction tickets` : `Smooth support record`, impact: support_tickets > 2 ? "+20%" : "-15%", positive: support_tickets <= 2 },
        { factor: `NPS Rating ${nps_score}/10`, impact: nps_score >= 8 ? "-18%" : "+15%", positive: nps_score >= 8 },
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

export const ENTERPRISE_CUSTOMERS = generateEnterpriseCustomers();

// Cohort Retention Heatmap Data (Month 0 to Month 5 Retention %)
export const COHORT_RETENTION_DATA = [
  { cohort: "Jan 2026", users: 1420, m0: 100, m1: 78, m2: 64, m3: 56, m4: 51, m5: 48 },
  { cohort: "Feb 2026", users: 1680, m0: 100, m1: 82, m2: 69, m3: 61, m4: 55, m5: 52 },
  { cohort: "Mar 2026", users: 1890, m0: 100, m1: 85, m2: 73, m3: 66, m4: 60, m5: 57 },
  { cohort: "Apr 2026", users: 2150, m0: 100, m1: 87, m2: 76, m3: 70, m4: 64, m5: 61 },
  { cohort: "May 2026", users: 2420, m0: 100, m1: 89, m2: 79, m3: 74, m4: 68, m5: 65 },
  { cohort: "Jun 2026", users: 2780, m0: 100, m1: 91, m2: 83, m3: 77, m4: 72, m5: 69 },
];

// Predictive Churn Revenue Impact Model
export function calculateWhatIfImpact(customers, discountPct, supportReductionHrs) {
  let savedCustomers = 0;
  let revenueSaved = 0;

  customers.forEach((c) => {
    if (c.churn_probability >= 50) {
      // Impact of incentive discount + faster support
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
