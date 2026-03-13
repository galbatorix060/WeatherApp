import { useState } from "react";
import { api } from "../api";

const styles = {
  section: {
    marginTop: "2.5rem",
    borderTop: "1px solid #e0e0e0",
    paddingTop: "1.5rem",
  },
  header: {
    margin: "0 0 0.5rem",
    fontSize: "1.25rem",
    color: "#333",
  },
  description: {
    color: "#666",
    fontSize: "0.9rem",
    marginBottom: "1rem",
  },
  controls: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1rem",
  },
  input: {
    flex: 1,
    padding: "0.5rem",
    border: "1px solid #ccc",
    borderRadius: 6,
    fontSize: "0.9rem",
  },
  button: {
    padding: "0.5rem 1rem",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: 500,
  },
  card: {
    background: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 12,
    padding: "1.5rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.9rem",
  },
  th: {
    textAlign: "left",
    padding: "0.5rem 0.75rem",
    borderBottom: "2px solid #e0e0e0",
    color: "#555",
    fontWeight: 600,
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  td: {
    padding: "0.5rem 0.75rem",
    borderBottom: "1px solid #f0f0f0",
    color: "#333",
  },
  empty: {
    color: "#999",
    fontStyle: "italic",
    textAlign: "center",
    padding: "2rem 0",
  },
  error: {
    background: "#fef2f2",
    color: "#b91c1c",
    padding: "0.75rem 1rem",
    borderRadius: 8,
    fontSize: "0.9rem",
  },
  loading: {
    textAlign: "center",
    color: "#666",
    padding: "1.5rem 0",
  },
};

export default function HistoricalAccuracy() {
  const [provider, setProvider] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleFetch() {
    setError(null);
    setLoading(true);
    try {
      const result = await api.getHistoricalAccuracy(provider || undefined);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const accuracy = data?.accuracy ?? [];

  return (
    <section style={styles.section}>
      <h2 style={styles.header}>Historical Accuracy</h2>
      <p style={styles.description}>
        View per-provider prediction accuracy over time.
      </p>

      <div style={styles.controls}>
        <input
          style={styles.input}
          type="text"
          placeholder="Filter by provider (optional)…"
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
        />
        <button style={styles.button} onClick={handleFetch}>
          Load
        </button>
      </div>

      {loading && <p style={styles.loading}>Loading accuracy data…</p>}

      {error && <p style={styles.error}>{error}</p>}

      {data && !loading && (
        <div style={styles.card}>
          {accuracy.length > 0 ? (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Provider</th>
                  <th style={styles.th}>Forecast</th>
                  <th style={styles.th}>Observed</th>
                  <th style={styles.th}>Error</th>
                  <th style={styles.th}>Date</th>
                </tr>
              </thead>
              <tbody>
                {accuracy.map((row, i) => (
                  <tr key={i}>
                    <td style={styles.td}>{row.provider || data.provider || "—"}</td>
                    <td style={styles.td}>{row.forecast_value ?? "—"}</td>
                    <td style={styles.td}>{row.observed_value ?? "—"}</td>
                    <td style={styles.td}>{row.prediction_error ?? "—"}</td>
                    <td style={styles.td}>{row.date || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={styles.empty}>
              No accuracy records available{data.provider ? ` for "${data.provider}"` : ""}.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
