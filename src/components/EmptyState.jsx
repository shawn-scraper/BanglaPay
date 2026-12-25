import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "কোনো তথ্য পাওয়া যায়নি",
  message = "এখানে দেখানোর মতো কোনো তথ্য নেই।",
  action,
}) {
  return (
    <div style={styles.container}>
      <div style={styles.icon}>
        <Inbox size={42} />
      </div>

      <h3 style={styles.title}>{title}</h3>

      <p style={styles.message}>{message}</p>

      {action && (
        <div style={styles.action}>
          {action}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "250px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "30px 20px",
    gap: "12px",
  },
  icon: {
    width: "75px",
    height: "75px",
    borderRadius: "50%",
    background: "#eff6ff",
    color: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#1e293b",
    fontSize: "20px",
    margin: 0,
  },
  message: {
    color: "#64748b",
    fontSize: "14px",
    margin: 0,
  },
  action: {
    marginTop: "10px",
  },
};
