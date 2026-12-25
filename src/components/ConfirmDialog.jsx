import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  isOpen,
  title = "আপনি কি নিশ্চিত?",
  message = "আপনি কি এই কাজটি করতে চান?",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.dialog}>
        <div style={styles.icon}>
          <AlertTriangle size={30} />
        </div>

        <h2 style={styles.title}>{title}</h2>

        <p style={styles.message}>{message}</p>

        <div style={styles.actions}>
          <button
            type="button"
            onClick={onCancel}
            style={styles.cancel}
          >
            বাতিল
          </button>

          <button
            type="button"
            onClick={onConfirm}
            style={styles.confirm}
          >
            নিশ্চিত করুন
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.65)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: 3000,
  },
  dialog: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "14px",
    padding: "28px",
    textAlign: "center",
  },
  icon: {
    color: "#f59e0b",
    marginBottom: "15px",
  },
  title: {
    color: "#1e293b",
    fontSize: "21px",
  },
  message: {
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.6,
  },
  actions: {
    display: "flex",
    gap: "12px",
    marginTop: "25px",
  },
  cancel: {
    flex: 1,
    padding: "12px",
    border: "1px solid #cbd5e1",
    background: "#ffffff",
    borderRadius: "8px",
    cursor: "pointer",
  },
  confirm: {
    flex: 1,
    padding: "12px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
