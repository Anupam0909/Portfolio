import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const aboutText = `I'm a passionate .NET Backend Developer with hands-on experience in building enterprise-grade applications. My expertise spans across designing and implementing RESTful APIs, microservices architectures, and seamless third-party integrations.

I believe in writing clean, maintainable code that stands the test of time. Whether it's optimizing database queries, implementing secure authentication flows, or automating deployment pipelines, I approach every challenge with a problem-solving mindset.

When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.`;

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const paragraphs = aboutText.split("\n\n");

  return (
    <section id="about" className="py-32 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          className="max-w-3xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="caption">About Me</span>
            <h2 className="h2 mt-4 mb-6">
              <span className="gradient-text">Who I Am</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          {/* About Content */}
          <div className="space-y-6">
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                variants={fadeUpVariants}
                className="body text-text-secondary leading-relaxed text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/10"
          >
            {[
              { value: "3+", label: "Years Experience" },
              { value: "20+", label: "Projects Completed" },
              { value: "15+", label: "Technologies" },
              { value: "100%", label: "Commitment" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="h3 gradient-text mb-2">{stat.value}</div>
                <div className="body-sm text-text-muted uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};