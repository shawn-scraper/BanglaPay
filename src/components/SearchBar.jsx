import { useState } from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({
  placeholder = "খুঁজুন...",
  onSearch,
}) {
  const [query, setQuery] = useState("");

  const handleChange = (value) => {
    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    setQuery("");

    if (onSearch) {
      onSearch("");
    }
  };

  return (
    <div style={styles.container}>
      <Search size={20} color="#64748b" />

      <input
        type="text"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        style={styles.input}
      />

      {query && (
        <button
          type="button"
          onClick={clearSearch}
          style={styles.clearButton}
          aria-label="সার্চ মুছুন"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "12px 15px",
    width: "100%",
    boxSizing: "border-box",
  },
  input: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "14px",
    color: "#1e293b",
    background: "transparent",
    minWidth: 0,
  },
  clearButton: {
    background: "transparent",
    border: "none",
    color: "#64748b",
    cursor: "pointer",
    display: "flex",
  },
};
