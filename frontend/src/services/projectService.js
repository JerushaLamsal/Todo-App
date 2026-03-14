import apiClient from "./apiClient";

export const fetchProjectsRequest = async () => {
  const { data } = await apiClient.get("/projects");
  return data;
};

export const createProjectRequest = async (payload) => {
  const { data } = await apiClient.post("/projects", payload);
  return data;
};

export const updateProjectRequest = async (projectId, payload) => {
  const { data } = await apiClient.put(`/projects/${projectId}`, payload);
  return data;
};

export const deleteProjectRequest = async (projectId) => {
  const { data } = await apiClient.delete(`/projects/${projectId}`);
  return data;
};
