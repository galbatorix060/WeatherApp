# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Weather Aggregation & Prediction System — collects forecasts from multiple weather sources and produces a consensus prediction with confidence metrics. See `SPEC.md` for the full technical specification.

The project is in early stage: backend endpoints are stubs and the frontend renders raw JSON. The spec describes the target architecture (provider plugins, aggregation engine, ML module, scraping subsystem, database layer, etc.) but none of these are implemented yet.

## Development Commands

### Backend (Python / FastAPI)

```sh
# Create & activate a virtual environment (from repo root)
python3 -m venv backend/venv
source backend/venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Run the dev server (port 8000)
uvicorn backend.main:app --reload

# Run a single test file (once tests exist)
pytest backend/tests/test_<name>.py -v

# Run all backend tests
pytest backend/
```

### Frontend (React 18 / Vite)

```sh
# Install dependencies
npm install --prefix frontend

# Start the dev server (port 5173)
npm run dev --prefix frontend

# Production build
npm run build --prefix frontend
```

## Architecture

### Two-Service Setup

- **Backend** (`backend/`): FastAPI app serving REST endpoints at `localhost:8000`.
- **Frontend** (`frontend/`): React SPA bundled with Vite at `localhost:5173`.

### API Proxy

The Vite dev server proxies all `/api/*` requests to the FastAPI backend and strips the `/api` prefix. For example, the frontend calls `/api/forecast?location=…` which Vite rewrites to `http://localhost:8000/forecast?location=…`.

The backend also has CORS configured to allow `http://localhost:5173`.

All frontend HTTP calls go through the thin `api` wrapper in `frontend/src/api.js` — new endpoints should be added there.

### REST Endpoints (all currently stubs)

- `GET /forecast?location=` — aggregated forecast
- `GET /providers` — registered provider list
- `GET /confidence-score?location=` — confidence from aggregated forecasts
- `GET /historical-accuracy?provider=` — per-provider accuracy history

### Planned Architecture (from SPEC.md)

The spec calls for a layered design that does not yet exist in code:

1. **Data Collection Layer** — pluggable provider connectors + web scraping services
2. **Normalization Layer** — transforms heterogeneous responses into a canonical weather schema (temperature, humidity, wind, precipitation, pressure, cloud cover, etc.)
3. **Aggregation / Prediction Engine** — weighted averages, outlier detection, provider reliability scoring, optional ML ensemble
4. **Storage Layer** — PostgreSQL + time-series storage; tables for providers, forecasts, observed weather, accuracy tracking
5. **Public API** — the existing FastAPI endpoints
6. **Frontend Interface** — the existing React app

When implementing new layers, keep each concern in its own module under `backend/` and expose it to the FastAPI app via dependency injection or service imports.
