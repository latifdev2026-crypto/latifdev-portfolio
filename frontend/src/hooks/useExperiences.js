
import { useCallback, useEffect, useState } from "react";
import experienceService from "../services/experienceService";

const useExperiences = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchExperiences = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const data = await experienceService.getAll({ signal });
      setExperiences(data);
    } catch (err) {
      if (err.code === "ERR_CANCELED") return;

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load professional experience."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchExperiences(controller.signal);

    return () => controller.abort();
  }, [fetchExperiences]);

  const retry = useCallback(() => {
    fetchExperiences();
  }, [fetchExperiences]);

  return {
    experiences,
    loading,
    error,
    retry,
  };
};

export default useExperiences;
