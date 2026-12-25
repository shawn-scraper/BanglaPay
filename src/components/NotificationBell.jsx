import { useState } from "react";
import { Bell, Check } from "lucide-react";

export default function NotificationBell({
  notifications = [],
}) {
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <div style={styles.wrapper}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={styles.button}
        aria-label="নোটিফিকেশন দেখুন"
      >
        <Bell size={23} />

        {unreadCount > 0 && (
          <span style={styles.count}>
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div style={styles.dropdown}>
          <h3 style={styles.heading}>নোটিফিকেশন</h3>

          {notifications.length === 0 ? (
            <p style={styles.empty}>
              কোনো নোটিফিকেশন নেই।
            </p>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                style={styles.item}
              >
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>
                  <small>{item.date}</small>
                </div>

                {item.read && (
                  <Check size={17} color="#16a34a" />
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    position: "relative",
  },
  button: {
    position: "relative",
    background: "#eff6ff",
    color: "#2563eb",
    border: "none",
    padding: "11px",
    borderRadius: "10px",
    cursor: "pointer",
  },
  count: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "#ef4444",
    color: "#ffffff",
    fontSize: "10px",
    padding: "3px 6px",
    borderRadius: "20px",
  },
  dropdown: {
    position: "absolute",
    top: "50px",
    right: 0,
    width: "290px",
    maxWidth: "85vw",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
    zIndex: 1000,
  },
  heading: {
    fontSize: "17px",
    color: "#1e293b",
    marginTop: 0,
  },
  empty: {
    color: "#64748b",
    textAlign: "center",
    padding: "15px 0",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    padding: "12px 0",
    borderTop: "1px solid #e2e8f0",
    color: "#334155",
    fontSize: "13px",
  },
};
