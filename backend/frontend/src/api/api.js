import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
});

// ----------- CATEGORIES -----------
export async function fetchCategories() {
  const { data } = await api.get("/categories");
  return data;
}

export async function createCategory(name) {
  const { data } = await api.post("/categories", { name });
  return data;
}

export async function deleteCategory(id) {
  const { data } = await api.delete(`/categories/${id}`);
  return data;
}

export async function fetchCategoryById(id) {
  const { data } = await api.get(`/categories/${id}`);
  return data;
}

// ----------- EQUIPMENTS -----------
export async function fetchEquipments() {
  const { data } = await api.get("/equipments"); // ✅ plural
  return data;
}

export async function createEquipment(payload) {
  // payload attendu: { name, description, pricePerDay, status, categoryId }
  const { data } = await api.post("/equipments", payload); // ✅ plural
  return data;
}

export async function deleteEquipment(id) {
  const { data } = await api.delete(`/equipments/${id}`); // ✅ plural
  return data;
}

export default api;
