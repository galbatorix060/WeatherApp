---
name: weatherapp-testing
description: >
  Set up and write tests for the WeatherApp project. Use this skill when creating or running
  backend tests (pytest, FastAPI TestClient), frontend tests (Vitest, Testing Library),
  end-to-end tests (Playwright/Cypress), or configuring CI pipelines. Covers the full testing
  task list from plans/testing.md.
---

# WeatherApp Testing

## Project Context

- **Backend tests**: pytest + httpx (for async FastAPI test client)
- **Frontend tests**: Vitest + @testing-library/react (recommended)
- **E2E tests**: Playwright or Cypress
- **Current state**: No tests exist yet
- **Task list**: `plans/testing.md` (detailed breakdown)

## Commands

```sh
# Backend
python3 -m venv backend/venv
source backend/venv/bin/activate
pip install -r backend/requirements.txt    # includes pytest, httpx
pytest backend/tests/test_<name>.py -v     # single test file
pytest backend/                            # all backend tests

# Frontend (after test setup)
npm test --prefix frontend                 # all frontend tests

# E2E (after setup)
npx playwright test                        # or cypress equivalent
```

## Backend Test Conventions

- Tests live in `backend/tests/`.
- `conftest.py` provides a shared FastAPI `TestClient` fixture.
- One test file per module: `test_forecast.py`, `test_providers.py`, `test_aggregation.py`, etc.
- Mock external HTTP calls in provider connector tests — never hit real APIs.
- For database tests, use SQLite in-memory or a dedicated test PostgreSQL DB.

## Frontend Test Conventions

- Use Vitest (pairs with Vite) + `@testing-library/react` + `@testing-library/jest-dom`.
- Add a `"test"` script to `frontend/package.json`.
- Mock `fetch` in `api.js` tests — verify URL construction and error handling.
- Test components with Testing Library: form submission, loading states, rendered output, error display.

## Implementation Order

1. **Backend test setup** — add pytest/httpx to requirements, create `backend/tests/conftest.py`
2. **Backend unit tests** — data model, normalization, provider connectors, aggregation, accuracy
3. **Backend integration tests** — API endpoints via TestClient, DB operations, fault tolerance
4. **Frontend test setup** — install Vitest + Testing Library, add test script
5. **Frontend component tests** — `api.js`, `App.jsx`, new components as built
6. **E2E tests** — smoke tests across both services
7. **CI pipeline** — GitHub Actions running all test suites

See [references/tasks.md](references/tasks.md) for the full detailed task list.
