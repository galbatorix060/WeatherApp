function getColor(score) {
  if (score >= 0.75) return "#22c55e";
  if (score >= 0.5) return "#eab308";
  if (score >= 0.25) return "#f97316";
  return "#ef4444";
}

function getLabel(score) {
  if (score >= 0.75) return "High";
  if (score >= 0.5) return "Moderate";
  if (score >= 0.25) return "Low";
  return "Very Low";
}

const styles = {
  wrapper: {
    background: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 12,
    padding: "1.25rem 1.5rem",
    marginTop: "1rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  label: {
    fontSize: "0.85rem",
    color: "#666",
    whiteSpace: "nowrap",
  },
  barOuter: {
    flex: 1,
    height: 12,
    background: "#eee",
    borderRadius: 6,
    overflow: "hidden",
  },
  badge: {
    fontWeight: 700,
    fontSize: "0.9rem",
    padding: "0.25rem 0.6rem",
    borderRadius: 6,
    color: "#fff",
    whiteSpace: "nowrap",
  },
  empty: {
    color: "#999",
    fontStyle: "italic",
    flex: 1,
  },
};

export default function ConfidenceBadge({ score }) {
  const hasScore = score != null && typeof score === "number";

  return (
    <div style={styles.wrapper}>
      <span style={styles.label}>Confidence</span>
      {hasScore ? (
        <>
          <div style={styles.barOuter}>
            <div
              style={{
                width: `${Math.round(score * 100)}%`,
                height: "100%",
                background: getColor(score),
                borderRadius: 6,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <span
            style={{ ...styles.badge, background: getColor(score) }}
          >
            {Math.round(score * 100)}% — {getLabel(score)}
          </span>
        </>
      ) : (
        <span style={styles.empty}>Not available</span>
      )}
    </div>
  );
}
