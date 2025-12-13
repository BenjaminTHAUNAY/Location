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
  const { data } = await api.get("/equipments");
  return data;
}

export async function createEquipment(payload) {
  /**
   * Backend Prisma (schema.prisma) attend :
   * { name, description?, dailyPrice, status, categoryId }
   *
   * On accepte aussi pricePerDay (si ton form l'utilise encore),
   * et on le convertit en dailyPrice.
   */
  const normalized = {
    ...payload,
    dailyPrice:
      payload.dailyPrice !== undefined
        ? Number(payload.dailyPrice)
        : payload.pricePerDay !== undefined
        ? Number(payload.pricePerDay)
        : undefined,
    categoryId:
      payload.categoryId !== undefined ? Number(payload.categoryId) : undefined,
  };

  // Si tu as encore payload.pricePerDay, on l'enlève pour éviter confusion
  delete normalized.pricePerDay;

  const { data } = await api.post("/equipments", normalized);
  return data;
}

export async function deleteEquipment(id) {
  await api.delete(`/equipments/${id}`);
  return true;
}

export default api;
