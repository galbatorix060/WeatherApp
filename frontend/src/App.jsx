import { useState } from "react";
import { api } from "./api";

export default function App() {
  const [location, setLocation] = useState("");
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    setError(null);
    try {
      const data = await api.getForecast(location);
      setForecast(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>WeatherApp</h1>
      <form onSubmit={handleSearch} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="text"
          placeholder="Enter location…"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Search
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {forecast && (
        <pre style={{ background: "#f4f4f4", padding: "1rem", marginTop: "1rem" }}>
          {JSON.stringify(forecast, null, 2)}
        </pre>
      )}
    </main>
  );
}
