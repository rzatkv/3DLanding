"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function Sculpture({ still }) {
  const group = useRef(null);
  const knot = useRef(null);
  const ringInk = useRef(null);
  const ringAccent = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    if (!still) {
      group.current.rotation.y += delta * 0.14;
      if (knot.current) knot.current.rotation.z += delta * 0.05;
      if (ringInk.current) ringInk.current.rotation.z += delta * 0.12;
      if (ringAccent.current) ringAccent.current.rotation.z -= delta * 0.18;

      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -state.pointer.y * 0.16,
        0.05
      );
    }
  });

  return (
    <group ref={group}>
      <mesh ref={knot} castShadow>
        <torusKnotGeometry args={[1.08, 0.33, 220, 36, 2, 3]} />
        <meshStandardMaterial color="#e6e6e1" metalness={1} roughness={0.17} />
      </mesh>

      <mesh ref={ringInk} rotation={[1.15, 0.2, 0.35]}>
        <torusGeometry args={[1.82, 0.014, 12, 220]} />
        <meshStandardMaterial color="#12130f" metalness={0.35} roughness={0.55} />
      </mesh>

      <mesh ref={ringAccent} rotation={[0.35, 1.2, -0.5]}>
        <torusGeometry args={[1.52, 0.011, 12, 220]} />
        <meshStandardMaterial color="#ff3b00" metalness={0.2} roughness={0.4} />
      </mesh>

      <mesh position={[1.95, -1.05, 0.7]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#ff3b00" roughness={0.32} metalness={0.1} />
      </mesh>
    </group>
  );
}

export default function Scene({ still = false }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.8], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.6}
          position={[0, 5, 2]}
          scale={[8, 4, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[-5, 0, 1]}
          scale={[2.4, 7, 1]}
          color="#ff3b00"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[5, -3, -2]}
          scale={[5, 5, 1]}
          color="#cfd2c8"
        />
      </Environment>

      <Sculpture still={still} />

      <ContactShadows
        position={[0, -1.95, 0]}
        scale={9}
        resolution={512}
        opacity={0.28}
        blur={2.6}
        far={4.5}
        color="#12130f"
      />
    </Canvas>
  );
}
