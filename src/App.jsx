
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

function ComingSoon({ title }) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      fontFamily: "sans-serif",
      background: "#f7faf7",
      color: "#166534"
    }}>
      <div style={{ textAlign: "center" }}>
        <h1>🇧🇩 BanglaPay</h1>
        <h2>{title}</h2>
        <p>Page is under development.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<ComingSoon title="Welcome to BanglaPay" />}
        />

        <Route
          path="/about"
          element={<ComingSoon title="About Us" />}
        />

        <Route
          path="/contact"
          element={<ComingSoon title="Contact Us" />}
        />

        <Route
          path="/login"
          element={<ComingSoon title="User Login" />}
        />

        <Route
          path="/signup"
          element={<ComingSoon title="Create Account" />}
        />

        <Route
          path="/dashboard"
          element={<ComingSoon title="User Dashboard" />}
        />

        <Route
          path="/add-money"
          element={<ComingSoon title="Add Money" />}
        />

        <Route
          path="/withdraw"
          element={<ComingSoon title="Withdraw Money" />}
        />

        <Route
          path="/transactions"
          element={<ComingSoon title="Transactions" />}
        />

        <Route
          path="/profile"
          element={<ComingSoon title="My Profile" />}
        />

        <Route
          path="/admin"
          element={<ComingSoon title="Admin Dashboard" />}
        />

        <Route
          path="/admin/qr"
          element={<ComingSoon title="QR Management" />}
        />

        <Route
          path="/admin/deposits"
          element={<ComingSoon title="Deposit Requests" />}
        />

        <Route
          path="/admin/withdrawals"
          element={<ComingSoon title="Withdrawal Requests" />}
        />

        <Route
          path="/admin/users"
          element={<ComingSoon title="User Management" />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
