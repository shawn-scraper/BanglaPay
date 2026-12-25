export default function Badge({
  children,
  type = "info",
}) {
  const colors = {
    success: {
      background: "#dcfce7",
      color: "#166534",
    },
    pending: {
      background: "#fef3c7",
      color: "#92400e",
    },
    error: {
      background: "#fee2e2",
      color: "#991b1b",
    },
    info: {
      background: "#dbeafe",
      color: "#1e40af",
    },
  };

  const selectedColor = colors[type] || colors.info;

  return (
    <span
      style={{
        ...styles.badge,
        background: selectedColor.background,
        color: selectedColor.color,
      }}
    >
      {children}
    </span>
  );
}

const styles = {
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "5px 11px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    whiteSpace: "nowrap",
  },
};
