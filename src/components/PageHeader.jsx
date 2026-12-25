import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  showHome = true,
}) {
  return (
    <div style={styles.container}>
      {showHome && (
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.homeLink}>
            <Home size={15} />
            হোম
          </Link>

          <ChevronRight size={15} color="#94a3b8" />

          <span>{title}</span>
        </div>
      )}

      <h1 style={styles.title}>{title}</h1>

      {subtitle && (
        <p style={styles.subtitle}>{subtitle}</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "25px",
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#64748b",
    fontSize: "13px",
    marginBottom: "14px",
  },
  homeLink: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: "#2563eb",
    textDecoration: "none",
  },
  title: {
    color: "#0f172a",
    fontSize: "26px",
    fontWeight: "800",
    margin: 0,
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    marginTop: "8px",
  },
};
