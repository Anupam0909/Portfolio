import { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Cube data structure
interface CubeData {
  id: number;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  depth: number; // 0 = far, 1 = close
  rotationSpeed: [number, number, number];
  floatOffset: number;
  floatSpeed: number;
}

// Generate random cubes with varied properties - fills the entire background with 40 cubes
const generateCubes = (count: number = 40): CubeData[] => {
  const cubes: CubeData[] = [];
  
  for (let i = 0; i < count; i++) {
    const depth = Math.random(); // 0 = far, 1 = close
    const scale = 0.4 + depth * 1.2; // Closer cubes are bigger
    
    // Distribute cubes evenly across the screen in a grid-like pattern
    const rows = Math.ceil(Math.sqrt(count));
    const row = Math.floor(i / rows);
    const col = i % rows;
    
    // Add randomness to grid position
    const x = ((col / rows) - 0.5) * 24 + (Math.random() - 0.5) * 2;
    const y = ((row / rows) - 0.5) * 18 + (Math.random() - 0.5) * 2;
    const z = (depth - 0.5) * 20; // z: -10 to 10 (deeper depth range)
    
    cubes.push({
      id: i,
      position: [x, y, z] as [number, number, number],
      rotation: [
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
      ] as [number, number, number],
      scale,
      depth,
      rotationSpeed: [
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.5,
      ] as [number, number, number],
      floatOffset: Math.random() * Math.PI * 2,
      floatSpeed: 0.15 + Math.random() * 0.5,
    });
  }
  
  return cubes;
};

// Individual Cube Component
interface CubeProps {
  data: CubeData;
  scrollProgressRef: React.MutableRefObject<number>;
  mousePosition: THREE.Vector2;
  time: number;
}

const Cube = ({ data, scrollProgressRef, mousePosition, time }: CubeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const mainMeshRef = useRef<THREE.Mesh>(null);
  const edgeMeshRef = useRef<THREE.Mesh>(null);
  const { depth, position, rotation, scale, rotationSpeed, floatOffset, floatSpeed } = data;
  
  // Color transition based on time and scroll
  const colorCycle = useMemo(() => {
    const cycle = (Math.sin(time * 0.4 + floatOffset) + 1) / 2; // 0 to 1
    return cycle;
  }, [time, floatOffset]);
  
  // Neon blue primary colors (brighter, more vibrant)
  const primaryColor = new THREE.Color("#00d4ff"); // bright cyan/neon blue
  const secondaryColor = new THREE.Color("#0066cc"); // deeper blue
  const glowColor = new THREE.Color("#00ffff"); // electric cyan
  const neonColor = new THREE.Color("#00ff88"); // neon green-blue accent
  
  // Interpolate between colors based on cycle - NEON FILLED
  const baseColor = useMemo(() => {
    // Start with a bright neon base
    const color = secondaryColor.clone().lerp(primaryColor, 0.5 + colorCycle * 0.5);
    // Add neon glow - much brighter fill
    color.lerp(neonColor, colorCycle * 0.2);
    // Keep cubes visible - less darkening for depth
    color.multiplyScalar(0.5 + depth * 0.3);
    return color;
  }, [colorCycle, depth]);
  
  // Edge glow color - brighter neon
  const edgeColor = useMemo(() => {
    const color = glowColor.clone();
    color.lerp(neonColor, colorCycle * 0.3);
    // Much brighter edges for neon effect
    color.multiplyScalar(0.6 + colorCycle * 0.4);
    return color;
  }, [colorCycle, depth]);
  
  // Parallax multiplier based on depth
  const parallaxMultiplier = 0.3 + depth * 0.7; // Far cubes move less
  
  useFrame(({ clock }) => {
    if (!groupRef.current || !mainMeshRef.current || !edgeMeshRef.current) return;
    
    const elapsedTime = clock.getElapsedTime();
    
    // Read scroll progress directly in useFrame for real-time responsiveness
    const scrollFactor = scrollProgressRef.current;
    
    // Gravity effect - cubes fall faster when scrolling in mid-section
    // Strongest gravity at 20-70% scroll
    const gravityEffect = Math.min(1, Math.max(0, (scrollFactor - 0.2) / 0.5));
    
    // Base idle animation
    const floatY = Math.sin(elapsedTime * floatSpeed + floatOffset) * 0.3;
    
    // Scroll-based downward movement (gravity)
    const gravityDrop = gravityEffect * 2 * (1 - depth * 0.3);
    
    // Mouse parallax
    const mouseParallaxX = mousePosition.x * 0.5 * parallaxMultiplier;
    const mouseParallaxY = -mousePosition.y * 0.3 * parallaxMultiplier;
    
    // Apply position to group
    groupRef.current.position.x = position[0] + mouseParallaxX;
    groupRef.current.position.y = position[1] + floatY - gravityDrop + mouseParallaxY;
    groupRef.current.position.z = position[2];
    
    // Apply rotation (idle + scroll acceleration)
    const rotationMultiplier = 1 + gravityEffect * 1.5;
    groupRef.current.rotation.x = rotation[0] + elapsedTime * rotationSpeed[0] * rotationMultiplier;
    groupRef.current.rotation.y = rotation[1] + elapsedTime * rotationSpeed[1] * rotationMultiplier;
    groupRef.current.rotation.z = rotation[2] + elapsedTime * rotationSpeed[2] * rotationMultiplier;
    
    // Subtle scale pulsing
    const scalePulse = 1 + Math.sin(elapsedTime * 0.5 + floatOffset) * 0.03;
    groupRef.current.scale.setScalar(scale * scalePulse);
    
    // Update main material color
    const mainMat = mainMeshRef.current.material as THREE.MeshPhongMaterial;
    if (mainMat) {
      mainMat.color.copy(baseColor);
    }
    
    // Update edge material color
    const edgeMat = edgeMeshRef.current.material as THREE.MeshBasicMaterial;
    if (edgeMat) {
      edgeMat.color.copy(edgeColor);
      edgeMat.opacity = 0.3 + colorCycle * 0.4;
    }
  });
  
  // Create geometry and materials
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  
  // Main cube material - NEON FILLED glass/glow
  const mainMaterial = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        transparent: true,
        opacity: 0.4 + depth * 0.3, // More opaque for visible fill
        shininess: 100, // High shine for neon effect
        specular: new THREE.Color("#00ffff"), // Cyan specular
        emissive: new THREE.Color("#0066ff"), // Blue emissive glow
        emissiveIntensity: 0.3 + colorCycle * 0.3, // Pulsing emissive
        side: THREE.FrontSide,
      }),
    [depth, colorCycle]
  );
  
  // Edge glow material - brighter neon wireframe
  const edgeMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.7, // Brighter edges
        wireframe: true,
      }),
    []
  );
  
  // Create edges geometry (slightly larger for glow effect)
  const edgesGeometry = useMemo(() => new THREE.BoxGeometry(1.05, 1.05, 1.05), []);
  
  return (
    <group ref={groupRef}>
      {/* Main cube */}
      <mesh ref={mainMeshRef} geometry={geometry} material={mainMaterial} />
      {/* Edge glow as wireframe */}
      <mesh ref={edgeMeshRef} geometry={edgesGeometry} material={edgeMaterial} />
    </group>
  );
};

