const styles = {
  card: {
    background: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 12,
    padding: "1.5rem",
    marginTop: "1rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  header: {
    margin: "0 0 1rem",
    fontSize: "1.25rem",
    color: "#333",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: "1rem",
  },
  metric: {
    background: "#f7f9fc",
    borderRadius: 8,
    padding: "0.75rem",
    textAlign: "center",
  },
  metricLabel: {
    fontSize: "0.75rem",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "0.25rem",
  },
  metricValue: {
    fontSize: "1.5rem",
    fontWeight: 600,
    color: "#222",
  },
  metricUnit: {
    fontSize: "0.8rem",
    color: "#666",
    marginLeft: 2,
  },
  empty: {
    color: "#999",
    fontStyle: "italic",
    textAlign: "center",
    padding: "2rem 0",
  },
};

function Metric({ label, value, unit }) {
  return (
    <div style={styles.metric}>
      <div style={styles.metricLabel}>{label}</div>
      <div style={styles.metricValue}>
        {value != null ? value : "—"}
        {value != null && unit && <span style={styles.metricUnit}>{unit}</span>}
      </div>
    </div>
  );
}

export default function WeatherCard({ location, forecast }) {
  // forecast may be an array of forecast entries or a single object
  const entry = Array.isArray(forecast) ? forecast[0] : forecast;

  const hasData = entry && typeof entry === "object" && Object.keys(entry).length > 0;

  return (
    <div style={styles.card}>
      <h2 style={styles.header}>
        Forecast for {location}
      </h2>
      {hasData ? (
        <div style={styles.grid}>
          <Metric label="Temperature" value={entry.temperature} unit="°C" />
          <Metric label="Humidity" value={entry.humidity} unit="%" />
          <Metric label="Wind Speed" value={entry.wind_speed} unit="m/s" />
          <Metric label="Precipitation" value={entry.precipitation} unit="mm" />
          <Metric label="Pressure" value={entry.pressure} unit="hPa" />
          <Metric label="Cloud Cover" value={entry.cloud_coverage ?? entry.cloud_cover} unit="%" />
        </div>
      ) : (
        <p style={styles.empty}>
          No forecast data available yet. Providers have not been configured.
        </p>
      )}
    </div>
  );
}
