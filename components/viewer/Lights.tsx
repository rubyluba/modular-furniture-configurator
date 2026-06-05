'use client'

import { useRef } from 'react'
import { DirectionalLight } from 'three'
import { useHelper } from '@react-three/drei'

export default function Lights() {
  const directionalLightRef = useRef<DirectionalLight>(null!)
  
  // Uncomment to see light helper
  // useHelper(directionalLightRef, DirectionalLightHelper, 1)
  
  return (
    <>
      {/* Ambient light for overall brightness */}
      <ambientLight intensity={0.5} />
      
      {/* Main directional light (sun) */}
      <directionalLight
        ref={directionalLightRef}
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Fill light to reduce harsh shadows */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.3}
      />
      
      {/* Point lights for accent */}
      <pointLight position={[0, 5, 0]} intensity={0.5} />
    </>
  )
}