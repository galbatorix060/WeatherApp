# Frontend Tasks

Tasks required to build out the frontend per `SPEC.md`. The current state is a minimal React 18 + Vite app with a location search form that displays raw JSON from the `/forecast` endpoint.

---

## 1. Location Search Improvements

- Add input validation and feedback (e.g. empty-location guard, loading spinner while fetching).
- Support geolocation (browser `navigator.geolocation`) so users can fetch weather for their current position.
- Consider adding autocomplete/suggestions for location names (using a geocoding API or a local dataset).

## 2. Forecast Display

- Replace the raw `<pre>` JSON dump with a structured forecast view.
- Display the canonical weather fields: temperature, humidity, wind speed/direction, precipitation, pressure, cloud cover.
- Show the forecast horizon (e.g. hourly breakdown, daily summary).
- Display the confidence score prominently alongside the forecast.

## 3. Provider Comparison View

- Add a page or panel that calls `GET /providers` and lists all registered providers with their status.
- Show per-provider forecast data side-by-side so users can compare sources.
- Call `GET /historical-accuracy?provider=` and visualize each provider's accuracy over time (e.g. a simple chart or table).

## 4. Confidence Score Display

- Call `GET /confidence-score?location=` and present the result as a visual indicator (e.g. a gauge, color-coded badge, or progress bar).
- Explain to the user what the confidence score represents.

## 5. Routing & Page Structure

- Add client-side routing (e.g. React Router) to support multiple views: forecast search, provider list, accuracy dashboard.
- Create a shared layout with navigation between views.

## 6. Styling & Responsiveness

- Replace inline styles with a CSS solution (CSS modules, Tailwind, or a component library).
- Ensure the UI is responsive and usable on mobile devices.

## 7. Error Handling & Edge Cases

- Display user-friendly error messages for network failures, 404s, and backend errors.
- Handle empty states gracefully (e.g. no providers registered, no forecast data available yet).

## 8. API Layer Updates

- As new backend endpoints are implemented, add corresponding methods to `frontend/src/api.js`.
- All HTTP calls must go through the `api` wrapper — never call `fetch` directly from components.

## 9. Build & Deployment Prep

- Verify the production build (`npm run build --prefix frontend`) produces a working bundle.
- Configure environment-variable-based API base URL so the app works outside the Vite dev proxy (e.g. in a deployed environment).
