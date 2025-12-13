// frontend/src/pages/CategoryDetailsPage.jsx
import { useEffect, useState } from "react";
import { fetchCategoryById } from "../api/api";
import { Link, useParams } from "react-router-dom";

export default function CategoryDetailsPage() {
  const { id } = useParams();
  const [cat, setCat] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        const data = await fetchCategoryById(id);
        setCat(data);
      } catch (e) {
        setErr(e?.message || "Erreur chargement catégorie");
      }
    })();
  }, [id]);

  return (
    <div style={{ padding: 20 }}>
      <p>
        <Link to="/categories">← Retour</Link>
      </p>

      {err && <p style={{ color: "tomato" }}>{err}</p>}
      {!cat && !err && <p>Chargement...</p>}

      {cat && (
        <>
          <h1>{cat.name}</h1>

          <h3>Équipements</h3>
          {(!cat.equipments || cat.equipments.length === 0) ? (
            <p>Aucun équipement dans cette catégorie.</p>
          ) : (
            <ul>
              {cat.equipments.map((eq) => (
                <li key={eq.id}>
                  {eq.name} — {eq.dailyPrice}€/jour — {eq.status}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
