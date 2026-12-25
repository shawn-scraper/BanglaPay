
const filters = [
  { label: "সব", value: "all" },
  { label: "সফল", value: "success" },
  { label: "পেন্ডিং", value: "pending" },
  { label: "ব্যর্থ", value: "failed" },
];

export default function TransactionFilter({
  activeFilter = "all",
  onFilterChange = () => {},
}) {
  return (
    <div style={styles.container}>
      {filters.map((filter) => {
        const active = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            style={{
              ...styles.button,
              ...(active ? styles.active : {}),
            }}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    margin: "15px 0",
  },
  button: {
    padding: "9px 16px",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    background: "#ffffff",
    color: "#475569",
    fontSize: "13px",
    cursor: "pointer",
  },
  active: {
    background: "#2563eb",
    color: "#ffffff",
    borderColor: "#2563eb",
  },
};
