import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CategoriesPage from "./pages/CategoriesPage";
import EquipmentPage from "./pages/EquipmentPage";
import CategoryDetailsPage from "./pages/CategoryDetailsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/categories" replace />} />

        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:id" element={<CategoryDetailsPage />} />

        <Route path="/equipment" element={<EquipmentPage />} />

        {/* alias -> redirige vers la vraie route */}
        <Route path="/equipments" element={<Navigate to="/equipment" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
