const API_URL = import.meta.env.VITE_API_URL;

async function request(path, { token, method = "GET", body, isFormData } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "So'rovda xatolik yuz berdi");
  }
  return data;
}

export const api = {
  getMasters: (token) => request("/api/masters", { token }),
  getMaster: (id, token) => request(`/api/masters/${id}`, { token }),
  createMaster: (formData, token) =>
    request("/api/masters", { token, method: "POST", body: formData, isFormData: true }),
  getMyOrders: (token) => request("/api/masters/me/orders", { token }),
  createOrder: (masterId, body, token) =>
    request(`/api/masters/${masterId}/orders`, { token, method: "POST", body }),
};
