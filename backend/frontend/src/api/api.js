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

// ----------- EQUIPMENT (API plural: /equipments) -----------
export async function fetchEquipments() {
  const { data } = await api.get("/equipments");
  return data;
}

export async function createEquipment(payload) {
  // attendu par Prisma: { name, description?, dailyPrice, status, categoryId }
  const { data } = await api.post("/equipments", payload);
  return data;
}

export async function deleteEquipment(id) {
  const { data } = await api.delete(`/equipments/${id}`);
  return data;
}

export default api;
