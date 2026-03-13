// All requests are proxied through Vite to http://localhost:8000
const BASE = "/api";

async function request(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getForecast: (location) =>
    request(`/forecast?location=${encodeURIComponent(location)}`),

  getProviders: () => request("/providers"),

  getConfidenceScore: (location) =>
    request(`/confidence-score?location=${encodeURIComponent(location)}`),

  getHistoricalAccuracy: (provider) =>
    request(`/historical-accuracy${provider ? `?provider=${encodeURIComponent(provider)}` : ""}`),
};
