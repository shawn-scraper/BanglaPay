
import { CheckCircle } from "lucide-react";

export default function TransactionReceipt({
  transaction = null,
}) {
  if (!transaction) {
    return null;
  }

  const amount = Number(transaction.amount || 0);

  const formatMoney = (value) =>
    `৳${Number(value).toLocaleString("en-BD")}`;

  return (
    <div style={styles.receipt}>
      <div style={styles.successIcon}>
        <CheckCircle size={48} color="#16a34a" />
      </div>

      <h2 style={styles.heading}>লেনদেন সফল হয়েছে!</h2>

      <p style={styles.subtitle}>
        আপনার Transaction সম্পন্ন হয়েছে।
      </p>

      <h1 style={styles.amount}>
        {formatMoney(amount)}
      </h1>

      <div style={styles.divider} />

      <div style={styles.row}>
        <span>Transaction ID</span>
        <strong>{transaction.id || "N/A"}</strong>
      </div>

      <div style={styles.row}>
        <span>লেনদেনের ধরন</span>
        <strong>{transaction.type || "N/A"}</strong>
      </div>

      <div style={styles.row}>
        <span>তারিখ</span>
        <strong>{transaction.date || "N/A"}</strong>
      </div>

      <div style={styles.row}>
        <span>স্ট্যাটাস</span>
        <strong style={styles.status}>
          {transaction.status || "N/A"}
        </strong>
      </div>

      <button
        type="button"
        style={styles.printButton}
        onClick={() => window.print()}
      >
        Receipt Print করুন
      </button>
    </div>
  );
}

const styles = {
  receipt: {
    maxWidth: "420px",
    margin: "20px auto",
    padding: "25px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
    textAlign: "center",
    boxSizing: "border-box",
  },
  successIcon: {
    marginBottom: "12px",
  },
  heading: {
    color: "#16a34a",
    fontSize: "21px",
    margin: "8px 0",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "13px",
  },
  amount: {
    color: "#1e293b",
    fontSize: "32px",
    margin: "20px 0",
  },
  divider: {
    borderTop: "1px dashed #cbd5e1",
    margin: "20px 0",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    padding: "12px 0",
    borderBottom: "1px solid #f1f5f9",
    fontSize: "12px",
    color: "#64748b",
    textAlign: "left",
    overflowWrap: "anywhere",
  },
  status: {
    color: "#16a34a",
  },
  printButton: {
    width: "100%",
    marginTop: "22px",
    padding: "12px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "9px",
    fontSize: "14px",
    cursor: "pointer",
  },
};
