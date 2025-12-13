import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";
import { getRole, setRole, setUserId } from "./lib/auth";
import ReservationsUser from "./pages/ReservationsUser";
import ReservationsAdmin from "./pages/ReservationsAdmin";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const role = getRole();

  function switchRole(nextRole) {
    setRole(nextRole);
    setUserId(nextRole === "ADMIN" ? "2" : "1");
    window.location.reload();
  }

  return (
    <BrowserRouter>
      <div style={{ padding: 16, display: "flex", gap: 12, alignItems: "center", borderBottom: "1px solid #eee" }}>
        <strong>Location</strong>

        <Link to="/reservations">Réservations</Link>

        {role === "ADMIN" && (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            <Link to="/admin/reservations">Admin Réservations</Link>
          </>
        )}

        <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ color: "#666" }}>Rôle : {role}</span>
          <button onClick={() => switchRole("USER")} style={{ padding: "6px 10px", borderRadius: 10 }}>
            USER
          </button>
          <button onClick={() => switchRole("ADMIN")} style={{ padding: "6px 10px", borderRadius: 10 }}>
            ADMIN
          </button>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/reservations" />} />
        <Route path="/reservations" element={<ReservationsUser />} />

        <Route
          path="/admin/dashboard"
          element={role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/reservations" />}
        />
        <Route
          path="/admin/reservations"
          element={role === "ADMIN" ? <ReservationsAdmin /> : <Navigate to="/reservations" />}
        />

        <Route path="*" element={<div style={{ padding: 20 }}>404</div>} />
      </Routes>
    </BrowserRouter>
  );
}

