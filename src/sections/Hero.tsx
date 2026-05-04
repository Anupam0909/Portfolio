import { motion } from "framer-motion";
import { Link as LinkScroll } from "react-scroll";

const techStack = [
  ".NET",
  "C#",
  "ASP.NET Core",
  "SQL Server",
  "PostgreSQL",
  "Docker",
  "Microservices",
  "REST APIs",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const floatingVariants = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: [0.42, 0, 0.58, 1] as const,
    },
  },
};

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <motion.div
        className="container relative z-10 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Caption */}
        <motion.div variants={itemVariants}>
          <span className="caption inline-block mb-6">
            Portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="h1 mb-6"
        >
          <span className="text-text-primary">Anupam Singh</span>
          <br />
          <span className="gradient-text">Chouhan</span>
        </motion.h1>

        {/* Role */}
        <motion.div variants={itemVariants}>
          <h2 className="h4 mb-8 text-text-secondary">
            .NET Backend Developer
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="body-lg max-w-2xl mx-auto mb-12 text-text-secondary"
        >
          Building scalable APIs, microservices, and enterprise integrations with a focus on performance, security, and clean architecture.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <LinkScroll to="projects" offset={-80} spy smooth>
            <button className="btn-primary min-w-[160px]">
              View My Work
            </button>
          </LinkScroll>
          <LinkScroll to="contact" offset={-80} spy smooth>
            <button className="btn-secondary min-w-[160px]">
              Get In Touch
            </button>
          </LinkScroll>
        </motion.div>

        {/* Floating Tech Stack Tags */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech}
              className="px-4 py-2 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-sm font-medium backdrop-blur-sm"
              variants={floatingVariants}
              animate="float"
              style={{
                animationDelay: `${index * 0.3}s`,
              }}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};