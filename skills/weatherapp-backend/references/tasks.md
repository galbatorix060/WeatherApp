# Backend Task Reference

Full task breakdown from `plans/backend.md`. Refer here for detailed requirements on each work item.

## 1. Canonical Weather Data Model

- Pydantic model in `backend/models.py`: location, timestamp, temperature, humidity, wind speed, wind direction, precipitation, pressure, cloud coverage, forecast horizon.
- All internal layers and API responses use this model.

## 2. Provider Connector System

- Abstract base class in `backend/providers/base.py` with `fetch_forecast(location) -> list[NormalizedForecast]`.
- One file per connector under `backend/providers/` (e.g. `openweathermap.py`, `weatherapi.py`, `noaa.py`).
- Each handles: auth/API keys, request logic, rate-limit management, response parsing, normalization.
- Provider registry discovers and loads enabled connectors at startup.
- Start with at least two connectors.

## 3. Web Scraping Subsystem

- Module at `backend/scraping/`.
- Playwright or Scrapy with: rotating user agents, proxy support, scheduler, HTML parsing, anti-blocking.
- Output canonical schema — interchangeable with API connectors.

## 4. Data Normalization Layer

- Service in `backend/normalization.py`.
- Unit conversions (F↔C, mph↔m/s), missing-field defaults, timezone alignment.

## 5. Forecast Aggregation Engine

- Module at `backend/aggregation.py`.
- Weighted averages, median computation, outlier detection.
- Weights from: historical accuracy, regional performance, recency, provider reliability.
- Produces consensus forecast + confidence score.

## 6. Historical Accuracy Tracking

- Module at `backend/accuracy.py`.
- Stores per-provider: forecast value, observed value, prediction error.
- Dynamically updates provider weights.

## 7. ML Module (stretch)

- Module at `backend/ml/`.
- Ensemble learning, regression, time-series forecasting.
- Overrides or refines aggregation weights.

## 8. Storage Layer

- PostgreSQL via SQLAlchemy or asyncpg.
- Tables: `weather_providers`, `provider_forecasts`, `normalized_forecasts`, `aggregated_forecasts`, `observed_weather`, `provider_accuracy`.
- Alembic for migrations. Redis for caching and rate-limit state.

## 9. API Endpoints

Replace stubs in `backend/main.py`:

- `GET /forecast?location=` — aggregation engine → consensus forecast + confidence
- `GET /providers` — registered/enabled providers + status
- `GET /confidence-score?location=` — confidence metric
- `GET /historical-accuracy?provider=` — per-provider accuracy history
- Proper Pydantic request validation and response schemas.

## 10. Infrastructure

- Caching + rate limiting middleware.
- Fault tolerance: degrade gracefully when a provider is down.
- Structured logging, observability.
- Docker containerization.
- Async ingestion (background tasks or message queue).