// Main CubeBackground Component
export const CubeBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useRef(new THREE.Vector2(0, 0));
  const scrollProgressRef = useRef(0);
  const frameIdRef = useRef(0);
  
  // Get scroll progress with proper calculation
  const getScrollProgress = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight <= 0) return 0;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    return Math.min(1, Math.max(0, scrollTop / scrollHeight));
  }, []);
  
  // Animation loop to update scroll progress continuously
  useEffect(() => {
    const updateScroll = () => {
      scrollProgressRef.current = getScrollProgress();
      frameIdRef.current = requestAnimationFrame(updateScroll);
    };
    
    // Initial update
    scrollProgressRef.current = getScrollProgress();
    
    // Start animation loop
    frameIdRef.current = requestAnimationFrame(updateScroll);
    
    return () => {
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
    };
  }, [getScrollProgress]);
  
  // Mouse move handler
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    mousePosition.current.set(x, y);
  }, []);
  
  // Set up mouse listener
  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);
  
  // Force re-render when scroll changes using a state-based approach
  const [, forceUpdate] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      scrollProgressRef.current = getScrollProgress();
      forceUpdate((n: number) => n + 1); // Trigger re-render
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [getScrollProgress]);
  
  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ background: "transparent" }}
    >
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 50,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]} // Performance optimization
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <ScrollAwareScene
          scrollProgressRef={scrollProgressRef}
          mousePosition={mousePosition.current}
        />
      </Canvas>
    </div>
  );
};

