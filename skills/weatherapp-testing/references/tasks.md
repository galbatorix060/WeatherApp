# Testing Task Reference

Full task breakdown from `plans/testing.md`. Refer here for detailed requirements on each work item.

## 1. Backend Test Setup

- Add `pytest` and `httpx` to `backend/requirements.txt`.
- Create `backend/tests/` with `conftest.py` providing a shared FastAPI `TestClient` fixture.
- Convention: one test file per module (`test_forecast.py`, `test_providers.py`, `test_aggregation.py`).

## 2. Backend Unit Tests

- **Data model & normalization**: Canonical schema transformation, unit conversions, missing-field defaults, timezone handling.
- **Provider connectors**: Mock HTTP calls, verify response parsing, error handling (rate limits, timeouts, malformed data).
- **Aggregation engine**: Weighted-average calculation, outlier detection, confidence-score computation with known inputs.
- **Accuracy tracking**: Prediction error calculation, provider weight updates.

## 3. Backend Integration Tests

- **API endpoints**: FastAPI `TestClient` hitting `/forecast`, `/providers`, `/confidence-score`, `/historical-accuracy` — verify schemas and status codes.
- **Database**: Test DB (SQLite or dedicated PostgreSQL) — verify CRUD on all tables.
- **Fault tolerance**: Simulate provider downtime, confirm graceful degradation.

## 4. Frontend Test Setup

- Install Vitest + `@testing-library/react` + `@testing-library/jest-dom`.
- Add `"test"` script to `frontend/package.json`.

## 5. Frontend Unit & Component Tests

- **`api.js`**: Mock `fetch`, verify URL construction and error responses.
- **`App.jsx`**: Search form submission, loading state, forecast rendering, error display.
- **New components**: Forecast display, provider comparison, confidence indicator, routing.

## 6. End-to-End Tests

- Playwright or Cypress.
- Smoke tests: start both services, search a location, verify forecast displayed.
- Navigation tests across views once routing exists.

## 7. CI Integration

- GitHub Actions pipeline:
  1. `pytest backend/`
  2. `npm test --prefix frontend`
  3. E2E tests (once available)
- Fail on any test failure.
