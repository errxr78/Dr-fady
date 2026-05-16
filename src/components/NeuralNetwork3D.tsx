"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";

function NeuralShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      {/* Outer neural distortion */}
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.5}>
        <MeshDistortMaterial
          color="#0D9488"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          wireframe
          opacity={0.3}
          transparent
        />
      </Sphere>

      {/* Inner glowing core */}
      <Sphere args={[0.8, 32, 32]}>
        <meshStandardMaterial
          color="#CCFBF1"
          emissive="#0D9488"
          emissiveIntensity={2}
          roughness={0.4}
          metalness={0.2}
          transparent
          opacity={0.8}
        />
      </Sphere>

      {/* Synaptic sparks */}
      <Sparkles
        count={200}
        scale={4}
        size={2}
        speed={0.4}
        opacity={0.5}
        color="#0D9488"
      />
    </Float>
  );
}

export default function NeuralNetwork3D() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-60 mix-blend-screen" style={{ zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#0D9488" />
        <NeuralShape />
      </Canvas>
    </div>
  );
}
