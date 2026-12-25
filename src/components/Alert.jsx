import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

export default function Alert({
  type = "info",
  message,
  onClose,
}) {
  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    info: <Info size={20} />,
  };

  const colors = {
    success: {
      background: "#dcfce7",
      color: "#166534",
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
    <div
      style={{
        ...styles.alert,
        background: selectedColor.background,
        color: selectedColor.color,
      }}
      role="alert"
    >
      <div style={styles.message}>
        {icons[type] || icons.info}
        <span>{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          style={{ ...styles.close, color: selectedColor.color }}
          aria-label="বন্ধ করুন"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

const styles = {
  alert: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "14px 16px",
    borderRadius: "9px",
    margin: "12px 0",
    fontSize: "14px",
    fontWeight: "500",
  },
  message: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  close: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
};
