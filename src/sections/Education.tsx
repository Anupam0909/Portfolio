import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    id: 1,
    degree: "B.Tech (Computer Science - Data Science)",
    institution: "LNCTE Bhopal",
    period: "2020 – 2024",
    description: "Focused on computer science fundamentals with a specialization in data science. Studied algorithms, data structures, machine learning, and statistical analysis.",
    highlights: [
      "Core Computer Science fundamentals",
      "Data Science specialization",
      "Machine Learning & AI courses",
      "Database Management Systems",
    ],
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-32 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="caption">Education</span>
            <h2 className="h2 mt-4 mb-6">
              <span className="gradient-text">Academic Background</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* Education Cards */}
          <motion.div
            variants={containerVariants}
            className="max-w-3xl mx-auto"
          >
            {education.map((edu) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                className="card relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      {/* Degree */}
                      <h3 className="h4 text-text-primary mb-2">{edu.degree}</h3>
                      
                      {/* Institution */}
                      <p className="text-lg text-primary-400 font-medium mb-2">{edu.institution}</p>
                    </div>

                    {/* Period Badge */}
                    <div className="flex-shrink-0">
                      <span className="inline-block px-4 py-2 text-sm font-medium text-primary-400 bg-primary-500/10 border border-primary-500/20 rounded-lg">
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="body text-text-secondary mb-6">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="grid md:grid-cols-2 gap-3">
                    {edu.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm text-text-muted"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};