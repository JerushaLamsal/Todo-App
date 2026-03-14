import apiClient from "./apiClient";

export const fetchStatsRequest = async () => {
  const { data } = await apiClient.get("/dashboard/stats");
  return data;
};

export const fetchNotificationsRequest = async () => {
  const { data } = await apiClient.get("/dashboard/notifications");
  return data;
};

export const markNotificationReadRequest = async (notificationId) => {
  const { data } = await apiClient.patch(`/dashboard/notifications/${notificationId}/read`);
  return data;
};
