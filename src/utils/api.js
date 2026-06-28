import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "/api/tasks";

export const api = {
  getAll: (params) => axios.get(BASE_URL, { params }),
  getOne: (id) => axios.get(`${BASE_URL}/${id}`),
  create: (data) => axios.post(BASE_URL, data),
  update: (id, data) => axios.put(`${BASE_URL}/${id}`, data),
  remove: (id) => axios.delete(`${BASE_URL}/${id}`),
  updateStatus: (id, status) => axios.patch(`${BASE_URL}/${id}/status`, { status }),
};
