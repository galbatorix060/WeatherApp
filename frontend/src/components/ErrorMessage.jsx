const styles = {
  wrapper: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: 8,
    padding: "0.75rem 1rem",
    marginTop: "1rem",
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem",
  },
  icon: {
    flexShrink: 0,
    fontSize: "1.1rem",
    lineHeight: 1.4,
  },
  text: {
    color: "#b91c1c",
    fontSize: "0.9rem",
    lineHeight: 1.4,
  },
};

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div style={styles.wrapper} role="alert">
      <span style={styles.icon}>⚠</span>
      <span style={styles.text}>{message}</span>
    </div>
  );
}
