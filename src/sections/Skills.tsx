import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    category: "Languages & Frameworks",
    skills: [
      { name: "C#", level: 95 },
      { name: ".NET / .NET Core", level: 92 },
      { name: "ASP.NET Core", level: 90 },
      { name: "Python", level: 75 },
      { name: "Node.js", level: 70 },
    ],
  },
  {
    category: "Architecture & Patterns",
    skills: [
      { name: "Microservices", level: 88 },
      { name: "Clean Architecture", level: 85 },
      { name: "DDD (Domain-Driven Design)", level: 80 },
      { name: "TDD (Test-Driven Development)", level: 82 },
      { name: "REST APIs", level: 95 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "SQL Server", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 70 },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Docker", level: 85 },
      { name: "CI/CD Pipelines", level: 82 },
      { name: "SFTP", level: 78 },
    ],
  },
  {
    category: "Integrations",
    skills: [
      { name: "SuccessFactors", level: 75 },
      { name: "Cornerstone", level: 70 },
      { name: "Third-party APIs", level: 90 },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const SkillBar = ({ name, level, index }: { name: string; level: number; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-text-primary">{name}</span>
        <span className="text-sm text-text-muted">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-cyan-500 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          }}
        />
      </div>
    </div>
  );
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="caption">Skills</span>
            <h2 className="h2 mt-4 mb-6">
              <span className="gradient-text">Tech Stack</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                variants={itemVariants}
                className="card p-6"
              >
                {/* Category Title */}
                <h3 className="h6 text-text-primary mb-6 pb-3 border-b border-white/10">
                  {category.category}
                </h3>

                {/* Skills */}
                <div>
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={skillIndex + categoryIndex * 5}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};