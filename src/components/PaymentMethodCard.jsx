import { CreditCard, ChevronRight } from "lucide-react";

export default function PaymentMethodCard({
  name,
  number,
  logo,
  onClick,
  color = "#2563eb",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={styles.card}
    >
      <div
        style={{
          ...styles.logo,
          background: `${color}15`,
          color: color,
        }}
      >
        {logo || <CreditCard size={25} />}
      </div>

      <div style={styles.details}>
        <strong>{name}</strong>
        <span>{number}</span>
      </div>

      <ChevronRight size={21} color="#64748b" />
    </button>
  );
}

const styles = {
  card: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    cursor: "pointer",
    textAlign: "left",
  },
  logo: {
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
  },
  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    color: "#1e293b",
    fontSize: "14px",
  },
};
