'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Custom shader for twinkling stars
const vertexShader = `
  attribute float size;
  attribute float twinkleOffset;
  varying float vTwinkleOffset;
  varying float vDistance;
  
  void main() {
    vTwinkleOffset = twinkleOffset;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDistance = -mvPosition.z;
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  uniform float time;
  varying float vTwinkleOffset;
  varying float vDistance;
  
  void main() {
    // Create circular star shape
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;
    
    // Smooth edge
    float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
    
    // Twinkle effect
    float twinkle = sin(time * 2.0 + vTwinkleOffset * 10.0) * 0.3 + 0.7;
    
    // Depth-based brightness (closer = brighter)
    float depthFade = clamp(1.0 - vDistance / 60.0, 0.3, 1.0);
    
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha * twinkle * depthFade);
  }
`

interface StarfieldProps {
  count?: number
}

export function Starfield({ count = 2000 }: StarfieldProps) {
  const points = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  
  const { positions, sizes, twinkleOffsets } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const twinkleOffsets = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Create layered distribution for depth
      const layer = Math.floor(Math.random() * 3)
      let radius: number
      
      switch (layer) {
        case 0: // Close stars
          radius = Math.random() * 15 + 8
          sizes[i] = Math.random() * 2 + 1.5
          break
        case 1: // Mid-distance stars
          radius = Math.random() * 25 + 20
          sizes[i] = Math.random() * 1.5 + 0.8
          break
        default: // Far stars
          radius = Math.random() * 40 + 35
          sizes[i] = Math.random() * 1 + 0.3
      }
      
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi) - 25
      
      twinkleOffsets[i] = Math.random() * Math.PI * 2
    }
    
    return { positions, sizes, twinkleOffsets }
  }, [count])
  
  useFrame((state) => {
    if (points.current) {
      // Very slow rotation for subtle movement
      points.current.rotation.y = state.clock.elapsedTime * 0.015
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.008) * 0.05
    }
    
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime
    }
  })
  
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-twinkleOffset"
          count={twinkleOffsets.length}
          array={twinkleOffsets}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: 0 }
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
