// frontend/src/pages/CategoriesPage.jsx
import { useEffect, useState } from "react";
import { createCategory, deleteCategory, fetchCategories } from "../api/api";
import { Link } from "react-router-dom";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    try {
      setErr("");
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
    } catch (e) {
      setErr(e?.message || "Erreur chargement catégories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await createCategory({ name: name.trim() });
    setName("");
    load();
  }

  async function onDelete(id) {
    if (!confirm("Supprimer cette catégorie ?")) return;
    await deleteCategory(id);
    load();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Catégories</h1>

      <form onSubmit={onCreate} style={{ margin: "12px 0", display: "flex", gap: 8 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom de la catégorie"
          style={{ padding: 8, minWidth: 260 }}
        />
        <button type="submit">Ajouter</button>
      </form>

      {loading && <p>Chargement...</p>}
      {err && <p style={{ color: "tomato" }}>{err}</p>}

      {!loading && categories.length === 0 && <p>Aucune catégorie trouvée.</p>}

      <ul>
        {categories.map((cat) => (
          <li key={cat.id} style={{ marginBottom: 6 }}>
            <Link to={`/categories/${cat.id}`}>
              {cat.name}
            </Link>{" "}
            {cat.equipments && `(${cat.equipments.length} équipements)`}

            <button
              onClick={() => onDelete(cat.id)}
              style={{ marginLeft: 10 }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
