import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaPhone,
  FaEnvelope,
  FaGithub,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
  FaPaperPlane,
} from "react-icons/fa";
import messageService from "../../services/messageService";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // Automatically dismiss successful submission feedback after 4.5 seconds.
  // Error messages stay visible until the user edits the form.
  useEffect(() => {
    if (status.type !== "success") return undefined;

    const timeoutId = window.setTimeout(() => {
      setStatus({ type: "", text: "" });
    }, 4500);

    return () => window.clearTimeout(timeoutId);
  }, [status.type, status.text]);

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "moh.latifahmadi@gmail.com",
      link: "mailto:moh.latifahmadi@gmail.com",
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: "+93775066691",
      link: "tel:+93775066691",
    },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: "GitHub",
      url: "https://github.com/latifdev2026-crypto",
    },
  ];

  const changeHandler = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status.text) {
      setStatus({ type: "", text: "" });
    }
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await messageService.create(formData);

      if (!response?.success) {
        throw new Error(
          response?.message || "Failed to send your message."
        );
      }

      setStatus({
        type: "success",
        text: response.message || "Your message has been sent successfully!",
      });
      setFormData(initialForm);
    } catch (error) {
      setStatus({
        type: "error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Failed to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 " +
    "outline-none transition placeholder:text-gray-400 " +
    "focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand)]/20 " +
    "dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500";

  return (
    <section
      id="contact"
      className="site-section site-section--muted scroll-mt-24"
    >
      <div className="site-container">
        <motion.div
          ref={ref}
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-2xl font-bold text-[var(--color-brand)] sm:text-4xl dark:text-white">
            Contact Me
          </h2>
          <p className="mt-4 text-sm text-gray-600/70 sm:text-[1.1rem]
           dark:text-gray-400">
            Have a project in mind? Let&apos;s work together!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact information */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              Contact Information
            </h3>

            <p className="mb-8 text-gray-600/70 dark:text-gray-400">
              Feel free to reach out for inquiries, collaboration opportunities,
              or just to say hello. I&apos;ll get back to you as soon as possible.
            </p>

            <div className="mb-8 space-y-6">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.label}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[var(--color-brand)] to-[var(--color-brand-light)] text-white">
                    <info.icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                      {info.label}
                    </p>

                    <a
                      href={info.link}
                      className="break-all text-sm text-gray-700 transition hover:text-[var(--color-brand)] dark:text-gray-300"
                    >
                      {info.value}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  title={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="flex h-11 w-11 items-center justify-center rounded-lg
                   bg-gradient-to-r from-[var(--color-brand)] to-[var(--color-brand-light)]
                  shadow-md transition-all
       hover:shadow-lg
                     dark:bg-gray-900 dark:text-gray-400"
                >
                  <social.icon size={20} className="text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form
              onSubmit={submitHandler}
              className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-lg shadow-gray-900/5 backdrop-blur-md sm:p-8 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/10"
            >
              <div className="mb-7">
                <span className="mb-3 inline-flex items-center rounded-full bg-[var(--color-brand)]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-brand)] dark:bg-[var(--color-brand)]/15 dark:text-[var(--color-brand-light)]">
                  Let&apos;s talk
                </span>
                <h3 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">
                  Send Me a Message
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  Have a question or an idea? Fill out the form below and I&apos;ll
                  get back to you.
                </p>
                <div className="mt-5 h-px w-full bg-gray-100 dark:bg-gray-800" />
              </div>

              {/* Feedback is displayed in the form card, above the fields. */}
              {status.text && (
                <motion.div
                  key={`${status.type}-${status.text}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live={status.type === "error" ? "assertive" : "polite"}
                  className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                    status.type === "success"
                      ? "border-green-200 bg-green-50 text-green-800 dark:border-green-900/70 dark:bg-green-950/30 dark:text-green-300"
                      : "border-red-200 bg-red-50 text-red-800 dark:border-red-900/70 dark:bg-red-950/30 dark:text-red-300"
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {status.type === "success" ? (
                      <FaCheckCircle size={16} />
                    ) : (
                      <FaExclamationCircle size={16} />
                    )}
                  </span>
                  <p>{status.text}</p>
                </motion.div>
              )}

              <div className="mb-6">
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold tracking-wide text-gray-700 dark:text-gray-200"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={changeHandler}
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Type your name..."
                  className={inputClassName}
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold tracking-wide text-gray-700 dark:text-gray-200"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={changeHandler}
                  required
                  maxLength={100}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClassName}
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold tracking-wide text-gray-700 dark:text-gray-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={changeHandler}
                  required
                  maxLength={200}
                  placeholder="What is this about?"
                  className={inputClassName}
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold tracking-wide text-gray-700 dark:text-gray-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={changeHandler}
                  required
                  maxLength={10000}
                  rows={5}
                  placeholder="Write your message..."
                  className={`${inputClassName} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-brand)] to-[var(--color-brand-light)] px-5 py-3 font-medium text-white transition-all hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
