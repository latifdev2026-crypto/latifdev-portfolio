import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaGitAlt,
  FaDocker,
  FaAws,
  FaFigma,
  FaCode,
} from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiCss,
  SiTailwindcss,
  SiHtml5,
  SiMysql,
  SiReactbootstrap,
  SiSass
} from "react-icons/si";
import axios from "axios";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get("http://localhost:5000/skills");
      setSkills(response.data);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      react: SiReact,
      node:SiNodedotjs,
      html: SiHtml5,
      js: SiJavascript,
      docker: FaDocker,
      aws: FaAws,
      css:  SiCss,
      bootstrap:SiReactbootstrap,
      tailwind: SiTailwindcss,
      sass:SiSass
    };
    const IconComponent = icons[iconName];
    return IconComponent ? (
      <IconComponent className="text-2xl sm:text-3xl" />
    ) : (
      <FaCode className="text-xl sm:text-2xl" />
    );
  };

  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <section id="skills" className="site-section">
      <div className="container mx-auto px-30">
        <motion.div
          ref={ref}
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-xl md:text-3xl text-indigo-500 font-bold mb-4 dark:text-white">
            Technical Skills
          </h2>
          <div className="w-30 md:w-50 h-1 bg-gradient-to-r rounded-full from-indigo-500/50 mx-auto"></div>
          <p className="text-gray-500 dark:text-gray-400 mt-4 text-md md:text-lg">
            Technologies and tools work with
          </p>
        </motion.div>

        {/* Get all categories */}
        {categories.map((category, catIndex) => (
          <div key={catIndex} className="mb-12">
            <motion.h3
              initial={{ x: -50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="text-xl sm:text-2xl text-slate-700 font-bold mb-6 dark:text-white capitalize"
            >
              {category}
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill, index) => (
                  <motion.div
                    key={index.id}
                    initial={{ y: 30, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: category * 0.1 + index * 0.05,
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg
                 hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center flex-wrap gap-4 mb-4">
                      <div className="text-indigo-600 dark:text-blue-300">
                        {getIcon(skill.icon)}
                      </div>
                      <div>
                        <h4 className="text-[0.8rem] sm:text-md text-slate-600 font-bold dark:text-white">
                          {skill.name}
                        </h4>
                        <p className="text-[0.7rem] sm:text-sm text-gray-500 dark:text-gray-400">
                          Proficiency: {skill.proficiency}
                        </p>
                      </div>
                    </div>
                    <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 sm:h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={
                              inView ? { width: `${skill.proficiency}%` } : {}
                            }
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-blue-500 h-1 sm:h-2 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}

        {/* Additional Tools Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <h3 className="text-[0.8rem] sm:text-2xl font-bold text-center mb-8 text-indigo-500 dark:text-white">
            Tools <span className="text-slate-700">&</span> Technologies I Love
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {skills.slice(0, 4).map((skill, index) => (
              <motion.div
                key={skill.id}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-2 p-4 bg-gray-50 dark:bg-gray-800
              rounded-lg hover:shadow-lg transition-all"
              >
                <div className="text-2xl sm:text-3xl text-indigo-500 dark:text-blue-400">
                  {getIcon(skill.icon)}
                </div>
                <span className="text-[0.8rem] sm:text-md font-medium text-gray-700 dark:text-white">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
