# Frontend Task Reference

Full task breakdown from `plans/frontend.md`. Refer here for detailed requirements on each work item.

## 1. Location Search Improvements

- Input validation and feedback (empty-location guard, loading spinner).
- Browser geolocation (`navigator.geolocation`) for current-position weather.
- Autocomplete/suggestions for location names (geocoding API or local dataset).

## 2. Forecast Display

- Replace raw `<pre>` JSON dump with structured view.
- Show canonical fields: temperature, humidity, wind speed/direction, precipitation, pressure, cloud cover.
- Forecast horizon display (hourly breakdown, daily summary).
- Confidence score shown prominently.

## 3. Provider Comparison View

- Page/panel calling `GET /providers` listing all providers + status.
- Side-by-side per-provider forecast data.
- Historical accuracy visualization per provider (chart or table) via `GET /historical-accuracy?provider=`.

## 4. Confidence Score Display

- Visual indicator via `GET /confidence-score?location=` (gauge, color-coded badge, progress bar).
- User-facing explanation of what the confidence score means.

## 5. Routing & Page Structure

- React Router for multiple views: forecast search, provider list, accuracy dashboard.
- Shared layout with navigation.

## 6. Styling & Responsiveness

- Replace inline styles with CSS modules, Tailwind, or a component library.
- Mobile-responsive design.

## 7. Error Handling & Edge Cases

- User-friendly messages for network failures, 404s, backend errors.
- Graceful empty states (no providers, no forecast data).

## 8. API Layer Updates

- Add methods to `frontend/src/api.js` for every new backend endpoint.
- All HTTP calls must go through the `api` wrapper.

## 9. Build & Deployment Prep

- Verify `npm run build --prefix frontend` produces working bundle.
- Environment-variable-based API base URL for non-dev environments.
