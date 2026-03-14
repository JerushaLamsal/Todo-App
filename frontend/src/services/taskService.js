import apiClient from "./apiClient";

export const fetchTasksRequest = async (params = {}) => {
  const { data } = await apiClient.get("/tasks", { params });
  return data;
};

export const createTaskRequest = async (payload) => {
  const { data } = await apiClient.post("/tasks", payload);
  return data;
};

export const updateTaskRequest = async (taskId, payload) => {
  const { data } = await apiClient.put(`/tasks/${taskId}`, payload);
  return data;
};

export const updateTaskStatusRequest = async (taskId, status) => {
  const { data } = await apiClient.patch(`/tasks/${taskId}/status`, { status });
  return data;
};

export const deleteTaskRequest = async (taskId) => {
  const { data } = await apiClient.delete(`/tasks/${taskId}`);
  return data;
};

export const reorderTasksRequest = async (orderedTaskIds) => {
  const { data } = await apiClient.put("/tasks/reorder", { orderedTaskIds });
  return data;
};
