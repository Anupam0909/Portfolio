import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    id: 1,
    title: "Cloud-Native Microservice API",
    description: "A scalable microservices architecture with JWT authentication, rate limiting, and comprehensive logging. Built with ASP.NET Core and deployed using Docker containers.",
    technologies: ["ASP.NET Core", "Docker", "JWT", "Redis", "PostgreSQL"],
    features: [
      "Scalable microservices architecture",
      "JWT-based authentication & authorization",
      "Rate limiting & request logging",
      "Container orchestration ready",
    ],
    icon: "🔧",
  },
  {
    id: 2,
    title: "AI Model Integration Service",
    description: "Backend service for integrating LLM-based APIs with automation workflows. Handles complex data processing pipelines and real-time AI model interactions.",
    technologies: ["C#", "Python", "REST APIs", "Azure", "OpenAI"],
    features: [
      "LLM-based backend APIs",
      "Automation workflow orchestration",
      "Real-time data processing",
      "Multi-model support",
    ],
    icon: "🤖",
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="caption">Projects</span>
            <h2 className="h2 mt-4 mb-6">
              <span className="gradient-text">Featured Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="card group"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-cyan-500/5 to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-8">
                  {/* Icon */}
                  <div className="text-4xl mb-6 inline-block">
                    {project.icon}
                  </div>

                  {/* Title */}
                  <h3 className="h4 text-text-primary mb-4 group-hover:text-primary-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="body text-text-secondary mb-6">
                    {project.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-text-muted"
                      >
                        <span className="text-primary-400 mt-1">▹</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium text-primary-400 bg-primary-500/10 border border-primary-500/20 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6">
                      <a 
                        href="https://github.com/Anupam0909/ASP.netCore" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn-primary text-sm px-6 py-2 inline-flex items-center gap-2"
                      >
                        View Code 
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>

          {/* More Projects Coming Soon */}
          <motion.div
            variants={cardVariants}
            className="text-center mt-16"
          >
            <p className="body text-text-muted">
              More projects coming soon... 🚀
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};