import React from "react";
import { Eye, Mail, MailOpen, Trash2, Inbox } from "lucide-react";

const statusStyles = {
  new: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  read: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  replied: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  archived: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

const MessageTable = ({ messages = [], loading, onView, onDelete }) => {
  if (loading) {
    return (
      <div className="space-y-3 p-5" aria-label="Loading messages">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-16 animate-pulse rounded-xl bg-[var(--surface-muted)]"
          />
        ))}
      </div>
    );
  }

  if (!messages.length) {
    return (
      <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
        <div className="
          flex h-14 w-14 items-center justify-center rounded-2xl
          bg-[var(--surface-muted)] text-[var(--text-muted)]
        ">
          <Inbox size={26} />
        </div>
        <h3 className="mt-4 font-semibold text-[var(--text-primary)]">
          No messages found
        </h3>
        <p className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">
          New messages from your portfolio visitors will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px] text-left text-sm">
        <thead>
          <tr className="
            border-b border-[var(--border-color)]
            bg-[var(--surface-muted)]/70
          ">
            {["Sender", "Subject", "Date", "Status", "Read", "Actions"].map(
              (heading) => (
                <th
                  key={heading}
                  className="
                    px-5 py-4 text-xs font-bold uppercase
                    tracking-wider text-[var(--text-muted)]
                  "
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-color)]">
          {messages.map((item) => {
            const isUnread = !item.is_read;

            return (
              <tr
                key={item.id}
                className={`
                  transition-colors hover:bg-[var(--surface-muted)]/50
                  ${isUnread ? "bg-[var(--brand-primary)]/[0.035]" : ""}
                `}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="
                      flex h-10 w-10 shrink-0 items-center justify-center
                      rounded-xl bg-[var(--surface-muted)]
                      text-[var(--text-secondary)]
                    ">
                      <Mail size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                        <span className="max-w-44 truncate">{item.name}</span>
                        {isUnread && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                        )}
                      </p>
                      <p className="mt-1 max-w-48 truncate text-xs text-[var(--text-muted)]">
                        {item.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="max-w-56 px-5 py-4">
                  <p className="truncate text-[var(--text-secondary)]">
                    {item.subject || "No subject"}
                  </p>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-[var(--text-muted)]">
                  {formatDate(item.created_at)}
                </td>

                <td className="px-5 py-4">
                  <span className={`
                    inline-flex rounded-full px-3 py-1 text-xs
                    font-semibold capitalize
                    ${statusStyles[item.status] || statusStyles.read}
                  `}>
                    {item.status || "unknown"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className="
                    inline-flex items-center gap-1.5 text-xs
                    font-medium text-[var(--text-secondary)]
                  ">
                    {isUnread ? (
                      <Mail size={15} className="text-[var(--brand-primary)]" />
                    ) : (
                      <MailOpen size={15} className="text-emerald-500" />
                    )}
                    {isUnread ? "Unread" : "Read"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onView?.(item)}
                      title="View message"
                      aria-label={`View message from ${item.name}`}
                      className="
                        rounded-lg p-2 text-[var(--brand-primary)]
                        transition hover:bg-[var(--brand-primary)]/10
                      "
                    >
                      <Eye size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete?.(item)}
                      title="Delete message"
                      aria-label={`Delete message from ${item.name}`}
                      className="
                        rounded-lg p-2 text-rose-500
                        transition hover:bg-rose-500/10
                      "
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default MessageTable;
