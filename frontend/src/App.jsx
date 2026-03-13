import { useState } from "react";
import { api } from "./api";
import WeatherCard from "./components/WeatherCard";
import ConfidenceBadge from "./components/ConfidenceBadge";
import ProviderTable from "./components/ProviderTable";
import HistoricalAccuracy from "./components/HistoricalAccuracy";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

const pageStyles = {
  main: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    maxWidth: 680,
    margin: "0 auto",
    padding: "2rem 1rem 4rem",
    background: "#f9fafb",
    minHeight: "100vh",
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#1e293b",
    margin: "0 0 1.25rem",
  },
  form: {
    display: "flex",
    gap: "0.5rem",
  },
  input: {
    flex: 1,
    padding: "0.6rem 0.75rem",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    padding: "0.6rem 1.25rem",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: "1rem",
    fontWeight: 500,
    cursor: "pointer",
  },
};

export default function App() {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [forecastData, setForecastData] = useState(null);
  const [confidenceScore, setConfidenceScore] = useState(null);
  const [providers, setProviders] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    const query = location.trim();
    if (!query) return;

    setError(null);
    setLoading(true);
    setForecastData(null);
    setConfidenceScore(null);
    setProviders(null);

    try {
      const [forecast, confidence, providerList] = await Promise.all([
        api.getForecast(query),
        api.getConfidenceScore(query).catch(() => null),
        api.getProviders().catch(() => null),
      ]);

      setForecastData(forecast);
      setConfidenceScore(confidence?.confidence_score ?? null);
      setProviders(providerList?.providers ?? null);
    } catch (err) {
      setError(err.message || "Failed to fetch forecast. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={pageStyles.main}>
      <h1 style={pageStyles.title}>WeatherApp</h1>

      <form onSubmit={handleSearch} style={pageStyles.form}>
        <input
          type="text"
          placeholder="Enter location…"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={pageStyles.input}
          disabled={loading}
        />
        <button type="submit" style={pageStyles.button} disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      <ErrorMessage message={error} />

      {loading && <LoadingSpinner message="Fetching weather data…" />}

      {forecastData && !loading && (
        <>
          <WeatherCard
            location={forecastData.location}
            forecast={forecastData.forecast}
          />
          <ConfidenceBadge score={confidenceScore} />
          <ProviderTable providers={providers} />
        </>
      )}

      <HistoricalAccuracy />
    </main>
  );
}
