
import { motion } from "framer-motion";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaLayerGroup,
} from "react-icons/fa";
import { useInView } from "react-intersection-observer";

import SectionHeading from "../shared/SectionHeading/SectionHeading";
import useProfile from "../../context/useProfile";
import getAvatarUrl from "../../utils/getAvatarUrl";

import developerImage from "../../assets/hero.jpg";

const SERVICES = [
  {
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces with React, JavaScript, and Tailwind CSS.",
  },
  {
    icon: FaServer,
    title: "Backend Development",
    description:
      "Developing RESTful APIs and server-side applications using Node.js and Express.js.",
  },
  {
    icon: FaDatabase,
    title: "Database Management",
    description:
      "Designing relational databases and managing application data with MySQL.",
  },
  {
    icon: FaLayerGroup,
    title: "Full Stack Development",
    description:
      "Connecting frontend and backend systems to build complete and maintainable web applications.",
  },
];

const About = () => {
  const { profile, loading } = useProfile();

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const avatar = getAvatarUrl(profile?.avatar) || developerImage;

  const fullName = profile?.full_name || "Full Stack Developer";

  const headline =
    profile?.headline || "Junior Full Stack Developer";

  const bio =
    profile?.bio ||
    "I build modern, responsive, and scalable web applications using React, Node.js, Express.js, and MySQL.";

  const cvUrl = profile?.cv_url;

  return (
    <section
      id="about"
      className="site-section scroll-mt-24"
      aria-labelledby="about-heading"
    >
      <div className="site-container">

        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <SectionHeading title="About Me" />
        </motion.div>

        {/* About Content */}
        <div className="flex flex-col items-center gap-12 lg:flex-row">

          {/* Profile Image */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative mx-auto max-w-lg">

              <div
                className="
                  absolute -left-5 -top-5
                  size-28 rounded-2xl
                  bg-brand/15 blur-2xl
                "
                aria-hidden="true"
              />

              <div
                className="
                  relative overflow-hidden rounded-2xl
                  border border-[var(--border-color)]
                  bg-[var(--surface-bg)] p-1
                "
              >
                <img
                  src={avatar}
                  alt={`${fullName} - ${headline}`}
                  loading="lazy"
                  decoding="async"
                  className="
                    h-[300px] w-full rounded-xl
                    object-cover
                    transition-transform duration-500
                    hover:scale-[1.02]
                    sm:h-[400px]
                  "
                />
              </div>

              <div
                className="
                  absolute -bottom-5 -right-5
                  size-28 rounded-full
                  bg-brand/15 blur-2xl
                "
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Profile Information */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="w-full lg:w-1/2"
          >
            <span
              className="
                mb-3 inline-flex rounded-full
                border border-brand/20
                bg-brand/10 px-4 py-1.5
                text-sm font-semibold text-brand
              "
            >
              {headline}
            </span>

            <h3
              id="about-heading"
              className="
                mb-5 text-2xl font-bold
                text-[var(--text-primary)]
                sm:text-3xl
              "
            >
              Who Am I?
            </h3>

            <p
              className="
                whitespace-pre-line
                text-base leading-8
                text-[var(--text-secondary)]
              "
            >
              {loading
                ? "Loading profile information..."
                : bio}
            </p>
            <p
              className="
                mt-4 text-base leading-8
                text-[var(--text-secondary)]
              "
            >
              I focus on writing clean, maintainable code,
              solving practical problems, and building
              reliable user experiences.
            </p>
            {/* Profile Details */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div
                className="
                  rounded-xl border border-[var(--border-color)]
                  bg-[var(--surface-bg)] p-4
                "
              >
                <span className="mb-2 block text-sm text-[var(--text-muted)]">
                  Full Name
                </span>

                <span className="font-semibold text-[var(--text-primary)]">
                  {fullName}
                </span>
              </div>

              <div
                className="
                  rounded-xl border border-[var(--border-color)]
                  bg-[var(--surface-bg)] p-4
                "
              >
                <span className="mb-2 block text-sm text-[var(--text-muted)]">
                  Professional Role
                </span>

                <span className="font-semibold text-[var(--text-primary)]">
                  {profile?.role || "Full Stack Developer"}
                </span>
              </div>

            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-4">

              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center justify-center
                    rounded-full bg-brand px-6 py-3
                    text-sm font-semibold
                    shadow-lg shadow-brand/20
                    transition-all duration-300
                    hover:-translate-y-1 hover:shadow-brand/30
                    focus-visible:outline-none
                    focus-visible:ring-2 focus-visible:ring-brand
                    focus-visible:ring-offset-2
                  "
                >
                  <span className="text-white">View Resume</span>
                </a>
              )}

              <a
                href="#contact"
                className="
                  inline-flex items-center justify-center
                  rounded-full border border-[var(--border-color)]
                  px-6 py-3 text-sm font-semibold
                  text-[var(--text-primary)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-brand
                  hover:text-brand
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-brand
                "
              >
                Contact Me
              </a>

            </div>
          </motion.div>
        </div>

        {/* Services */}
        <div className="mt-24">

          <SectionHeading title="What I Do" />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {SERVICES.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ y: 30, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                  }}
                  whileHover={{ y: -6 }}
                  className="
                    rounded-2xl border border-[var(--border-color)]
                    bg-[var(--surface-bg)] p-6
                    text-center
                    transition-shadow duration-300
                    hover:shadow-xl hover:shadow-brand/5
                  "
                >
                  <div
                    className="
                      mx-auto mb-5 flex size-14
                      items-center justify-center
                      rounded-xl bg-brand/10 text-brand
                    "
                  >
                    <Icon size={25} />
                  </div>

                  <h4
                    className="
                      mb-3 text-lg font-bold
                      text-[var(--text-primary)]
                    "
                  >
                    {service.title}
                  </h4>

                  <p
                    className="
                      text-sm leading-7
                      text-[var(--text-secondary)]
                    "
                  >
                    {service.description}
                  </p>
                </motion.article>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
