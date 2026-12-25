import { TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  icon,
  color = "#2563eb",
  change,
}) {
  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <div
          style={{
            ...styles.icon,
            background: `${color}15`,
            color: color,
          }}
        >
          {icon}
        </div>

        {change && (
          <span style={styles.change}>
            <TrendingUp size={14} />
            {change}
          </span>
        )}
      </div>

      <p style={styles.title}>{title}</p>

      <h2 style={styles.value}>{value}</h2>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "22px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icon: {
    width: "46px",
    height: "46px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  change: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    color: "#16a34a",
    fontSize: "12px",
    fontWeight: "600",
  },
  title: {
    color: "#64748b",
    fontSize: "14px",
    marginTop: "18px",
  },
  value: {
    color: "#0f172a",
    fontSize: "25px",
    margin: "8px 0 0",
    fontWeight: "800",
  },
};
