import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CubeBackground } from "./CubeBackground";

export const AnimatedBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Mouse position for parallax effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  // Scroll-based transforms
  const scrollProgress = useTransform(scrollY, [0, 2000], [0, 1]);
  const glowIntensity = useTransform(scrollProgress, [0, 0.5], [0.3, 0.6]);
  
  // Mouse-based parallax with spring physics
  const mouseX = useSpring(mousePosition.x * 20, {
    stiffness: 50,
    damping: 20,
    mass: 1,
  });
  const mouseY = useSpring(mousePosition.y * 20, {
    stiffness: 50,
    damping: 20,
    mass: 1,
  });
  
  // Update springs when mouse moves
  useEffect(() => {
    mouseX.set(mousePosition.x * 20);
    mouseY.set(mousePosition.y * 20);
  }, [mousePosition, mouseX, mouseY]);
  
  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {/* 3D Cube Background Layer */}
      <CubeBackground />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14, 165, 233, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 165, 233, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      
      {/* Animated Gradient Blobs */}
      <motion.div
        className="absolute rounded-full blur-[120px]"
        animate={{
          x: [`${30 + mouseX.get()}%`, `${35 + mouseX.get()}%`, `${30 + mouseX.get()}%`],
          y: [`${20 + mouseY.get()}%`, `${25 + mouseY.get()}%`, `${20 + mouseY.get()}%`],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width: "50vw",
          height: "50vw",
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)",
          opacity: glowIntensity,
        }}
      />
      
      <motion.div
        className="absolute rounded-full blur-[120px]"
        animate={{
          x: [`${70 - mouseX.get()}%`, `${65 - mouseX.get()}%`, `${70 - mouseX.get()}%`],
          y: [`${60 - mouseY.get()}%`, `${65 - mouseY.get()}%`, `${60 - mouseY.get()}%`],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        style={{
          width: "40vw",
          height: "40vw",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)",
          opacity: glowIntensity,
        }}
      />
      
      <motion.div
        className="absolute rounded-full blur-[120px]"
        animate={{
          x: [`${50 + mouseX.get() * 0.5}%`, `${55 + mouseX.get() * 0.5}%`, `${50 + mouseX.get() * 0.5}%`],
          y: [`${80 - mouseY.get() * 0.5}%`, `${75 - mouseY.get() * 0.5}%`, `${80 - mouseY.get() * 0.5}%`],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        style={{
          width: "35vw",
          height: "35vw",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
          opacity: useTransform(glowIntensity, (v) => v * 0.8),
        }}
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary-400/20"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30 - Math.random() * 50, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6 + Math.random() * 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>
      
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Scroll Progress Indicator (subtle) */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-primary-500 via-cyan-400 to-primary-500"
        style={{
          width: useTransform(scrollProgress, (v) => `${v * 100}%`),
          opacity: 0.6,
        }}
      />
    </div>
  );
};