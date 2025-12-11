"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Sphere, MeshDistortMaterial, Environment } from "@react-three/drei"
import { useRef, useMemo } from "react"
import type * as THREE from "three"

function Marble({
  position,
  scale,
  speed,
  color,
}: {
  position: [number, number, number]
  scale: number
  speed: number
  color: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const initialPosition = useMemo(() => position, [position])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = initialPosition[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
      meshRef.current.position.x = initialPosition[0] + Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.2
      meshRef.current.rotation.x += 0.001 * speed
      meshRef.current.rotation.y += 0.002 * speed
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0}
        metalness={0.9}
        roughness={0.1}
        distort={0.1}
        speed={0.5}
      />
    </Sphere>
  )
}

function Marbles() {
  const marbleData = useMemo(
    () => [
      { position: [-4, 2, -5] as [number, number, number], scale: 1.2, speed: 0.3, color: "#c0c0c0" },
      { position: [3, -1, -3] as [number, number, number], scale: 0.8, speed: 0.4, color: "#d4af37" },
      { position: [-2, -2, -4] as [number, number, number], scale: 1, speed: 0.25, color: "#a8a8a8" },
      { position: [4, 1, -6] as [number, number, number], scale: 1.5, speed: 0.2, color: "#c0c0c0" },
      { position: [0, 3, -4] as [number, number, number], scale: 0.6, speed: 0.35, color: "#d4af37" },
      { position: [-3, 0, -2] as [number, number, number], scale: 0.7, speed: 0.3, color: "#b8b8b8" },
      { position: [2, -3, -5] as [number, number, number], scale: 1.1, speed: 0.28, color: "#c0c0c0" },
      { position: [-5, -1, -7] as [number, number, number], scale: 1.3, speed: 0.22, color: "#d4af37" },
      { position: [5, 2, -8] as [number, number, number], scale: 0.9, speed: 0.32, color: "#a0a0a0" },
      { position: [1, 0, -3] as [number, number, number], scale: 0.5, speed: 0.4, color: "#c0c0c0" },
      { position: [-1, 2, -6] as [number, number, number], scale: 1.4, speed: 0.18, color: "#d4af37" },
      { position: [3, -2, -7] as [number, number, number], scale: 0.75, speed: 0.36, color: "#b0b0b0" },
    ],
    [],
  )

  return (
    <>
      {marbleData.map((marble, index) => (
        <Marble key={index} {...marble} />
      ))}
    </>
  )
}

export function MarbleBackground() {
  return (
    <div className="w-full h-full bg-background">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#d4af37" />
        <Marbles />
        <Environment preset="night" />
        <fog attach="fog" args={["#0a0a0a", 5, 20]} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/60 pointer-events-none" />
    </div>
  )
}
