"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Html,
  ContactShadows,
  useGLTF,
  Effects,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface NodeData {
  position: [number, number, number];
  type: "server" | "router" | "firewall" | "database" | "client";
  label: string;
  color: string;
  pulseSpeed: number;
}

const NODE_COLORS = {
  server: "#38BDF8",
  router: "#10B981",
  firewall: "#F59E0B",
  database: "#A855F7",
  client: "#EC4899",
};

const NODES: NodeData[] = [
  // Central cluster
  { position: [0, 0, 0], type: "server", label: "Core Server", color: NODE_COLORS.server, pulseSpeed: 1.2 },
  { position: [-4, 2, -2], type: "router", label: "Border Router", color: NODE_COLORS.router, pulseSpeed: 0.8 },
  { position: [4, 2, -2], type: "firewall", label: "FortiGate", color: NODE_COLORS.firewall, pulseSpeed: 1.0 },
  { position: [-4, -2, -2], type: "database", label: "Oracle 19c", color: NODE_COLORS.database, pulseSpeed: 0.9 },
  { position: [4, -2, -2], type: "server", label: "App Server", color: NODE_COLORS.server, pulseSpeed: 1.1 },
  // Outer ring
  { position: [-7, 4, -4], type: "router", label: "Site VPN", color: NODE_COLORS.router, pulseSpeed: 0.7 },
  { position: [7, 4, -4], type: "firewall", label: "Perimeter FW", color: NODE_COLORS.firewall, pulseSpeed: 0.9 },
  { position: [-7, -4, -4], type: "database", label: "SQL Server", color: NODE_COLORS.database, pulseSpeed: 0.8 },
  { position: [7, -4, -4], type: "server", label: "BI Server", color: NODE_COLORS.server, pulseSpeed: 1.0 },
  // Client layer
  { position: [-10, 6, -6], type: "client", label: "Warehouse 1", color: NODE_COLORS.client, pulseSpeed: 0.6 },
  { position: [10, 6, -6], type: "client", label: "Branch Office", color: NODE_COLORS.client, pulseSpeed: 0.5 },
  { position: [-10, -6, -6], type: "client", label: "Fleet GPS", color: NODE_COLORS.client, pulseSpeed: 0.7 },
  { position: [10, -6, -6], type: "client", label: "Cold Chain", color: NODE_COLORS.client, pulseSpeed: 0.6 },
];

const CONNECTIONS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], // Core to first ring
  [1, 5], [1, 6], // Router to outer
  [2, 5], [2, 6], // Firewall to outer
  [3, 7], [4, 8], // Database/App to outer
  [5, 9], [6, 10], [7, 11], [8, 12], // Outer to clients
];

function NetworkNode({
  position,
  type,
  label,
  color,
  pulseSpeed,
  index,
  mousePosition,
  scrollProgress,
}: {
  position: [number, number, number];
  type: string;
  label: string;
  color: string;
  pulseSpeed: number;
  index: number;
  mousePosition: [number, number];
  scrollProgress: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(Math.random() * Math.PI * 2);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Pulse animation
      setPulsePhase((prev) => prev + delta * pulseSpeed);
      const pulse = Math.sin(pulsePhase) * 0.15 + 1;
      meshRef.current.scale.setScalar(pulse);

      // Mouse parallax
      const [mx, my] = mousePosition;
      const parallaxStrength = 0.3;
      if (groupRef.current) {
        groupRef.current.position.x = position[0] + mx * parallaxStrength * (index % 3 + 1) * 0.1;
        groupRef.current.position.y = position[1] - my * parallaxStrength * (index % 3 + 1) * 0.1;
        groupRef.current.position.z = position[2] + scrollProgress * 2;
      }

      // Subtle rotation
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  const geometry = type === "server" ? (
    <boxGeometry args={[1.2, 0.8, 1.2]} />
  ) : type === "router" ? (
    <octahedronGeometry args={[0.7, 0]} />
  ) : type === "firewall" ? (
    <dodecahedronGeometry args={[0.7, 0]} />
  ) : type === "database" ? (
    <cylinderGeometry args={[0.7, 0.7, 1.4, 8]} />
  ) : (
    <sphereGeometry args={[0.5, 16, 16]} />
  );

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        {geometry}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.6 : 0.3}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={0.9}
        />
      </mesh>
      <Html
        position={[0, 1.8, 0]}
        fullscreen
        distanceFactor={10}
        zIndexRange={[100, 200]}
        occlude={false}
      >
        <div
          className={`font-mono text-xs px-2 py-1 rounded bg-[rgb(var(--card))] border border-[rgb(var(--border))] backdrop-blur-sm whitespace-nowrap transition-all duration-300 ${
            hovered
              ? "opacity-100 scale-100 text-[rgb(var(--primary))] border-[rgb(var(--primary))] shadow-[0_0_15px_rgba(56,189,248,0.4)]"
              : "opacity-0 scale-90 pointer-events-none"
          }`}
        >
          {label}
        </div>
      </Html>
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.3}
        scale={2}
        blur={2}
        color={color}
      />
    </group>
  );
}

