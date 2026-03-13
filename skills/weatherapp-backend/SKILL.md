---
name: weatherapp-backend
description: >
  Build and extend the WeatherApp Python/FastAPI backend. Use this skill when implementing
  backend features: provider connectors, data normalization, forecast aggregation, accuracy
  tracking, storage layer, API endpoints, scraping, or ML modules. Covers the full backend
  task list from plans/backend.md.
---

# WeatherApp Backend Development

## Project Context

- **Stack**: Python, FastAPI, uvicorn
- **Entry point**: `backend/main.py` — FastAPI app with four stub endpoints
- **Deps**: `backend/requirements.txt`
- **Spec**: `SPEC.md` (full system design)
- **Task list**: `plans/backend.md` (detailed breakdown)

## Dev Commands

```sh
python3 -m venv backend/venv
source backend/venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload          # port 8000
pytest backend/tests/test_<name>.py -v     # single test
pytest backend/                            # all tests
```

## Architecture Rules

- Keep each concern in its own module under `backend/` (e.g. `providers/`, `scraping/`, `aggregation.py`, `normalization.py`, `accuracy.py`, `ml/`, `models.py`).
- Expose modules to the FastAPI app via service imports or dependency injection.
- All weather data must flow through the canonical Pydantic schema defined in `backend/models.py`.
- Provider connectors implement a shared abstract base class (`backend/providers/base.py`).
- Scraping pipelines output the same canonical schema so they're interchangeable with API connectors.
- The frontend proxies `/api/*` to port 8000, stripping the `/api` prefix — backend routes have no `/api` prefix.
- CORS is configured for `http://localhost:5173`.

## Implementation Order

Follow this sequence — each layer builds on the previous:

1. **Canonical data model** (`backend/models.py`) — Pydantic models for `NormalizedForecast` and response schemas
2. **Provider base class + registry** (`backend/providers/`)
3. **First two API connectors** (e.g. OpenWeatherMap, WeatherAPI)
4. **Normalization service** (`backend/normalization.py`)
5. **Aggregation engine** (`backend/aggregation.py`) — weighted averages, outlier detection, confidence score
6. **Wire up API endpoints** — replace stubs in `main.py`
7. **Storage layer** — PostgreSQL via SQLAlchemy/asyncpg, Alembic migrations, Redis cache
8. **Accuracy tracking** (`backend/accuracy.py`) — feeds back into aggregation weights
9. **Scraping subsystem** (`backend/scraping/`) — Playwright or Scrapy
10. **ML module** (`backend/ml/`) — optional stretch goal

See [references/tasks.md](references/tasks.md) for the full detailed task list.
