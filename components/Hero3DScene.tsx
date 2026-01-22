'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

// Abstract building shapes for the 3D background
function Building({ position, height, color }: { position: [number, number, number], height: number, color: string }) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
    </mesh>
  )
}

// Italian map outline representation
function MapOutline() {
  const mapRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (mapRef.current) {
      mapRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <mesh ref={mapRef} position={[0, -2, 0]}>
      <planeGeometry args={[8, 6]} />
      <meshStandardMaterial
        color="#1a1a1a"
        transparent
        opacity={0.3}
        emissive="#d4af37"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}

export default function Hero3DScene() {
  // Create an abstract cityscape with buildings
  const buildings = [
    { pos: [-3, -1, -2] as [number, number, number], height: 2, color: '#2a2a2a' },
    { pos: [-1.5, -0.5, -1.5] as [number, number, number], height: 2.5, color: '#3a3a3a' },
    { pos: [0, 0, -1] as [number, number, number], height: 3, color: '#4a4a4a' },
    { pos: [1.5, -0.5, -1.5] as [number, number, number], height: 2.5, color: '#3a3a3a' },
    { pos: [3, -1, -2] as [number, number, number], height: 2, color: '#2a2a2a' },
  ]

  return (
    <>
      <MapOutline />
      {buildings.map((building, index) => (
        <Building
          key={index}
          position={building.pos}
          height={building.height}
          color={building.color}
        />
      ))}
      {/* Ambient glow */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </>
  )
}

