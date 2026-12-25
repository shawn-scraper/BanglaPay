import { useState } from "react";
import { Banknote } from "lucide-react";

export default function AmountInput({
  value,
  onChange,
  label = "টাকার পরিমাণ",
  placeholder = "টাকার পরিমাণ লিখুন",
  min = 1,
  max = 100000,
}) {
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const amount = e.target.value;

    if (amount !== "" && !/^\d*\.?\d{0,2}$/.test(amount)) {
      return;
    }

    onChange?.(amount);

    if (amount !== "" && Number(amount) < min) {
      setError(`সর্বনিম্ন পরিমাণ ৳${min}`);
    } else if (Number(amount) > max) {
      setError(`সর্বোচ্চ পরিমাণ ৳${max}`);
    } else {
      setError("");
    }
  };

  return (
    <div style={styles.container}>
      <label style={styles.label}>{label}</label>

      <div style={styles.inputWrapper}>
        <Banknote size={20} color="#2563eb" />

        <span style={styles.currency}>৳</span>

        <input
          type="number"
          min={min}
          max={max}
          step="0.01"
          value={value ?? ""}
          onChange={handleChange}
          placeholder={placeholder}
          style={styles.input}
        />
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <p style={styles.hint}>
        সর্বনিম্ন ৳{min} এবং সর্বোচ্চ ৳{max}
      </p>
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    marginBottom: "18px",
  },
  label: {
    display: "block",
    color: "#1e293b",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "9px",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "13px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    background: "#ffffff",
  },
  currency: {
    color: "#2563eb",
    fontWeight: "700",
  },
  input: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "16px",
    color: "#1e293b",
    background: "transparent",
  },
  error: {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "7px",
  },
  hint: {
    color: "#64748b",
    fontSize: "12px",
    marginTop: "7px",
  },
};
