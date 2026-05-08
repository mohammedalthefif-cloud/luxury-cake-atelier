'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Environment } from '@react-three/drei'
import { useRef } from 'react'
import { Mesh } from 'three'
import { useFrame } from '@react-three/fiber'

function GoldenPedestal() {
  const meshRef = useRef<Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >
      <group ref={meshRef}>
        {/* Base cylinder */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 0.3, 32]} />
          <meshStandardMaterial
            color="#c4a052"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        
        {/* Middle tier */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1, 1.2, 0.2, 32]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.95}
            roughness={0.08}
          />
        </mesh>
        
        {/* Top display surface */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.9, 1, 0.15, 32]} />
          <meshStandardMaterial
            color="#f0d078"
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
        
        {/* Decorative cake placeholder - stylized geometric shape */}
        <mesh position={[0, 0.6, 0]}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#ffd700"
            metalness={0.7}
            roughness={0.2}
            emissive="#8b7355"
            emissiveIntensity={0.1}
          />
        </mesh>
        
        {/* Ring accent */}
        <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.95, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#ffd700"
            metalness={1}
            roughness={0}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function LuxuryCanvas() {
  return (
    <div className="w-full aspect-square max-w-md mx-auto">
      <Canvas
        camera={{ position: [0, 2, 5], fov: 45 }}
        className="touch-none"
      >
        <ambientLight intensity={0.3} />
        <spotLight
          position={[5, 10, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          color="#ffd700"
          castShadow
        />
        <spotLight
          position={[-5, 5, -5]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          color="#ffffff"
        />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#d4af37" />
        
        <GoldenPedestal />
        
        <Environment preset="night" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}
