import { Link } from "react-router-dom";
import { Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <h2>BanglaPay</h2>
          <p>
            সহজ, নিরাপদ ও দ্রুত ডিজিটাল পেমেন্ট
            সেবার জন্য আপনার বিশ্বস্ত প্ল্যাটফর্ম।
          </p>
        </div>

        <div style={styles.column}>
          <h3>গুরুত্বপূর্ণ লিংক</h3>
          <Link to="/">হোম</Link>
          <Link to="/about">আমাদের সম্পর্কে</Link>
          <Link to="/contact">যোগাযোগ</Link>
        </div>

        <div style={styles.column}>
          <h3>অ্যাকাউন্ট</h3>
          <Link to="/login">লগইন</Link>
          <Link to="/signup">অ্যাকাউন্ট খুলুন</Link>
        </div>

        <div style={styles.column}>
          <h3>যোগাযোগ</h3>
          <p><Mail size={16} /> support@banglapay.com</p>
          <p><Phone size={16} /> +880 1XXXXXXXXX</p>
          <p><MapPin size={16} /> বাংলাদেশ</p>
        </div>
      </div>

      <div style={styles.bottom}>
        <p>© {new Date().getFullYear()} BanglaPay. সর্বস্বত্ব সংরক্ষিত।</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#0f172a",
    color: "#ffffff",
    paddingTop: "50px",
    marginTop: "50px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px 40px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "35px",
  },
  brand: {
    maxWidth: "300px",
  },
  column: {
    display: "flex",
    flexDirection: "column",
    gap: "13px",
  },
  bottom: {
    borderTop: "1px solid #334155",
    padding: "20px",
    textAlign: "center",
    color: "#cbd5e1",
  },
};
