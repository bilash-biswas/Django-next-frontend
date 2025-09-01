import { api } from "./api";

export const questionService = {
  getAllQuestions: () => api.get("/questions/"),
  getQuestion: (id) => api.get(`/questions/${id}/`),
  createQuestion: (data) => api.post("/questions/", data),
  updateQuestion: (id, data) => api.put(`/questions/${id}/`, data),
  deleteQuestion: (id) => api.delete(`/questions/${id}/`),
};
