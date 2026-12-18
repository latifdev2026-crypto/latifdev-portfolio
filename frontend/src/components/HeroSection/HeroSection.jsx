
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Rocket,
  Download,
  Hand,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import useProfile from "../../context/useProfile";
import getAvatarUrl from "../../utils/getAvatarUrl";
import developerImage from "../../assets/avatar.png";
import ExperienceCard from "../UI/ExperienceCard/ExperienceCard";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    field: "github_url",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    field: "linkedin_url",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    field: "instagram_url",
    icon: FaInstagram,
  },
];

const DOTS = Array.from({ length: 36 }, (_, index) => index);

const isValidExternalUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
};

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const { profile, loading, error } = useProfile();

  const [avatarFailed, setAvatarFailed] = useState(false);

  const entranceTransition = {
    duration: shouldReduceMotion ? 0 : 0.7,
    ease: "easeOut",
  };

  // Reset image error when avatar changes.
  const avatarUrl = getAvatarUrl(profile?.avatar);

  useEffect(() => {
    setAvatarFailed(false);
  }, [avatarUrl]);

  // Loading State
  if (loading && !profile) {
    return (
      <section
        id="home"
        className="site-section min-h-screen"
        aria-label="Home"
      >
        <div className="site-container flex min-h-[60vh] items-center justify-center">
          <p
            className="text-text-muted"
            role="status"
          >
            Loading profile...
          </p>
        </div>
      </section>
    );
  }

  // Empty Profile State
  if (!profile) {
    return (
      <section
        id="home"
        className="site-section min-h-screen"
        aria-label="Home"
      >
        <div className="site-container flex min-h-[60vh] items-center justify-center">
          <p
            className="text-center text-text-muted"
            role="alert"
          >
            {error || "Profile information is unavailable."}
          </p>
        </div>
      </section>
    );
  }

  // Dynamic Profile Data
  const fullName = profile.full_name?.trim() || "Developer";

  const profession =
    profile.role?.trim() ||
    profile.headline?.trim() ||
    "Full-Stack Developer";

  const avatar =
    !avatarFailed && avatarUrl
      ? avatarUrl
      : developerImage;

  // Only valid external social links are displayed.
  const socialLinks = SOCIAL_LINKS
    .map((item) => ({
      ...item,
      url: profile[item.field],
    }))
    .filter((item) => isValidExternalUrl(item.url));

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="
        site-section relative isolate min-h-screen
        overflow-hidden
        pt-28 pb-32
      "
    >
      {/* Background Decorations */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          overflow-hidden
        "
        aria-hidden="true"
      >
        <div
          className="
            absolute -right-40 top-10
            size-[650px] rounded-full
            border border-brand/15
          "
        />

        <div
          className="
            absolute right-[15%] top-[10%]
            size-[430px] rounded-full
            border border-dashed border-brand/15
          "
        />

        <div
          className="
            absolute -left-20 -top-20
            size-72 rounded-full
            bg-brand/10 blur-3xl
          "
        />

        <div
          className="
            absolute right-[7%] top-[20%]
            size-24 rounded-full
            bg-brand/10 blur-xl
          "
        />

        <div
          className="
            absolute bottom-[20%] right-[4%]
            hidden size-32 rounded-full
            bg-brand/15 blur-2xl md:block
          "
        />

        <div
          className="
            absolute bottom-[12%] left-1/2
            size-16 rounded-full
            bg-brand-light/15 blur-xl
          "
        />

        {/* Dotted Pattern */}
        <div
          className="
            absolute bottom-8 right-10
            grid grid-cols-6 gap-2 opacity-30
          "
        >
          {DOTS.map((dot) => (
            <span
              key={dot}
              className="size-1.5 rounded-full bg-brand"
            />
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div
        className="
          site-container relative z-10
          grid items-center gap-20
          lg:grid-cols-2 lg:gap-16
        "
      >
        {/* Left Content */}
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            x: shouldReduceMotion ? 0 : -35,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={entranceTransition}
          className="
            order-2 flex flex-col
            items-center text-center
            lg:order-1 lg:items-start
            lg:text-left
          "
        >
          {/* Greeting */}
          <div
            className="
              mb-5 inline-flex items-center gap-2
              rounded-full border border-brand/20
              bg-brand/10 px-4 py-2
              text-sm font-semibold text-brand dark:text-white
            "
          >
            <Hand
              size={18}
              aria-hidden="true"
              className="fill-amber-500 text-amber-500"
            />

            <span>Hello, I'm</span>
          </div>

          {/* Name */}
          <h1
            id="hero-title"
            className="
              max-w-full
              text-[clamp(2rem,4.6vw,3.8rem)]
              font-black leading-tight
              tracking-tight
              text-[var(--text-primary)]
            "
          >
            <span className="text-brand-light">&lt; </span>
            {fullName}
            <span className="text-brand-light"> /&gt;</span>
          </h1>

          {/* Profession */}
          <h2
            className="
              mt-5 text-2xl font-bold
              text-brand md:text-3xl
            "
          >
            {profession}
          </h2>

          {/* Description */}
          {profile.bio && (
            <p
              className="
                mt-6 max-w-xl
                text-base leading-8
                text-[var(--text-secondary)]
                md:text-lg
                line-clamp-3
              "
            >
              {profile.bio}
            </p>
          )}

          {/* CTA Buttons */}
          <div
            className="
              mt-8 flex w-full flex-col
              items-center justify-center gap-3
              sm:w-auto sm:flex-row
              lg:justify-start
            "
          >
            <a
              href="#contact"
              className="
                group inline-flex w-full
                items-center justify-center gap-3
                rounded-full bg-brand
                px-7 py-3.5
                text-sm font-bold
                shadow-lg shadow-brand/20
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-brand-light
                hover:shadow-xl hover:shadow-brand/25
                sm:w-auto
              "
            >
              <span className="text-white">Hire Me</span>

              <Rocket
                size={18}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover:-rotate-12
                  group-hover:scale-110 text-white
                "
              />
            </a>

            {/* Download CV */}
            {profile.cv_url && (
              <a
                href={profile.cv_url}
                download
                className="
                  group inline-flex w-full
                  items-center justify-center gap-2
                  rounded-full
                  border border-[var(--border-strong)]
                  px-7 py-3.5
                  text-sm font-bold
                  text-[var(--text-primary)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-brand
                  hover:text-brand
                  sm:w-auto
                "
              >
                Download CV

                <Download
                  size={18}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                  "
                />
              </a>
            )}
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div
              className="
                mt-9 flex items-center gap-3
                lg:justify-start
              "
              aria-label="Social media links"
            >
              <span
                className="
                  mr-2 text-sm font-medium
                  text-[var(--text-muted)]
                "
              >
                Follow me on
              </span>

              {socialLinks.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile`}
                  className="
                    flex size-10 items-center
                    justify-center rounded-full
                    border border-[var(--border-color)]
                    bg-[var(--surface-bg)]
                    text-[var(--text-secondary)]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-brand
                    hover:bg-brand
                    hover:text-white
                  "
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right Content: Profile */}
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            x: shouldReduceMotion ? 0 : 35,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            ...entranceTransition,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="
            order-1 flex justify-center
            lg:order-2
          "
        >
          <div className="relative mb-14 mt-4">

            {/* Outer Circle */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -inset-8 rounded-full
                border border-brand/20
                sm:-inset-12
              "
            />

            {/* Dotted Circle */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -inset-12 rounded-full
                border border-dashed border-brand/20
                sm:-inset-20
              "
            />

            {/* Floating Decoration */}
            <div
              aria-hidden="true"
              className="
                absolute right-0 top-5 z-20
                size-5 rounded-full
                bg-brand-light
                shadow-lg shadow-brand/30
                sm:size-6
              "
            />

            {/* Profile Image */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? { y: 0 }
                  : { y: [-8, 8, -8] }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="
                relative z-10
                size-60 overflow-hidden
                rounded-full
                border-4 border-[var(--surface-bg)]
                bg-[var(--surface-muted)]
                shadow-2xl shadow-brand/15
                sm:size-80
                lg:size-[345px]
              "
            >
              <img
                key={avatar}
                src={avatar}
                alt={`${fullName} - ${profession}`}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setAvatarFailed(true)}
                className="size-full object-cover"
              />
            </motion.div>

            {/* Experience Statistics */}
            <ExperienceCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
