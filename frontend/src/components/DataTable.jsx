import { useMemo, useState } from "react";

export default function DataTable({ columns, rows, getRowKey }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((r) =>
      columns.some((c) => {
        const v = typeof c.accessor === "function" ? c.accessor(r) : r[c.accessor];
        return String(v ?? "").toLowerCase().includes(query);
      })
    );
  }, [q, rows, columns]);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Rechercher…"
        style={{ padding: 10, borderRadius: 10, border: "1px solid #ddd" }}
      />

      <div style={{ overflow: "auto", border: "1px solid #eee", borderRadius: 12 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.header} style={{ textAlign: "left", padding: 12, borderBottom: "1px solid #eee" }}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={getRowKey(r)} style={{ borderBottom: "1px solid #f3f3f3" }}>
                {columns.map((c) => (
                  <td key={c.header} style={{ padding: 12, verticalAlign: "top" }}>
                    {c.cell ? c.cell(r) : (typeof c.accessor === "function" ? c.accessor(r) : r[c.accessor])}
                  </td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length} style={{ padding: 12, color: "#777" }}>
                  Aucun résultat.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
