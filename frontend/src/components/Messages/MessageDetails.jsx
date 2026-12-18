import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Check,
  ExternalLink,
  Mail,
  MessageSquare,
  UserRound,
  X,
} from "lucide-react";

const MessageDetails = ({ message, onClose, onStatusChange }) => {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (!message) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !updatingStatus) onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [message, onClose, updatingStatus]);

  if (!message) return null;

  const handleStatusChange = async (event) => {
    const nextStatus = event.target.value;
    if (!nextStatus || nextStatus === message.status) return;

    try {
      setUpdatingStatus(true);
      await onStatusChange?.(message.id, nextStatus);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const emailSubject = `Re: ${message.subject || "Your message"}`;
  const mailtoUrl = `mailto:${message.email}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed inset-0 z-[110] grid place-items-center
          bg-slate-950/60 p-4 backdrop-blur-sm
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose?.();
        }}
      >
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby="message-details-title"
          className="
            relative max-h-[90vh] w-full max-w-2xl overflow-y-auto
            rounded-2xl border border-[var(--border-color)]
            bg-[var(--surface-bg)] shadow-2xl
          "
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className="
            flex items-start justify-between gap-4
            border-b border-[var(--border-color)] p-5 sm:p-6
          ">
            <div>
              <p className="text-sm font-semibold text-[var(--brand-primary)]">
                Inbox
              </p>
              <h2
                id="message-details-title"
                className="mt-1 text-xl font-bold text-[var(--text-primary)]"
              >
                Message Details
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Message #{message.id}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close message details"
              className="
                rounded-lg p-2 text-[var(--text-muted)]
                transition hover:bg-[var(--surface-muted)]
                hover:text-[var(--text-primary)]
              "
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <Info icon={UserRound} label="Name" value={message.name} />
              <Info icon={Mail} label="Email" value={message.email} />
              <Info
                icon={MessageSquare}
                label="Subject"
                value={message.subject || "No subject"}
              />
              <Info
                icon={CalendarDays}
                label="Received"
                value={formatDate(message.created_at)}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Message content
                </h3>
                <span className="
                  rounded-full bg-[var(--surface-muted)] px-3 py-1
                  text-xs font-medium capitalize text-[var(--text-secondary)]
                ">
                  {message.status}
                </span>
              </div>
              <div className="
                min-h-32 whitespace-pre-wrap break-words rounded-xl
                border border-[var(--border-color)]
                bg-[var(--page-bg)] p-4 text-sm leading-7
                text-[var(--text-secondary)]
              ">
                {message.message}
              </div>
            </div>

            <div className="
              flex flex-col gap-3 rounded-xl border
              border-[var(--border-color)] p-4 sm:flex-row
              sm:items-center sm:justify-between
            ">
              <div>
                <label
                  htmlFor="message-status"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  Change status
                </label>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Update the current message status.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  id="message-status"
                  value={message.status || "new"}
                  onChange={handleStatusChange}
                  disabled={updatingStatus}
                  className="
                    min-w-36 rounded-xl border border-[var(--border-color)]
                    bg-[var(--page-bg)] px-3 py-2.5 text-sm
                    text-[var(--text-primary)] outline-none
                    focus:border-[var(--brand-primary)]
                    disabled:opacity-60
                  "
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
                {updatingStatus && (
                  <span className="text-xs text-[var(--text-muted)]">
                    Saving...
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="
                  rounded-xl border border-[var(--border-color)]
                  px-4 py-2.5 text-sm font-semibold
                  text-[var(--text-secondary)] transition
                  hover:bg-[var(--surface-muted)]
                "
              >
                Close
              </button>

              <a
                href={mailtoUrl}
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-xl bg-[var(--brand-primary)] px-4 py-2.5
                  text-sm font-semibold text-white transition
                  hover:opacity-90
                "
              >
                Reply by Email
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
};

const Info = ({ icon: Icon, label, value }) => (
  <div className="
    flex min-w-0 items-start gap-3 rounded-xl
    border border-[var(--border-color)] p-3.5
  ">
    <div className="
      flex h-9 w-9 shrink-0 items-center justify-center
      rounded-lg bg-[var(--surface-muted)] text-[var(--text-secondary)]
    ">
      <Icon size={17} />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-[var(--text-muted)]">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-[var(--text-primary)]">
        {value || "—"}
      </p>
    </div>
  </div>
);

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

export default MessageDetails;