// Scroll-aware Scene component that reads from ref each frame
interface ScrollAwareSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mousePosition: THREE.Vector2;
}

const ScrollAwareScene = ({ scrollProgressRef, mousePosition }: ScrollAwareSceneProps) => {
  const { clock } = useThree();
  
  // Generate 40 cubes to fill the entire background
  const cubes = useMemo(() => generateCubes(40), []);
  
  // Multiple lights for 3D depth effect with different colors
  const ambientLight = useMemo(() => {
    return new THREE.AmbientLight(0xffffff, 0.3);
  }, []);
  
  // Main cyan directional light
  const directionalLight = useMemo(() => {
    const light = new THREE.DirectionalLight(0x00d4ff, 0.6);
    light.position.set(8, 12, 8);
    return light;
  }, []);
  
  // Blue point light from top-left
  const pointLight1 = useMemo(() => {
    const light = new THREE.PointLight(0x0066ff, 0.8, 30);
    light.position.set(-10, 8, 5);
    return light;
  }, []);
  
  // Cyan point light from top-right
  const pointLight2 = useMemo(() => {
    const light = new THREE.PointLight(0x00ffff, 0.6, 25);
    light.position.set(10, 6, 3);
    return light;
  }, []);
  
  // Green-blue point light from bottom
  const pointLight3 = useMemo(() => {
    const light = new THREE.PointLight(0x00ff88, 0.4, 20);
    light.position.set(0, -8, 4);
    return light;
  }, []);
  
  // Purple accent light for depth
  const pointLight4 = useMemo(() => {
    const light = new THREE.PointLight(0x8800ff, 0.3, 25);
    light.position.set(-5, -5, -5);
    return light;
  }, []);
  
  // Update lights based on scroll (darker at bottom)
  useFrame(() => {
    const scrollFactor = scrollProgressRef.current;
    
    // Darken lights at bottom (70-100% scroll)
    const darkFactor = Math.max(0, (scrollFactor - 0.7) / 0.3);
    const lightIntensity = 1 - darkFactor * 0.5;
    
    directionalLight.intensity = 0.6 * lightIntensity;
    ambientLight.intensity = 0.3 * lightIntensity;
    pointLight1.intensity = 0.8 * lightIntensity;
    pointLight2.intensity = 0.6 * lightIntensity;
    pointLight3.intensity = 0.4 * lightIntensity;
    pointLight4.intensity = 0.3 * lightIntensity;
  });
  
  // Note: Individual Cube components handle their own animation
  // by reading from scrollProgressRef directly in their useFrame hooks
  
  return (
    <>
      {/* Lights - Multiple colored lights for 3D depth effect */}
      <primitive object={ambientLight} />
      <primitive object={directionalLight} />
      <primitive object={pointLight1} />
      <primitive object={pointLight2} />
      <primitive object={pointLight3} />
      <primitive object={pointLight4} />
      
      {/* Cubes with scroll-aware animation */}
      <ScrollCubeGroup
        cubes={cubes}
        scrollProgressRef={scrollProgressRef}
        mousePosition={mousePosition}
        clock={clock}
      />
    </>
  );
};

// Group component that handles scroll-aware cube animation
interface ScrollCubeGroupProps {
  cubes: CubeData[];
  scrollProgressRef: React.MutableRefObject<number>;
  mousePosition: THREE.Vector2;
  clock: THREE.Clock;
}

const ScrollCubeGroup = ({ cubes, scrollProgressRef, mousePosition, clock }: ScrollCubeGroupProps) => {
  return (
    <>
      {cubes.map((cube) => (
        <Cube
          key={cube.id}
          data={cube}
          scrollProgressRef={scrollProgressRef}
          mousePosition={mousePosition}
          time={clock.getElapsedTime()}
        />
      ))}
    </>
  );
};
