import {
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function TransactionItem({
  title,
  amount,
  type = "deposit",
  status = "completed",
  date,
}) {
  const isDeposit = type === "deposit";

  const statusConfig = {
    completed: {
      label: "সম্পন্ন",
      color: "#16a34a",
      icon: <CheckCircle size={14} />,
    },
    pending: {
      label: "অপেক্ষমাণ",
      color: "#d97706",
      icon: <Clock size={14} />,
    },
    rejected: {
      label: "বাতিল",
      color: "#dc2626",
      icon: <XCircle size={14} />,
    },
  };

  const currentStatus = statusConfig[status] || statusConfig.pending;

  return (
    <div style={styles.item}>
      <div
        style={{
          ...styles.icon,
          background: isDeposit ? "#dcfce7" : "#fee2e2",
          color: isDeposit ? "#16a34a" : "#dc2626",
        }}
      >
        {isDeposit ? (
          <ArrowDownLeft size={22} />
        ) : (
          <ArrowUpRight size={22} />
        )}
      </div>

      <div style={styles.details}>
        <strong>{title}</strong>
        <span>{date}</span>
      </div>

      <div style={styles.right}>
        <strong
          style={{
            color: isDeposit ? "#16a34a" : "#dc2626",
          }}
        >
          {isDeposit ? "+" : "-"}৳
          {Number(amount || 0).toLocaleString("en-BD")}
        </strong>

        <span
          style={{
            ...styles.status,
            color: currentStatus.color,
          }}
        >
          {currentStatus.icon}
          {currentStatus.label}
        </span>
      </div>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    borderBottom: "1px solid #e2e8f0",
    background: "#ffffff",
  },
  icon: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: 1,
    color: "#1e293b",
    fontSize: "14px",
  },
  right: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "6px",
    fontSize: "14px",
  },
  status: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "11px",
    fontWeight: "600",
  },
};
