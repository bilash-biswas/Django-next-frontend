import { api } from "./api";

export const taskService = {
  getAllTasks: () => api.get("/tasks/"),
  getTask: (id) => api.get(`/tasks/${id}/`),
  createTask: (taskData) => api.post("/tasks/", taskData),
  updateTask: (id, taskData) => api.put(`/tasks/${id}/`, taskData),
  deleteTask: (id) => api.delete(`/tasks/${id}/`),
};
