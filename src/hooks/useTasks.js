import { useState, useEffect, useCallback } from "react";
import { api } from "../utils/api";

export function useTasks(filters) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getAll(filters);
      setTasks(res.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (data) => {
    const res = await api.create(data);
    setTasks((prev) => [res.data.task, ...prev]);
    return res.data.task;
  };

  const updateTask = async (id, data) => {
    const res = await api.update(id, data);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data.task : t)));
    return res.data.task;
  };

  const deleteTask = async (id) => {
    await api.remove(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const updateStatus = async (id, status) => {
    const res = await api.updateStatus(id, status);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data.task : t)));
  };

  return { tasks, loading, error, createTask, updateTask, deleteTask, updateStatus, refetch: fetchTasks };
}
