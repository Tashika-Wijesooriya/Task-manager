import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const getTasks = async ({ page = 1, search = "" }) => {
  const res = await api.get("/tasks", { params: { page, search } });
  return res.data;
};

export const createTask = async (data) => {
  const res = await api.post("/tasks", data);
  return res.data;
};

export const updateTask = async (id, data) => {
  const res = await api.put(`/tasks/${id}`, data);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
};
