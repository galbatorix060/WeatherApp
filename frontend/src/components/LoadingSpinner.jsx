const spinnerKeyframes = `
@keyframes weather-spin {
  to { transform: rotate(360deg); }
}
`;

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 0",
    gap: "0.75rem",
  },
  spinner: {
    width: 32,
    height: 32,
    border: "3px solid #e0e0e0",
    borderTopColor: "#4f46e5",
    borderRadius: "50%",
    animation: "weather-spin 0.8s linear infinite",
  },
  text: {
    color: "#666",
    fontSize: "0.9rem",
  },
};

export default function LoadingSpinner({ message = "Loading…" }) {
  return (
    <>
      <style>{spinnerKeyframes}</style>
      <div style={styles.wrapper}>
        <div style={styles.spinner} />
        <span style={styles.text}>{message}</span>
      </div>
    </>
  );
}
