import api from "./apiClient";

export function getClients() {
  return api.get("/clients").then((res) => res.data);
}

export function getClientById(id) {
  return api.get(`/clients/${id}`).then((res) => res.data);
}

export function createClient(payload) {
  return api.post("/clients", payload).then((res) => res.data);
}

export function updateClient(id, payload) {
  return api.put(`/clients/${id}`, payload).then((res) => res.data);
}

export function deleteClient(id) {
  return api.delete(`/clients/${id}`);
}
