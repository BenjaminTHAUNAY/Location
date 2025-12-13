import { getRole, getUserId } from "./auth";

export async function apiFetch(path, options = {}) {
  const headers = {
    ...(options.headers || {}),
    "Content-Type": "application/json",
    "x-role": getRole(),
    "x-user-id": getUserId(),
  };

  const res = await fetch(path, { ...options, headers });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  // 204 pas de contenue
  if (res.status === 204) return null;
  return res.json();
}
