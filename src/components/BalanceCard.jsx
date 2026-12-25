import { Wallet, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function BalanceCard({
  balance = 0,
  currency = "৳",
}) {
  const [showBalance, setShowBalance] = useState(true);

  const formattedBalance = Number(balance).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <div style={styles.label}>
          <Wallet size={20} />
          <span>আমার ওয়ালেট ব্যালেন্স</span>
        </div>

        <button
          type="button"
          onClick={() => setShowBalance(!showBalance)}
          style={styles.eyeButton}
          aria-label="ব্যালেন্স দেখুন বা লুকান"
        >
          {showBalance ? <Eye size={21} /> : <EyeOff size={21} />}
        </button>
      </div>

      <h1 style={styles.balance}>
        {showBalance ? `${currency}${formattedBalance}` : "৳ ••••••"}
      </h1>

      <p style={styles.note}>
        আপনার বর্তমান ওয়ালেট ব্যালেন্স
      </p>
    </div>
  );
}

const styles = {
  card: {
    background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
    color: "#ffffff",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(37,99,235,0.2)",
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "15px",
    fontWeight: "600",
  },
  eyeButton: {
    background: "transparent",
    border: "none",
    color: "#ffffff",
    cursor: "pointer",
  },
  balance: {
    fontSize: "32px",
    fontWeight: "800",
    margin: "25px 0 8px",
  },
  note: {
    fontSize: "13px",
    color: "#dbeafe",
    margin: 0,
  },
};
