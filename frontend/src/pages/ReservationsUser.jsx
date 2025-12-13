import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import DataTable from "../components/DataTable";

export default function ReservationsUser() {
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

  useEffect(() => { load(); }, []);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Matériel", accessor: (r) => r.equipment?.name ?? r.equipmentId },
    { header: "Début", accessor: (r) => new Date(r.startAt).toLocaleString() },
    { header: "Fin", accessor: (r) => new Date(r.endAt).toLocaleString() },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div style={{ padding: 20, display: "grid", gap: 12 }}>
      <h2>Mes réservations</h2>
      {err && <div style={{ color: "crimson" }}>{err}</div>}
      <button onClick={load} style={{ width: 160, padding: 10, borderRadius: 10 }}>
        Rafraîchir
      </button>
      <DataTable columns={columns} rows={rows} getRowKey={(r) => r.id} />
    </div>
  );
}
