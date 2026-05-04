import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    id: 1,
    role: "Software Developer",
    company: "Brandsmashers Tech",
    period: "Dec 2025 – Present",
    description: "Building ASP.NET Core backend systems with REST APIs, multi-database integrations, and enterprise integrations including SuccessFactors and Cornerstone. Implementing SFTP workflows and backend job pipelines.",
    technologies: [".NET Core", "C#", "SQL Server", "REST APIs", "SFTP"],
    current: true,
  },
  {
    id: 2,
    role: "Associate Software Developer",
    company: "Tudip Technologies",
    period: "Apr 2024 – Nov 2025",
    description: "Developed cloud-native microservices using DDD and TDD architecture. Implemented secure APIs with authentication, rate limiting, and logging. Worked with CI/CD pipelines and DevSecOps practices. Integrated Python and Node.js services with AI/LLM backends.",
    technologies: ["Microservices", "DDD", "Docker", "CI/CD", "Python", "Node.js"],
    current: false,
  },
  {
    id: 3,
    role: "Intern",
    company: "Walkover Web Solutions",
    period: "Dec 2023 – Apr 2024",
    description: "Started my professional journey building Python and Node.js backends. Developed REST APIs, learned microservices fundamentals, and mastered debugging and Git workflows.",
    technologies: ["Python", "Node.js", "REST APIs", "Git"],
    current: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="caption">Experience</span>
            <h2 className="h2 mt-4 mb-6">
              <span className="gradient-text">My Journey</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-cyan-500 to-transparent md:-translate-x-1/2" />

            {/* Timeline Items */}
            <motion.div
              variants={containerVariants}
              className="space-y-12"
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[-8px] md:left-1/2 md:-translate-x-1/2 top-0 w-4 h-4 rounded-full bg-primary-500 border-4 border-bg-primary shadow-glow" />

                  {/* Content Card */}
                  <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                    <div className="card p-6 hover:border-primary-500/30 transition-colors duration-300">
                      {/* Current Badge */}
                      {exp.current && (
                        <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-primary-400 bg-primary-500/10 border border-primary-500/20 rounded-full">
                          Current
                        </span>
                      )}

                      {/* Role */}
                      <h3 className="h5 text-text-primary mb-1">{exp.role}</h3>

                      {/* Company */}
                      <p className="text-primary-400 font-medium mb-2">{exp.company}</p>

                      {/* Period */}
                      <p className="body-sm text-text-muted mb-4">{exp.period}</p>

                      {/* Description */}
                      <p className={`body text-text-secondary mb-4 ${index % 2 !== 0 ? "md:ml-auto" : ""}`}>
                        {exp.description}
                      </p>

                      {/* Technologies */}
                      <div className={`flex flex-wrap gap-2 ${index % 2 !== 0 ? "md:justify-end" : ""}`}>
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs text-text-muted bg-white/5 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};