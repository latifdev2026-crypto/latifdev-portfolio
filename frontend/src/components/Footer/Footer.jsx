
import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaArrowUp,
  FaHeart,
  FaEnvelope,
  FaCode,
} from "react-icons/fa";

const FooterSimple = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com/latifdev2026-crypto",
      icon: FaGithub,
      external: true,
    },
    {
      label: "Email",
      href: "mailto:moh.latifahmadi@gmail.com",
      icon: FaEnvelope,
      external: false,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="footer"
      className="site-section site-section--muted relative overflow-hidden border-t border-[var(--border-color)] py-4 sm:py-5"
    >
      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-48 w-48 rounded-full bg-[var(--color-brand)]/10 blur-[90px]"
      />

      <div className="site-container relative">

        {/* Top Gradient Line */}
        <div className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-[var(--color-brand)]/40 to-transparent" />

        {/* Main Footer Content */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* Brand & Description */}
          <div className="flex flex-col gap-2">
            <motion.a
              href="#home"
              whileHover={{ y: -2 }}
              className="group flex w-fit items-center gap-2.5"
              aria-label="LatifDEV Home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-light)] text-white shadow-lg shadow-[var(--color-brand)]/20 transition-transform duration-300 group-hover:rotate-6">
                <FaCode className="text-sm" />
              </span>

              <span className="text-lg font-extrabold tracking-tight text-gray-900 dark:text-white">
                Latif
                <span className="text-[var(--color-brand)]">DEV</span>
              </span>
            </motion.a>

            <p className="max-w-xs text-xs leading-5 text-gray-500 dark:text-gray-400">
              Building modern web experiences with clean code,
              creativity and passion.
            </p>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-1 text-xs font-semibold text-gray-500 transition-colors duration-200 hover:text-[var(--color-brand)] dark:text-gray-400 dark:hover:text-[var(--color-brand-light)]"
              >
                {link.label}

                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-[var(--color-brand)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map(({ label, href, icon: Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white/70 text-gray-500 shadow-sm transition-colors duration-200 hover:border-[var(--color-brand)]/40 hover:bg-[var(--color-brand)] hover:text-white dark:bg-gray-900/50 dark:text-gray-400"
              >
                <Icon className="text-sm" />
              </motion.a>
            ))}

            <div className="mx-1 h-6 w-px bg-[var(--border-color)]" />

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-light)] text-white shadow-lg shadow-[var(--color-brand)]/25 transition-shadow hover:shadow-[var(--color-brand)]/40"
            >
              <FaArrowUp className="text-sm" />
            </motion.button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3 sm:flex-row">
          <p className="text-[11px] text-gray-500 dark:text-gray-400">
            © {currentYear}{" "}
            <span className="font-bold text-gray-700 dark:text-gray-200">
              LatifDEV
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400">
            Designed & Built with
            <FaHeart className="text-[10px] text-rose-500" />
            by
            <span className="font-bold text-[var(--color-brand)]">
              LatifDEV
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSimple;
