'use client'

import { Grid } from '@react-three/drei'
import { useEffect, useState } from 'react'

export default function GridFloor() {
  const [gridConfig] = useState({
    cellSize: 1, // 1 unit = 100mm
    cellThickness: 0.5,
    cellColor: '#6b7280',
    sectionSize: 10,
    sectionThickness: 1,
    sectionColor: '#374151',
    fadeDistance: 50,
    fadeStrength: 1,
    infiniteGrid: true,
  })
  
  return (
    <>
      {/* Main grid */}
      <Grid
        args={[50, 50]}
        {...gridConfig}
        position={[0, 0, 0]}
      />
      
      {/* Floor plane for shadows */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <shadowMaterial transparent opacity={0.3} />
      </mesh>
    </>
  )
}