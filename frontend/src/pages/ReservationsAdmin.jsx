import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import DataTable from "../components/DataTable";

const STATUSES = ["PENDING", "APPROVED", "REJECTED", "CANCELLED", "ACTIVE", "COMPLETED"];

export default function ReservationsAdmin() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const data = await apiFetch("/api/reservations");
      setRows(data);
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  async function updateStatus(id, status) {
    try {
      await apiFetch(`/api/reservations/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, notes: "updated from admin UI" }),
      });
      await load();
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  useEffect(() => { load(); }, []);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "User", accessor: "userId" },
    { header: "Matériel", accessor: (r) => r.equipment?.name ?? r.equipmentId },
    { header: "Début", accessor: (r) => new Date(r.startAt).toLocaleString() },
    { header: "Fin", accessor: (r) => new Date(r.endAt).toLocaleString() },
    { header: "Status", accessor: "status" },
    {
      header: "Action",
      cell: (r) => (
        <select
          value={r.status}
          onChange={(e) => updateStatus(r.id, e.target.value)}
          style={{ padding: 8, borderRadius: 10 }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      ),
    },
  ];

  return (
    <div style={{ padding: 20, display: "grid", gap: 12 }}>
      <h2>Admin — Réservations</h2>
      {err && <div style={{ color: "crimson" }}>{err}</div>}
      <button onClick={load} style={{ width: 160, padding: 10, borderRadius: 10 }}>
        Rafraîchir
      </button>
      <DataTable columns={columns} rows={rows} getRowKey={(r) => r.id} />
    </div>
  );
}
