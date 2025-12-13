// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryDetailsPage from "./pages/CategoryDetailsPage";
import EquipmentsPage from "./pages/EquipmentPage";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 12, display: "flex", gap: 12, justifyContent: "center" }}>
        <Link to="/categories">Catégories</Link>
        <Link to="/equipments">Équipements</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/categories" />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:id" element={<CategoryDetailsPage />} />
        <Route path="/equipments" element={<EquipmentsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
