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
    fontSize: "1.1rem",
    color: "#333",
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
};

export default function ProviderTable({ providers }) {
  const list = Array.isArray(providers) ? providers : [];

  return (
    <div style={styles.card}>
      <h3 style={styles.header}>Provider Contributions</h3>
      {list.length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Provider</th>
              <th style={styles.th}>Weight</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={p.name || p.id || i}>
                <td style={styles.td}>{p.name || p.id || `Provider ${i + 1}`}</td>
                <td style={styles.td}>
                  {p.weight != null ? `${Math.round(p.weight * 100)}%` : "—"}
                </td>
                <td style={styles.td}>{p.status || "unknown"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={styles.empty}>No providers registered.</p>
      )}
    </div>
  );
}
