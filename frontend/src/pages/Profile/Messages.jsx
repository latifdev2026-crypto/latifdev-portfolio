import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Inbox,
  Mail,
  MailOpen,
  MessageCircleReply,
  RefreshCw,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";

import { useMessage } from "../../context/messageContext";
import MessageTable from "../../components/Messages/MessageTable";
import MessageDetails from "../../components/Messages/MessageDetails";
import DeleteMessageModal from "../../components/Messages/DeleteMessageModal";

const PAGE_SIZE = 10;

const initialStats = {
  total: 0,
  newMessage: 0,
  unreadMessage: 0,
  repliedMessage: 0,
};

const Messages = () => {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [deletingMessage, setDeletingMessage] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [actionError, setActionError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const {
    messages = [],
    pagination = {},
    loading,
    stats = initialStats,
    error,
    fetchMessages,
    fetchStats,
    fetchMarkAsRead,
    updateStatus,
    deleteMessage,
  } = useMessage();

  const loadMessages = useCallback(
    (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);

      return fetchMessages({ search, status, page, limit: PAGE_SIZE })
        .catch((err) => {
          setActionError(err?.message || "Unable to load messages.");
        })
        .finally(() => {
          if (isRefresh) setRefreshing(false);
        });
    },
    [fetchMessages, search, status, page]
  );

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    fetchStats().catch((err) => {
      setActionError(err?.message || "Unable to load message statistics.");
    });
  }, [fetchStats]);

  const viewHandler = async (message) => {
    try {
      setActionError("");

      const updated = !message.is_read
        ? await fetchMarkAsRead(message.id)
        : message;

      setSelectedMessage(updated || { ...message, is_read: true });

      if (!message.is_read) {
        await Promise.all([
          loadMessages(),
          fetchStats().catch(() => {}),
        ]);
      }
    } catch (err) {
      setActionError(err?.message || "Unable to open this message.");
    }
  };

  const statusChangeHandler = async (id, nextStatus) => {
    try {
      setActionError("");
      const updated = await updateStatus(id, nextStatus);

      setSelectedMessage((current) =>
        current?.id === id
          ? { ...current, ...(updated || {}), status: nextStatus }
          : current
      );

      await Promise.all([
        loadMessages(),
        fetchStats().catch(() => {}),
      ]);
      toast.success("Message status updated.");
    } catch (err) {
      setActionError(err?.message || "Unable to update message status.");
    }
  };

  const deleteHandler = async () => {
    if (!deletingMessage || deleting) return;

    try {
      setDeleting(true);
      setActionError("");

      await deleteMessage(deletingMessage.id);

      if (selectedMessage?.id === deletingMessage.id) {
        setSelectedMessage(null);
      }

      setDeletingMessage(null);
      toast.success("Message deleted successfully.");

      const totalAfterDelete = Math.max(0, (pagination.total || 0) - 1);
      const lastPage = Math.max(1, Math.ceil(totalAfterDelete / PAGE_SIZE));
      const nextPage = Math.min(page, lastPage);

      if (nextPage !== page) setPage(nextPage);

      await Promise.all([
        fetchMessages({
          search,
          status,
          page: nextPage,
          limit: PAGE_SIZE,
        }),
        fetchStats().catch(() => {}),
      ]);
    } catch (err) {
      setActionError(err?.message || "Unable to delete this message.");
    } finally {
      setDeleting(false);
    }
  };

  const filterStatusHandler = (event) => {
    setStatus(event.target.value);
    setPage(1);
  };

  const searchHandler = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const totalPages = Math.max(1, pagination.totalPages || 1);
  const currentPage = pagination.page || page;

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--brand-primary)]">
            Communication
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Messages
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
            Manage messages received from visitors through your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActionError("");
            loadMessages(true);
            fetchStats().catch(() => {});
          }}
          disabled={refreshing || loading}
          className="
            inline-flex items-center justify-center gap-2 rounded-xl
            border border-[var(--border-color)] px-4 py-2.5
            text-sm font-semibold text-[var(--text-secondary)]
            transition hover:bg-[var(--surface-muted)]
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Messages"
          value={stats.total}
          icon={Inbox}
          accent="indigo"
        />
        <StatCard
          title="New Messages"
          value={stats.newMessage}
          icon={Mail}
          accent="blue"
        />
        <StatCard
          title="Unread Messages"
          value={stats.unreadMessage}
          icon={MailOpen}
          accent="amber"
        />
        <StatCard
          title="Replied"
          value={stats.repliedMessage}
          icon={MessageCircleReply}
          accent="green"
        />
      </section>

      {(error || actionError) && (
        <div
          role="alert"
          className="
            rounded-xl border border-rose-500/20 bg-rose-500/10
            px-4 py-3 text-sm text-rose-600 dark:text-rose-400
          "
        >
          {actionError || error}
        </div>
      )}

      <section
        className="
          overflow-hidden rounded-2xl border border-[var(--border-color)]
          bg-[var(--surface-bg)]
        "
      >
        <div className="flex flex-col gap-4 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-[var(--text-primary)]">
              Inbox
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Search, review and manage incoming messages.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <div className="relative min-w-0 flex-1 sm:w-72">
              <Search
                size={17}
                className="
                  pointer-events-none absolute left-3 top-1/2
                  -translate-y-1/2 text-[var(--text-muted)]
                "
              />
              <input
                type="search"
                value={search}
                onChange={searchHandler}
                placeholder="Search name, email or subject..."
                aria-label="Search messages"
                className="
                  w-full rounded-xl border border-[var(--border-color)]
                  bg-[var(--page-bg)] py-2.5 pl-10 pr-4 text-sm
                  text-[var(--text-primary)] outline-none transition
                  placeholder:text-[var(--text-muted)]
                  focus:border-[var(--brand-primary)]
                  focus:ring-2 focus:ring-[var(--brand-primary)]/15
                "
              />
            </div>

            <select
              value={status}
              onChange={filterStatusHandler}
              aria-label="Filter messages by status"
              className="
                rounded-xl border border-[var(--border-color)]
                bg-[var(--page-bg)] px-4 py-2.5 text-sm
                text-[var(--text-primary)] outline-none
                focus:border-[var(--brand-primary)]
              "
            >
              <option value="">All statuses</option>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        <MessageTable
          messages={messages}
          loading={loading}
          onView={viewHandler}
          onDelete={setDeletingMessage}
        />

        <div className="
          flex flex-col gap-3 border-t border-[var(--border-color)]
          px-5 py-4 sm:flex-row sm:items-center sm:justify-between
        ">
          <p className="text-sm text-[var(--text-muted)]">
            Showing {messages.length} of {pagination.total || 0} messages
          </p>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              disabled={currentPage <= 1 || loading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="
                rounded-lg border border-[var(--border-color)] px-3.5 py-2
                text-sm font-medium text-[var(--text-secondary)]
                transition hover:bg-[var(--surface-muted)]
                disabled:cursor-not-allowed disabled:opacity-40
              "
            >
              Previous
            </button>

            <span className="min-w-16 text-center text-sm tabular-nums text-[var(--text-muted)]">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages || loading}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="
                rounded-lg border border-[var(--border-color)] px-3.5 py-2
                text-sm font-medium text-[var(--text-secondary)]
                transition hover:bg-[var(--surface-muted)]
                disabled:cursor-not-allowed disabled:opacity-40
              "
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <MessageDetails
        message={selectedMessage}
        onClose={() => setSelectedMessage(null)}
        onStatusChange={statusChangeHandler}
      />

      <DeleteMessageModal
        message={deletingMessage}
        deleting={deleting}
        onCancel={() => {
          if (!deleting) setDeletingMessage(null);
        }}
        onConfirm={deleteHandler}
      />
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, accent }) => {
  const accentStyles = {
    indigo: "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]",
    blue: "bg-sky-500/10 text-sky-500",
    amber: "bg-amber-500/10 text-amber-500",
    green: "bg-emerald-500/10 text-emerald-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="
        rounded-2xl border border-[var(--border-color)]
        bg-[var(--surface-bg)] p-5
      "
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {value ?? 0}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentStyles[accent]}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </motion.div>
  );
};

export default Messages;
