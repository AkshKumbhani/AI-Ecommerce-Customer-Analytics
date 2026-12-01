import sys
import unittest
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from fastapi import HTTPException
from schemas import PredictCustomerRequest, WhatIfSimulationRequest, CopilotQueryRequest
from app import (
    health_check,
    get_customers,
    get_summary,
    get_segments,
    get_model_governance,
    predict,
    predict_by_customer,
    simulate_retention,
    query_copilot,
)
from ai_model import MODEL_EVAL, load_customers_df


class TestCustomerPulsePlatform(unittest.TestCase):
    def test_dataset_integrity_preserves_india_and_global(self):
        df = load_customers_df("All")
        self.assertGreaterEqual(len(df), 3000)
        self.assertEqual(int(df["customer_id"].duplicated().sum()), 0)
        self.assertGreaterEqual(int((df["region"] == "India").sum()), 2500)
        self.assertGreaterEqual(int((df["region"] != "India").sum()), 500)

    def test_ml_quality_gate_roc_auc(self):
        champion_key = MODEL_EVAL["champion_key"]
        champion = next(m for m in MODEL_EVAL["models"] if m["key"] == champion_key)
        self.assertGreaterEqual(champion["rocAuc"], 0.74)
        self.assertEqual(len(MODEL_EVAL["models"]), 3)
        self.assertGreaterEqual(len(MODEL_EVAL["drift_monitor"]), 5)

    def test_health_and_governance(self):
        health = health_check()
        self.assertEqual(health["status"], "healthy")
        self.assertGreaterEqual(health["indexed_customers"], 3000)

        gov = get_model_governance()
        self.assertEqual(len(gov["models"]), 3)
        self.assertTrue(len(gov["quality_checks"]) >= 5)

    def test_customers_summary_and_segments(self):
        india_res = get_customers(region="India", segment="All", channel="All", search="", page=1, limit=10)
        self.assertGreaterEqual(india_res["total"], 2500)
        self.assertEqual(len(india_res["records"]), 10)

        summary = get_summary(region="All")
        self.assertGreaterEqual(summary["total_customers"], 3000)
        self.assertTrue(len(summary["cohort_retention"]) >= 6)

        segs = get_segments(region="All")
        self.assertTrue(len(segs) >= 4)

    def test_live_prediction_and_attribution(self):
        req = PredictCustomerRequest(
            age=45,
            orders=1,
            avg_order_value=1200.0,
            support_tickets=4,
            last_purchase_days=175,
            nps_score=3,
            app_sessions_30d=2,
            cart_abandonment_rate=78,
            device="Mobile",
            acquisition_channel="Social Media",
            region="India",
        )
        res = predict(req)
        self.assertIn("churn_probability", res)
        self.assertGreater(res["churn_probability"], 0.5)
        self.assertTrue(len(res["attributions"]) > 0)

        by_id = predict_by_customer(10001)
        self.assertEqual(by_id["customer_id"], 10001)

        with self.assertRaises(HTTPException):
            predict_by_customer(999999)

    def test_whatif_simulation_and_copilot(self):
        sim = simulate_retention(WhatIfSimulationRequest(discount_pct=15, support_reduction_hrs=12, region="All"))
        self.assertIn("net_incremental_profit", sim)
        self.assertGreaterEqual(sim["saved_customers"], 0)

        cop = query_copilot(CopilotQueryRequest(query="Show customers in Mumbai", region="All"))
        self.assertIn("sql", cop)
        self.assertIn("Mumbai", cop["sql"])


if __name__ == "__main__":
    unittest.main()
