
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";

function ChromeObject() {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x +=
      (state.pointer.y * 0.2 - group.current.rotation.x) * 0.025;

    group.current.rotation.z +=
      (-state.pointer.x * 0.2 - group.current.rotation.z) * 0.025;
  });

  return (
    <group ref={group}>
      {/* Main metallic sculpture */}
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.15, 5]} />
          <meshPhysicalMaterial
            color="#d9d9d9"
            metalness={1}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Outer ring */}
        <mesh rotation={[1.1, 0.4, 0.3]}>
          <torusGeometry args={[1.65, 0.035, 24, 120]} />
          <meshStandardMaterial
            color="#888888"
            metalness={1}
            roughness={0.15}
          />
        </mesh>

        {/* Inner ring */}
        <mesh rotation={[0.4, 1.2, 0.8]}>
          <torusGeometry args={[1.35, 0.025, 20, 100]} />
          <meshStandardMaterial
            color="#bcbcbc"
            metalness={1}
            roughness={0.18}
          />
        </mesh>

        {/* Small floating sphere */}
        <mesh position={[1.55, 0.75, 0.3]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.9}
            roughness={0.08}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function FloatingScene() {
  return (
    <div className="floating-scene">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop="always"
      >

        <ChromeObject />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
