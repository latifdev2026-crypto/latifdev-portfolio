import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, LoaderCircle, Trash2, X } from "lucide-react";

const DeleteMessageModal = ({ message, deleting, onCancel, onConfirm }) => {
  useEffect(() => {
    if (!message || deleting) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCancel?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [message, deleting, onCancel]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="
            fixed inset-0 z-[120] grid place-items-center
            bg-slate-950/60 p-4 backdrop-blur-sm
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleting) {
              onCancel?.();
            }
          }}
        >
          <motion.section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-message-title"
            aria-describedby="delete-message-description"
            className="
              w-full max-w-md overflow-hidden rounded-2xl
              border border-[var(--border-color)]
              bg-[var(--surface-bg)] shadow-2xl
            "
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 pb-4">
              <div className="flex items-start gap-4">
                <div className="
                  flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-2xl bg-rose-500/10 text-rose-500
                ">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h2
                    id="delete-message-title"
                    className="text-lg font-bold text-[var(--text-primary)]"
                  >
                    Delete message?
                  </h2>
                  <p
                    id="delete-message-description"
                    className="mt-1 text-sm leading-6 text-[var(--text-secondary)]"
                  >
                    This message will be permanently deleted. This action
                    cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onCancel}
                disabled={deleting}
                aria-label="Close delete confirmation"
                className="
                  rounded-lg p-2 text-[var(--text-muted)]
                  transition hover:bg-[var(--surface-muted)]
                  disabled:cursor-not-allowed disabled:opacity-40
                "
              >
                <X size={18} />
              </button>
            </div>

            <div className="
              mx-6 rounded-xl border border-[var(--border-color)]
              bg-[var(--surface-muted)]/60 px-4 py-3
            ">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Sender
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                {message.name}
              </p>
              <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                {message.email}
              </p>
            </div>

            <div className="
              flex flex-col-reverse gap-3 p-6 pt-5
              sm:flex-row sm:justify-end
            ">
              <button
                type="button"
                onClick={onCancel}
                disabled={deleting}
                className="
                  rounded-xl border border-[var(--border-color)]
                  px-5 py-2.5 text-sm font-semibold
                  text-[var(--text-secondary)] transition
                  hover:bg-[var(--surface-muted)]
                  disabled:cursor-not-allowed disabled:opacity-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={deleting}
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-xl bg-rose-600 px-5 py-2.5
                  text-sm font-semibold text-white shadow-sm
                  transition hover:bg-rose-700
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                {deleting ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete Message
                  </>
                )}
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeleteMessageModal;
