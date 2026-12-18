
import { useCallback, useEffect, useState } from "react";
import skillService from "../services/skillService";

const useSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSkills = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const data = await skillService.getAll({ signal });
      setSkills(data);
    } catch (err) {
      if (
        err.code === "ERR_CANCELED" ||
        signal?.aborted
      ) {
        return;
      }

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load skills."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchSkills(controller.signal);

    return () => controller.abort();
  }, [fetchSkills]);

  const retry = useCallback(() => {
    fetchSkills();
  }, [fetchSkills]);

  return {
    skills,
    loading,
    error,
    retry,
  };
};

export default useSkills;
