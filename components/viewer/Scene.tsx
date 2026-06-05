'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import Lights from './Lights'
import GridFloor from './GridFloor'

export default function Scene() {
  return (
    <Canvas
      shadows
      className="w-full h-full"
      camera={{ position: [10, 10, 10], fov: 50 }}
    >
      <Suspense fallback={null}>
        {/* Camera Controls */}
        <PerspectiveCamera makeDefault position={[10, 10, 10]} />
        <OrbitControls 
          enableDamping
          dampingFactor={0.05}
          minDistance={5}
          maxDistance={50}
          maxPolarAngle={Math.PI / 2}
        />
        
        {/* Lighting */}
        <Lights />
        
        {/* Environment */}
        <Environment preset="apartment" background={false} />
        
        {/* Grid Floor */}
        <GridFloor />
        
        {/* Test Cube - 임시 가구 모델 */}
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
        
        <mesh position={[2, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        
        <mesh position={[0, 0.5, 2]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>
      </Suspense>
    </Canvas>
  )
}