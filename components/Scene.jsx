"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

function Crystal() {
  const core = useRef(null);
  const wire = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (core.current) {
      core.current.rotation.y += delta * 0.35;
      core.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }

    if (wire.current) {
      wire.current.rotation.y -= delta * 0.18;
      wire.current.rotation.z = Math.cos(t * 0.3) * 0.15;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <group>
        <mesh ref={core} scale={1.55}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#7c5cff"
            emissive="#3b1d8f"
            emissiveIntensity={0.55}
            roughness={0.16}
            metalness={0.85}
            distort={0.32}
            speed={1.6}
          />
        </mesh>

        <mesh ref={wire} scale={1.95}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

function Orbits() {
  const group = useRef(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.5;
  });

  const dots = [
    { pos: [2.4, 0.4, 0], color: "#22d3ee", size: 0.11 },
    { pos: [-2.3, -0.6, 0.4], color: "#f472b6", size: 0.09 },
    { pos: [0.3, 2.3, -0.5], color: "#a78bfa", size: 0.1 },
    { pos: [-0.6, -2.2, 0.6], color: "#38bdf8", size: 0.08 },
    { pos: [1.9, -1.7, -0.3], color: "#e879f9", size: 0.07 },
  ];

  return (
    <group ref={group} rotation={[0.5, 0, 0.2]}>
      {dots.map((dot, i) => (
        <mesh key={i} position={dot.pos}>
          <sphereGeometry args={[dot.size, 20, 20]} />
          <meshStandardMaterial
            color={dot.color}
            emissive={dot.color}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParallaxGroup({ children }) {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.35,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.25,
      0.04
    );
  });

  return <group ref={group}>{children}</group>;
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-5, -3, -2]} intensity={40} color="#7c5cff" />
      <pointLight position={[4, 2, 3]} intensity={25} color="#22d3ee" />

      <ParallaxGroup>
        <Crystal />
        <Orbits />
      </ParallaxGroup>

      <Sparkles
        count={70}
        scale={7}
        size={2.2}
        speed={0.35}
        opacity={0.75}
        color="#8be9fd"
      />
      <Stars
        radius={70}
        depth={40}
        count={2200}
        factor={3.5}
        saturation={0}
        fade
        speed={0.8}
      />
    </Canvas>
  );
}
