
export default function TransactionDetails({
  transaction = null,
}) {
  if (!transaction) {
    return (
      <div style={styles.empty}>
        কোনো Transaction নির্বাচন করা হয়নি।
      </div>
    );
  }

  const statusColors = {
    success: "#16a34a",
    pending: "#d97706",
    failed: "#dc2626",
  };

  const statusLabels = {
    success: "সফল",
    pending: "পেন্ডিং",
    failed: "ব্যর্থ",
  };

  const details = [
    ["Transaction ID", transaction.id || "N/A"],
    ["ধরন", transaction.type || "N/A"],
    [
      "পরিমাণ",
      `৳${Number(transaction.amount || 0).toLocaleString("en-BD")}`,
    ],
    ["তারিখ", transaction.date || "N/A"],
    ["বিবরণ", transaction.description || "N/A"],
  ];

  const status = transaction.status || "pending";

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Transaction Details</h2>

      {details.map(([label, value]) => (
        <div key={label} style={styles.row}>
          <span style={styles.label}>{label}</span>
          <strong style={styles.value}>{value}</strong>
        </div>
      ))}

      <div style={styles.row}>
        <span style={styles.label}>স্ট্যাটাস</span>

        <strong
          style={{
            ...styles.status,
            color: statusColors[status] || "#64748b",
          }}
        >
          {statusLabels[status] || status}
        </strong>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "20px",
    width: "100%",
    boxSizing: "border-box",
  },
  heading: {
    fontSize: "19px",
    color: "#1e293b",
    marginTop: 0,
    marginBottom: "18px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
    padding: "13px 0",
    borderTop: "1px solid #f1f5f9",
    flexWrap: "wrap",
  },
  label: {
    color: "#64748b",
    fontSize: "13px",
  },
  value: {
    color: "#334155",
    fontSize: "13px",
    textAlign: "right",
    overflowWrap: "anywhere",
  },
  status: {
    fontSize: "13px",
  },
  empty: {
    padding: "25px",
    textAlign: "center",
    color: "#64748b",
    background: "#f8fafc",
    borderRadius: "12px",
  },
};
