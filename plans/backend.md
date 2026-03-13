# Backend Tasks

Tasks required to implement the backend per `SPEC.md`. The current state is a single `backend/main.py` with four stub endpoints and no business logic.

---

## 1. Define the Canonical Weather Data Model

- Create a Pydantic model (e.g. `backend/models.py`) representing the normalized weather schema: location, timestamp, temperature, humidity, wind speed, wind direction, precipitation, pressure, cloud coverage, forecast horizon.
- All internal layers and API responses should use this model.

## 2. Provider Connector System

- Design a base provider interface (abstract class) in `backend/providers/base.py` with methods like `fetch_forecast(location) -> list[NormalizedForecast]`.
- Each provider connector lives in its own file under `backend/providers/` (e.g. `openweathermap.py`, `weatherapi.py`, `noaa.py`).
- Each connector must handle: authentication/API keys, request logic, rate-limit management, response parsing, and normalization into the canonical schema.
- Build a provider registry that discovers and loads enabled connectors at startup via configuration.
- Implement at least two API-based provider connectors as a starting point (e.g. OpenWeatherMap and WeatherAPI).

## 3. Web Scraping Subsystem

- Add a scraping module (`backend/scraping/`) for sources that don't offer APIs.
- Implement scraping pipelines using Playwright or Scrapy with: rotating user agents, proxy support, a scraping scheduler, HTML parsing, and anti-blocking mechanisms.
- Scrapers should output data in the canonical schema so they're interchangeable with API connectors.

## 4. Data Normalization Layer

- Create a normalization service (`backend/normalization.py`) that transforms raw provider responses into canonical `NormalizedForecast` objects.
- Handle unit conversions (e.g. Fahrenheit ↔ Celsius, mph ↔ m/s), missing fields, and timezone alignment.

## 5. Forecast Aggregation Engine

- Implement the aggregation engine in `backend/aggregation.py`.
- Combine forecasts from all providers using: weighted averages, median computation, and outlier detection.
- Provider weights should be derived from: historical accuracy, regional performance, recency of forecast, and provider reliability.
- Produce a single consensus forecast with a confidence score.

## 6. Historical Accuracy Tracking

- Create a module (`backend/accuracy.py`) that compares past forecasts against observed weather.
- Store per-provider accuracy records: forecast value, actual observed value, and prediction error.
- Feed accuracy data back into the aggregation engine to dynamically update provider weights.

## 7. Machine Learning Module (optional / stretch)

- Add an ML module (`backend/ml/`) that learns provider reliability under specific conditions.
- Possible approaches: ensemble learning, regression models, time-series forecasting.
- The ML model sits on top of the aggregation engine and can override or refine weights.

## 8. Storage Layer

- Set up PostgreSQL integration (e.g. via SQLAlchemy or asyncpg).
- Implement database tables per SPEC: `weather_providers`, `provider_forecasts`, `normalized_forecasts`, `aggregated_forecasts`, `observed_weather`, `provider_accuracy`.
- Add migration tooling (e.g. Alembic).
- Integrate Redis for caching forecasts and rate-limit state.

## 9. Implement API Endpoints

Replace the stub endpoints in `backend/main.py` with real logic:

- **`GET /forecast?location=`** — call the aggregation engine, return consensus forecast with confidence.
- **`GET /providers`** — return the list of registered/enabled providers and their status.
- **`GET /confidence-score?location=`** — return the confidence metric from the latest aggregated forecast.
- **`GET /historical-accuracy?provider=`** — query the accuracy table and return per-provider accuracy history.
- Define proper request validation and response schemas (Pydantic models).

## 10. Infrastructure & Cross-Cutting Concerns

- Add caching and rate limiting middleware.
- Implement fault tolerance: graceful degradation when a provider is down.
- Add structured logging and observability hooks.
- Containerize with Docker.
- Support async data ingestion (background tasks or a message queue like Kafka/Redis streams).
