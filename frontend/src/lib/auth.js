export function getRole() {
  return localStorage.getItem("role") || "USER";
}
export function setRole(role) {
  localStorage.setItem("role", role);
}
export function getUserId() {
  return localStorage.getItem("userId") || "1";
}
export function setUserId(id) {
  localStorage.setItem("userId", String(id));
}
