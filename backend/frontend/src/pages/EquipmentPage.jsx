import { useEffect, useState } from "react";
import { fetchEquipments, fetchCategories, createEquipment, deleteEquipment } from "../api/api";

export default function EquipmentsPage() {
  const [equipments, setEquipments] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [dailyPrice, setDailyPrice] = useState("");
  const [status, setStatus] = useState("AVAILABLE");
  const [categoryId, setCategoryId] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const [eq, cats] = await Promise.all([fetchEquipments(), fetchCategories()]);
      setEquipments(eq);
      setCategories(cats);
      if (!categoryId && cats?.length) setCategoryId(String(cats[0].id));
    } catch (e) {
      setError(e?.message || "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setError("");
      await createEquipment({
        name: name.trim(),
        description: description.trim(),
        dailyPrice: Number(dailyPrice || 0),
        status,
        categoryId: Number(categoryId),
      });

      setName("");
      setDescription("");
      setDailyPrice("");
      setStatus("AVAILABLE");
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Erreur création équipement");
    }
  }

  async function onDelete(id) {
    if (!confirm("Supprimer cet équipement ?")) return;
    try {
      setError("");
      await deleteEquipment(id);
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Erreur suppression équipement");
    }
  }

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h1>Équipements</h1>

      {error && (
        <p style={{ background: "#3a1b1b", padding: 10, borderRadius: 8 }}>
          {error}
        </p>
      )}

      <form onSubmit={onAdd} style={{ display: "grid", gap: 10, marginBottom: 18 }}>
        <input
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          placeholder="Prix/jour"
          type="number"
          value={dailyPrice}
          onChange={(e) => setDailyPrice(e.target.value)}
        />

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="RENTED">RENTED</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
          </select>

          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <button type="submit">Ajouter</button>
        </div>
      </form>

      {loading ? (
        <p>Chargement...</p>
      ) : equipments.length === 0 ? (
        <p>Aucun équipement.</p>
      ) : (
        <ul style={{ display: "grid", gap: 10, padding: 0, listStyle: "none" }}>
          {equipments.map((eq) => (
            <li
              key={eq.id}
              style={{
                border: "1px solid #333",
                borderRadius: 12,
                padding: 12,
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{eq.name}</div>
                <div style={{ opacity: 0.9 }}>{eq.description}</div>
                <div style={{ opacity: 0.8, marginTop: 6 }}>
                  {eq.dailyPrice} €/jour — {eq.status} — catId: {eq.categoryId}
                </div>
              </div>
              <button onClick={() => onDelete(eq.id)}>Supprimer</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
