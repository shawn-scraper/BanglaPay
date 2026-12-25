import { X } from "lucide-react";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}) {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <h2>{title}</h2>

          <button
            type="button"
            onClick={onClose}
            style={styles.closeButton}
            aria-label="বন্ধ করুন"
          >
            <X size={22} />
          </button>
        </div>

        <div style={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: 2000,
  },
  modal: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "500px",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #e2e8f0",
    paddingBottom: "15px",
  },
  closeButton: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#64748b",
  },
  content: {
    paddingTop: "20px",
  },
};
