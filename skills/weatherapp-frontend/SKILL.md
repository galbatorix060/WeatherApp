---
name: weatherapp-frontend
description: >
  Build and extend the WeatherApp React/Vite frontend. Use this skill when implementing
  frontend features: forecast display, provider comparison, confidence visualization,
  routing, styling, error handling, or API integration. Covers the full frontend task list
  from plans/frontend.md.
---

# WeatherApp Frontend Development

## Project Context

- **Stack**: React 18, Vite 5, plain JS (JSX)
- **Entry point**: `frontend/src/main.jsx` → `App.jsx`
- **API wrapper**: `frontend/src/api.js` — all HTTP calls go through here
- **Proxy**: Vite rewrites `/api/*` → `http://localhost:8000` (strips `/api` prefix)
- **Task list**: `plans/frontend.md` (detailed breakdown)

## Dev Commands

```sh
npm install --prefix frontend
npm run dev --prefix frontend              # port 5173
npm run build --prefix frontend            # production build
```

## Architecture Rules

- All HTTP calls go through the `api` wrapper in `frontend/src/api.js`. Never call `fetch` directly from components.
- New backend endpoints must have a corresponding method added to `api.js`.
- The Vite proxy strips `/api` — the backend has no `/api` prefix on its routes.
- Current UI is a single `App.jsx` rendering raw JSON. It needs to be decomposed into proper components.

## Implementation Order

1. **Routing & layout** — add React Router, create shared nav + page shell
2. **Forecast display** — replace raw JSON with structured weather view (temp, humidity, wind, precipitation, pressure, cloud cover, confidence)
3. **Location search improvements** — validation, loading state, geolocation, autocomplete
4. **Provider comparison view** — list providers, side-by-side forecasts, accuracy history
5. **Confidence score display** — visual indicator (gauge/badge/progress bar)
6. **Styling** — replace inline styles with CSS modules, Tailwind, or component library; ensure mobile responsiveness
7. **Error handling & empty states** — user-friendly messages, graceful fallbacks
8. **Build & deployment prep** — env-var-based API URL, verify production bundle

See [references/tasks.md](references/tasks.md) for the full detailed task list.
