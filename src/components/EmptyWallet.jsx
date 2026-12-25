import { Wallet, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyWallet() {
  return (
    <div style={styles.container}>
      <div style={styles.icon}>
        <Wallet size={42} />
      </div>

      <h2 style={styles.title}>
        আপনার ওয়ালেট খালি
      </h2>

      <p style={styles.message}>
        আপনার ওয়ালেটে এখনো কোনো টাকা নেই।
        Deposit করে আপনার ওয়ালেট ব্যবহার শুরু করুন।
      </p>

      <Link to="/deposit" style={styles.button}>
        <PlusCircle size={18} />
        টাকা Deposit করুন
      </Link>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "280px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "30px 20px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
  },
  icon: {
    width: "80px",
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#eff6ff",
    color: "#2563eb",
  },
  title: {
    fontSize: "21px",
    color: "#1e293b",
    marginTop: "18px",
  },
  message: {
    fontSize: "14px",
    color: "#64748b",
    lineHeight: 1.7,
    maxWidth: "320px",
  },
  button: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "15px",
    padding: "12px 20px",
    background: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "9px",
    fontWeight: "600",
  },
};
