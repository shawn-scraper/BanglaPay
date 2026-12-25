
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "হোম", path: "/" },
  { name: "আমাদের সম্পর্কে", path: "/about" },
  { name: "যোগাযোগ", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#2563eb" : "#334155",
    textDecoration: "none",
    fontWeight: isActive ? "700" : "500",
  });

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo} onClick={() => setMenuOpen(false)}>
          <img src="/logo.png" alt="BanglaPay Logo" style={styles.logoImage} />
          <span>BanglaPay</span>
        </Link>

        <nav style={styles.desktopNav}>
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} style={linkStyle}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div style={styles.desktopActions}>
          <Link to="/login" style={styles.loginButton}>
            লগইন
          </Link>
          <Link to="/signup" style={styles.signupButton}>
            অ্যাকাউন্ট খুলুন
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          onClick={() => setMenuOpen(!menuOpen)}
          style={styles.menuButton}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={linkStyle}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/login"
            style={styles.loginButton}
            onClick={() => setMenuOpen(false)}
          >
            লগইন
          </Link>

          <Link
            to="/signup"
            style={styles.signupButton}
            onClick={() => setMenuOpen(false)}
          >
            অ্যাকাউন্ট খুলুন
          </Link>
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    background: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: "1200px",
    minHeight: "76px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#1d4ed8",
    textDecoration: "none",
    fontSize: "23px",
    fontWeight: "800",
  },
  logoImage: {
    width: "42px",
    height: "42px",
    objectFit: "contain",
  },
  desktopNav: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },
  desktopActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  loginButton: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "600",
    padding: "10px 16px",
  },
  signupButton: {
    background: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    padding: "11px 18px",
    borderRadius: "9px",
  },
  menuButton: {
    display: "none",
    background: "transparent",
    border: "none",
    color: "#1e293b",
    cursor: "pointer",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    padding: "20px",
    borderTop: "1px solid #e2e8f0",
  },
};
