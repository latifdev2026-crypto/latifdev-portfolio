
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import messageService from "../services/messageService";
import { useAuth } from "./AuthContext";

const MessageContext = createContext(null);

const INITIAL_PAGINATION = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
};

const INITIAL_STATS = {
  total: 0,
  newMessage: 0,
  unreadMessage: 0,
  repliedMessage: 0,
  archivedMessage: 0,
};

export const useMessage = () => {
  const context = useContext(MessageContext);

  if (!context) {
    throw new Error(
      "useMessage must be used inside MessageProvider"
    );
  }

  return context;
};

export const MessageProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();

  const userId = user?.id;

  const [messages, setMessages] = useState([]);
  const [pagination, setPagination] = useState(INITIAL_PAGINATION);
  const [stats, setStats] = useState(INITIAL_STATS);

  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [error, setError] = useState("");
  const [statsError, setStatsError] = useState("");

  // Fetch all messages
  const fetchMessages = useCallback(async (params = {}) => {
    setLoading(true);
    setError("");

    try {
      const response = await messageService.getAll(params);

      setMessages(response?.rows || []);

      setPagination({
        page: response?.page ?? 1,
        limit: response?.limit ?? 10,
        total: response?.total ?? 0,
        totalPages: response?.totalPages ?? 0,
      });

      return response;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to load messages";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch message statistics
  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError("");

    try {
      const response = await messageService.getStatus();

      setStats({
        ...INITIAL_STATS,
        ...response,
      });

      return response;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to load message statistics";

      setStatsError(message);
      throw err;
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Load data after authentication
  useEffect(() => {
    if (authLoading) return;

    if (!userId) {
      setMessages([]);
      setPagination(INITIAL_PAGINATION);
      setStats(INITIAL_STATS);
      setError("");
      setStatsError("");
      setLoading(false);
      setStatsLoading(false);
      return;
    }

    fetchMessages().catch(() => {});
    fetchStats().catch(() => {});
  }, [authLoading, userId, fetchMessages, fetchStats]);

  // Mark message as read
  const fetchMarkAsRead = useCallback(async (id) => {
    const updatedMessage = await messageService.markAsRead(id);

    setMessages((prev) =>
      prev.map((item) =>
        Number(item.id) === Number(id)
          ? updatedMessage
          : item
      )
    );

    await fetchStats();

    return updatedMessage;
  }, [fetchStats]);

  // Update message status
  const updateStatus = useCallback(async (id, status) => {
    const updatedMessage = await messageService.updateStatus(
      id,
      status
    );

    setMessages((prev) =>
      prev.map((item) =>
        Number(item.id) === Number(id)
          ? updatedMessage
          : item
      )
    );

    await fetchStats();

    return updatedMessage;
  }, [fetchStats]);

  // Delete message
  const deleteMessage = useCallback(async (id) => {
    await messageService.delete(id);

    setMessages((prev) =>
      prev.filter(
        (item) => Number(item.id) !== Number(id)
      )
    );

    setPagination((prev) => ({
      ...prev,
      total: Math.max(0, prev.total - 1),
    }));

    await fetchStats();
  }, [fetchStats]);

  const value = {
    messages,
    pagination,
    stats,

    loading,
    statsLoading,
    error,
    statsError,

    fetchMessages,
    fetchStats,
    fetchMarkAsRead,
    updateStatus,
    deleteMessage,
  };

  return (
    <MessageContext.Provider value={value}>
      {children}
    </MessageContext.Provider>
  );
};

export default MessageContext;
