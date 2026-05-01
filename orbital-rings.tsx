'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RingSegmentProps {
  radius: number
  startAngle: number
  endAngle: number
  rotationSpeed: number
  segmentIndex: number
  totalSegments: number
  thickness: number
}

function RingSegment({ 
  radius, 
  startAngle, 
  endAngle, 
  rotationSpeed, 
  segmentIndex, 
  totalSegments,
  thickness 
}: RingSegmentProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  const geometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0, 0,
      radius, radius,
      startAngle, endAngle,
      false,
      0
    )
    
    const points = curve.getPoints(64)
    const path = new THREE.CatmullRomCurve3(
      points.map(p => new THREE.Vector3(p.x, 0, p.y))
    )
    
    return new THREE.TubeGeometry(path, 64, thickness, 8, false)
  }, [radius, startAngle, endAngle, thickness])
  
  useFrame((state) => {
    if (meshRef.current) {
      // Smooth easing with cubic bezier-like motion
      const time = state.clock.elapsedTime
      // Each segment has its own phase offset for independent rotation
      const phaseOffset = (segmentIndex / totalSegments) * Math.PI * 2
      // Add subtle variation in speed per segment
      const speedVariation = 1 + Math.sin(segmentIndex * 0.5) * 0.1
      meshRef.current.rotation.y = time * rotationSpeed * speedVariation + phaseOffset
    }
  })
  
  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial 
        color="#ffffff" 
        transparent 
        opacity={0.85}
      />
    </mesh>
  )
}

interface OrbitalRingProps {
  radius: number
  segments: number
  rotationSpeed: number
  gapRatio?: number
  thickness?: number
}

function OrbitalRing({ 
  radius, 
  segments, 
  rotationSpeed, 
  gapRatio = 0.2,
  thickness = 0.02 
}: OrbitalRingProps) {
  const groupRef = useRef<THREE.Group>(null)
  
  const segmentData = useMemo(() => {
    const data = []
    const segmentAngle = (Math.PI * 2) / segments
    const gapAngle = segmentAngle * gapRatio
    const arcAngle = segmentAngle - gapAngle
    
    for (let i = 0; i < segments; i++) {
      const startAngle = i * segmentAngle
      const endAngle = startAngle + arcAngle
      data.push({ startAngle, endAngle })
    }
    
    return data
  }, [segments, gapRatio])
  
  return (
    <group ref={groupRef} rotation={[Math.PI / 2.8, 0, Math.PI / 5]}>
      {segmentData.map((segment, i) => (
        <RingSegment
          key={i}
          radius={radius}
          startAngle={segment.startAngle}
          endAngle={segment.endAngle}
          rotationSpeed={rotationSpeed}
          segmentIndex={i}
          totalSegments={segments}
          thickness={thickness}
        />
      ))}
    </group>
  )
}

export function OrbitalRings() {
  // Three rings with decreasing speed as radius increases (living galaxy effect)
  // Outer rings move slower, creating depth and scale perception
  const rings = [
    { radius: 1.6, segments: 6, speed: 0.35, thickness: 0.025 },   // Inner ring - fastest
    { radius: 2.4, segments: 10, speed: 0.2, thickness: 0.02 },    // Middle ring - medium  
    { radius: 3.2, segments: 14, speed: 0.12, thickness: 0.015 },  // Outer ring - slowest
  ]
  
  return (
    <group>
      {rings.map((ring, index) => (
        <OrbitalRing
          key={index}
          radius={ring.radius}
          segments={ring.segments}
          rotationSpeed={ring.speed}
          thickness={ring.thickness}
          gapRatio={0.18}
        />
      ))}
    </group>
  )
}