function ConnectionLine({
  start,
  end,
  color = "#38BDF8",
  scrollProgress,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  scrollProgress: number;
}) {
  const lineRef = useRef<THREE.Line>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.to(progress, {
      duration: 2,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => setProgress(self.progress),
      },
    });
  }, []);

  useFrame((state, delta) => {
    if (lineRef.current) {
      const positions = lineRef.current.geometry.attributes.position.array as Float32Array;
      const time = state.clock.getElapsedTime();

      // Animated flow along the line
      for (let i = 0; i < positions.length; i += 3) {
        const t = (positions[i + 2] - start[2]) / (end[2] - start[2]);
        const flow = Math.sin(time * 3 - t * Math.PI * 4) * 0.5 + 0.5;
        positions[i + 1] += Math.sin(time * 2 + t * 10) * 0.002;
      }
      lineRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const midZ = (start[2] + end[2]) / 2;
  const points = [
    new THREE.Vector3(start[0], start[1], start[2]),
    new THREE.Vector3(
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2 + Math.sin(scrollProgress * Math.PI * 2) * 0.5,
      midZ
    ),
    new THREE.Vector3(end[0], end[1], end[2]),
  ];

  const curve = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(curve, 20, 0.03, 8, false);

  return (
    <mesh ref={lineRef} geometry={geometry}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function ParticleField({ count = 200 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.002;
      pointsRef.current.rotation.x += delta * 0.001;

      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(state.clock.getElapsedTime() + i) * 0.0005;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const radius = 15 + Math.random() * 10;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi) - 5;

    const colorChoice = Math.random();
    if (colorChoice < 0.4) {
      colors[i * 3] = 56 / 255;
      colors[i * 3 + 1] = 189 / 255;
      colors[i * 3 + 2] = 248 / 255;
    } else if (colorChoice < 0.7) {
      colors[i * 3] = 16 / 255;
      colors[i * 3 + 1] = 185 / 255;
      colors[i * 3 + 2] = 129 / 255;
    } else {
      colors[i * 3] = 245 / 255;
      colors[i * 3 + 1] = 158 / 255;
      colors[i * 3 + 2] = 11 / 255;
    }

    sizes[i] = Math.random() * 2 + 0.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  return (
    <points ref={pointsRef}>
      <shaderMaterial
        vertexShader={`
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
            gl_FragColor = vec4(vColor, alpha * 0.6);
          }
        `}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{}}
      />
      <primitive object={geometry} />
    </points>
  );
}

function AmbientGlow() {
  return (
    <>
      <pointLight position={[0, 10, 5]} color="#38BDF8" intensity={2} distance={50} decay={2} />
      <pointLight position={[0, -10, 5]} color="#10B981" intensity={1.5} distance={50} decay={2} />
      <pointLight position={[-15, 0, 0]} color="#F59E0B" intensity={1} distance={50} decay={2} />
      <ambientLight color="#090D16" intensity={0.5} />
    </>
  );
}

export function Hero3DCanvas() {
  const [mousePosition, setMousePosition] = useState<[number, number]>([0, 0]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition([x, y]);
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(Math.min(scrollY / maxScroll, 1));
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (reducedMotion) {
    return (
      <div className="w-full h-full bg-[rgb(var(--background))] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[rgb(var(--primary))] to-[rgb(var(--emerald))] opacity-20" />
          <h3 className="text-xl font-bold text-[rgb(var(--foreground))] mb-2">Infrastructure Topology</h3>
          <p className="text-[rgb(var(--muted-foreground))]">3D visualization disabled (reduced motion preference)</p>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 20], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      dpr={[1, 1.5]}
      shadows
      className="w-full h-full"
    >
      <AmbientGlow />
      <ParticleField count={150} />
      <group>
        {CONNECTIONS.map(([startIdx, endIdx], i) => (
          <ConnectionLine
            key={i}
            start={NODES[startIdx].position}
            end={NODES[endIdx].position}
            color={NODES[startIdx].color}
            scrollProgress={scrollProgress}
          />
        ))}
        {NODES.map((node, i) => (
          <NetworkNode
            key={i}
            {...node}
            index={i}
            mousePosition={mousePosition}
            scrollProgress={scrollProgress}
          />
        ))}
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.2}
        minZoom={0.5}
        maxZoom={3}
        target={[0, 0, -2]}
      />
    </Canvas>
  );
}

export default Hero3DCanvas;