
import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, Moon, Sun, X } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";
import getAvatarUrl from "../../utils/getAvatarUrl";
import useProfile from "../../context/useProfile";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const { profile } = useProfile();
  const avatarUrl = getAvatarUrl(profile?.avatar);

  const { isDark, toggleDarkMode } = useTheme();

  // Track navbar scroll state and active section.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks
        .map(({ href }) => document.querySelector(href))
        .filter(Boolean);

      const currentSection = sections
        .filter((section) => section.getBoundingClientRect().top <= 140)
        .at(-1);

      if (currentSection) {
        setActiveLink(`#${currentSection.id}`);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu with Escape and prevent background scrolling.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  // Smooth section navigation.
  const handleNavClick = (event, href) => {
    event.preventDefault();

    setActiveLink(href);
    setIsMobileMenuOpen(false);

    const target = document.querySelector(href);

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const getNavLinkClass = (href) => {
    const isActive = activeLink === href;

    return `
      relative rounded-lg px-3 py-2
      text-sm font-semibold capitalize
      transition-colors duration-200
      ${isActive
        ? "text-brand"
        : "text-[var(--text-secondary)] hover:text-brand"
      }
    `;
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className={`
          fixed inset-x-0 top-0 z-50
          transition-all duration-300
          ${isScrolled
            ? "navbar-glass backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
          }
        `}
      >
        <nav
          aria-label="Main navigation"
          className="site-container px-4 sm:px-6 lg:px-8"
        >
          <div className="flex h-16 items-center justify-between md:h-20">

            {/* Brand */}
            <a
              href="#home"
              onClick={(event) => handleNavClick(event, "#home")}
              aria-label="LatifDEV home"
              className="group flex shrink-0 items-center gap-2.5"
            >
              <Code2
                size={27}
                strokeWidth={2.4}
                className="text-brand transition-transform duration-300 group-hover:rotate-6"
              />

              <span className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                Latif
                <span className="text-brand">DEV</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) =>
                    handleNavClick(event, link.href)
                  }
                  aria-current={
                    activeLink === link.href ? "location" : undefined
                  }
                  className={getNavLinkClass(link.href)}
                >
                  {link.name}

                  {activeLink === link.href && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-brand"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Profile Avatar */}
              {avatarUrl && (
                <img
                  src={avatarUrl}
                  alt={profile?.full_name || "Profile"}
                  loading="lazy"
                  decoding="async"
                  className="
      size-9 rounded-full
      border-2 border-[var(--border-color)]
      object-cover
      transition-all duration-300
      hover:border-brand
      sm:size-10
    "
                />
              )}
              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
                title={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
                className="
                  flex size-10 items-center justify-center
                  rounded-xl border border-transparent
                  text-[var(--text-secondary)]
                  transition-all duration-200
                  hover:border-[var(--border-color)]
                  hover:bg-[var(--surface-muted)]
                  hover:text-brand
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-brand
                "
              >
                {isDark ? (
                  <Sun size={19} className="text-amber-400" />
                ) : (
                  <Moon size={19} />
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() =>
                  setIsMobileMenuOpen((previous) => !previous)
                }
                aria-label={
                  isMobileMenuOpen ? "Close navigation" : "Open navigation"
                }
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
                className="
                  flex size-10 items-center justify-center
                  rounded-xl text-[var(--text-primary)]
                  transition-colors hover:bg-[var(--surface-muted)]
                  hover:text-brand md:hidden
                "
              >
                {isMobileMenuOpen ? (
                  <X size={23} />
                ) : (
                  <Menu size={23} />
                )}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm md:hidden"
          >
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 size-full cursor-default"
            />

            {/* Menu Panel */}
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="
                absolute inset-x-4 top-20
                max-h-[calc(100dvh-6rem)] overflow-y-auto
                rounded-2xl border border-[var(--border-color)]
                bg-[var(--surface-bg)] p-4
                shadow-2xl
              "
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) =>
                      handleNavClick(event, link.href)
                    }
                    aria-current={
                      activeLink === link.href ? "location" : undefined
                    }
                    className={`
                      rounded-xl px-4 py-3
                      text-sm font-semibold
                      transition-colors duration-200
                      ${activeLink === link.href
                        ? "bg-brand/10 text-brand"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-brand"
                      }
                    `}
                  >
                    <span className="text-bold">{link.name}</span>
                  </a>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
