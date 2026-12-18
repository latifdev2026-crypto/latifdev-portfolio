
import { useCallback, useEffect, useState } from "react";
import projectService from "../services/projectService";

const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProjects = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const data = await projectService.getAll({ signal });
      setProjects(data);
    } catch (err) {
      if (err.code === "ERR_CANCELED" || signal?.aborted) {
        return;
      }

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load projects."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchProjects(controller.signal);

    return () => controller.abort();
  }, [fetchProjects]);

  const retry = useCallback(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    retry,
  };
};

export default useProjects;
