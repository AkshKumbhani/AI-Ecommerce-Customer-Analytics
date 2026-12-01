from typing import List, Optional, Literal
from pydantic import BaseModel, Field


class PredictCustomerRequest(BaseModel):
    age: int = Field(default=34, ge=18, le=100)
    orders: int = Field(default=5, ge=1, le=200)
    avg_order_value: float = Field(default=1800.0, gt=0, le=50000)
    support_tickets: int = Field(default=1, ge=0, le=50)
    last_purchase_days: int = Field(default=30, ge=0, le=730)
    nps_score: int = Field(default=8, ge=1, le=10)
    app_sessions_30d: int = Field(default=20, ge=0, le=500)
    cart_abandonment_rate: int = Field(default=25, ge=0, le=100)
    device: Literal["Mobile", "Desktop", "Tablet"] = "Mobile"
    acquisition_channel: Literal[
        "Organic Search",
        "Google Ads",
        "Social Media",
        "Referral Partner",
        "Email Marketing",
    ] = "Organic Search"
    region: Literal["India", "North America", "Europe", "APAC"] = "India"


class WhatIfSimulationRequest(BaseModel):
    discount_pct: float = Field(default=15.0, ge=0, le=50)
    support_reduction_hrs: float = Field(default=12.0, ge=0, le=48)
    region: Optional[str] = "All"


class CopilotQueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=300)
    region: Optional[str] = "All"
