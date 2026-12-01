FROM python:3.11-slim

WORKDIR /app

COPY ai_ecommerce_customer_analytics/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY ai_ecommerce_customer_analytics /app/ai_ecommerce_customer_analytics

WORKDIR /app/ai_ecommerce_customer_analytics/backend
RUN python ml_pipeline.py

EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
