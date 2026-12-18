
import { useEffect, useState } from "react";
import statisticsServices from "../services/statisticsService";

const useStatistics = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchStatistics = async () => {
      try {
        setLoading(true);
        setError(null);

        const data =
          await statisticsServices.getPortfolioStatistics();

        if (isMounted) {
          setStatistics(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load statistics"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStatistics();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    statistics,
    loading,
    error,
  };
};

export default useStatistics;
