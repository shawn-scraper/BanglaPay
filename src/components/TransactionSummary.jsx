
export default function TransactionSummary({
  totalTransactions = 0,
  totalSent = 0,
  totalReceived = 0,
}) {
  const formatMoney = (amount) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  const summaries = [
    {
      title: "মোট লেনদেন",
      value: Number(totalTransactions).toLocaleString("en-BD"),
      color: "#2563eb",
      background: "#eff6ff",
    },
    {
      title: "মোট পাঠিয়েছেন",
      value: formatMoney(totalSent),
      color: "#dc2626",
      background: "#fef2f2",
    },
    {
      title: "মোট পেয়েছেন",
      value: formatMoney(totalReceived),
      color: "#16a34a",
      background: "#f0fdf4",
    },
  ];

  return (
    <div style={styles.container}>
      {summaries.map((item) => (
        <div
          key={item.title}
          style={{
            ...styles.card,
            background: item.background,
          }}
        >
          <p style={styles.title}>{item.title}</p>

          <h2
            style={{
              ...styles.value,
              color: item.color,
            }}
          >
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "12px",
    margin: "20px 0",
  },
  card: {
    padding: "18px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
  },
  title: {
    color: "#64748b",
    fontSize: "13px",
    margin: "0 0 10px",
  },
  value: {
    fontSize: "22px",
    margin: 0,
    overflowWrap: "anywhere",
  },
};
