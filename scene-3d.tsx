'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Starfield } from './starfield'
import { OrbitalRings } from './orbital-rings'
import { IntelligenceCore } from './intelligence-core'

function CameraRig() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (groupRef.current) {
      // Subtle camera sway for cinematic effect
      const time = state.clock.elapsedTime
      groupRef.current.position.x = Math.sin(time * 0.1) * 0.3
      groupRef.current.position.y = Math.cos(time * 0.08) * 0.2
    }
  })
  
  return <group ref={groupRef} />
}

function Scene() {
  return (
    <>
      {/* Camera rig for subtle movement */}
      <CameraRig />
      
      {/* Starfield background with depth */}
      <Starfield count={2000} />
      
      {/* Central intelligence core group - positioned slightly up */}
      <group position={[0, 0.3, 0]}>
        {/* The stationary core */}
        <IntelligenceCore />
        
        {/* Rotating orbital rings */}
        <OrbitalRings />
      </group>
    </>
  )
}

export function Scene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
