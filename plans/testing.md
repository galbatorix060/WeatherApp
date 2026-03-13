# Testing Tasks

Tasks required to establish a testing strategy for the WeatherApp. Currently there are no tests in the repository.

---

## 1. Backend Test Setup

- Add `pytest` and `httpx` (for async test client) to `backend/requirements.txt`.
- Create a `backend/tests/` directory with a `conftest.py` providing a shared FastAPI test client fixture.
- Decide on a convention: one test file per module (e.g. `test_forecast.py`, `test_providers.py`, `test_aggregation.py`).

## 2. Backend Unit Tests

- **Data model & normalization**: Test that raw provider responses are correctly transformed into the canonical schema. Cover unit conversions, missing-field defaults, and timezone handling.
- **Provider connectors**: Mock external HTTP calls and verify each connector parses responses correctly and handles errors (rate limits, timeouts, malformed data).
- **Aggregation engine**: Test weighted-average calculation, outlier detection, and confidence-score computation with known inputs.
- **Accuracy tracking**: Test that prediction errors are calculated correctly and that provider weights update as expected.

## 3. Backend Integration Tests

- **API endpoint tests**: Use the FastAPI `TestClient` to hit each endpoint (`/forecast`, `/providers`, `/confidence-score`, `/historical-accuracy`) and verify response schemas and status codes.
- **Database integration**: If using PostgreSQL, set up a test database (or SQLite for fast tests) and verify CRUD operations on all tables.
- **Provider fault tolerance**: Simulate a provider being down and confirm the system degrades gracefully (returns results from remaining providers).

## 4. Frontend Test Setup

- Add a test runner and utilities to the frontend: e.g. Vitest (pairs well with Vite) plus `@testing-library/react` and `@testing-library/jest-dom`.
- Add a `"test"` script to `frontend/package.json`.

## 5. Frontend Unit & Component Tests

- **`api.js` wrapper**: Mock `fetch` and verify each method constructs the correct URL and handles error responses.
- **`App.jsx`**: Test the search form submission, loading state, forecast rendering, and error display.
- **New components** (as they're built): Test forecast display, provider comparison view, confidence indicator, and routing.

## 6. End-to-End (E2E) Tests

- Add an E2E framework (e.g. Playwright or Cypress).
- Write smoke tests that start both backend and frontend, perform a location search, and verify the forecast is displayed.
- Test navigation between views (forecast, providers, accuracy dashboard) once routing is in place.

## 7. CI Integration

- Create a CI pipeline (e.g. GitHub Actions) that runs:
  1. `pytest backend/` — backend unit + integration tests
  2. `npm test --prefix frontend` — frontend unit + component tests
  3. E2E tests (once available)
- Fail the build on any test failure.
