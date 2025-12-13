import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../lib/api";

export default function AdminDashboard() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        const data = await apiFetch("/api/reservations");
        setRows(data);
      } catch (e) {
        setErr(String(e.message || e));
      }
    })();
  }, []);

  const stats = useMemo(() => {
    const byStatus = {};
    for (const r of rows) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
    return {
      total: rows.length,
      pending: byStatus.PENDING || 0,
      active: byStatus.ACTIVE || 0,
      completed: byStatus.COMPLETED || 0,
      byStatus,
    };
  }, [rows]);

  return (
    <div style={{ padding: 20, display: "grid", gap: 12 }}>
      <h2>Admin — Dashboard</h2>
      {err && <div style={{ color: "crimson" }}>{err}</div>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12 }}>
        <Card title="Total" value={stats.total} />
        <Card title="En attente" value={stats.pending} />
        <Card title="Actives" value={stats.active} />
        <Card title="Terminées" value={stats.completed} />
      </div>

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
        <strong>Répartition par status</strong>
        <pre style={{ marginTop: 8 }}>{JSON.stringify(stats.byStatus, null, 2)}</pre>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
      <div style={{ color: "#666", fontSize: 12 }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
