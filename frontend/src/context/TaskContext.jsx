import { createContext, useContext, useMemo, useState } from "react";
import { fetchProjectsRequest } from "../services/projectService";
import {
  createTaskRequest,
  deleteTaskRequest,
  fetchTasksRequest,
  reorderTasksRequest,
  updateTaskRequest,
  updateTaskStatusRequest,
} from "../services/taskService";

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);

  const fetchTasks = async (params = {}) => {
    setLoadingTasks(true);
    try {
      const response = await fetchTasksRequest(params);
      setTasks(response.tasks || []);
    } finally {
      setLoadingTasks(false);
    }
  };

  const fetchProjects = async () => {
    const response = await fetchProjectsRequest();
    setProjects(response.projects || []);
  };

  const createTask = async (payload) => {
    await createTaskRequest(payload);
    await fetchTasks();
  };

  const updateTask = async (taskId, payload) => {
    await updateTaskRequest(taskId, payload);
    await fetchTasks();
  };

  const updateTaskStatus = async (taskId, status) => {
    await updateTaskStatusRequest(taskId, status);
    await fetchTasks();
  };

  const deleteTask = async (taskId) => {
    await deleteTaskRequest(taskId);
    await fetchTasks();
  };

  const reorderTasks = async (orderedTaskIds) => {
    const response = await reorderTasksRequest(orderedTaskIds);
    setTasks(response.tasks || []);
  };

  const value = useMemo(
    () => ({
      tasks,
      projects,
      loadingTasks,
      fetchTasks,
      fetchProjects,
      createTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      reorderTasks,
    }),
    [tasks, projects, loadingTasks]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within TaskProvider");
  }
  return context;
};
