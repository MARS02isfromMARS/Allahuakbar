'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Glow shader for ethereal effect
const glowVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const glowFragmentShader = `
  uniform float time;
  uniform float intensity;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  void main() {
    // Calculate rim lighting effect
    vec3 viewDirection = normalize(cameraPosition - vPosition);
    float rim = 1.0 - max(dot(viewDirection, vNormal), 0.0);
    rim = pow(rim, 2.0);
    
    // Subtle pulse
    float pulse = sin(time * 1.5) * 0.1 + 0.9;
    
    float alpha = rim * intensity * pulse;
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
  }
`

export function IntelligenceCore() {
  const glowRef1 = useRef<THREE.ShaderMaterial>(null)
  const glowRef2 = useRef<THREE.ShaderMaterial>(null)
  const glowRef3 = useRef<THREE.ShaderMaterial>(null)
  
  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (glowRef1.current) glowRef1.current.uniforms.time.value = time
    if (glowRef2.current) glowRef2.current.uniforms.time.value = time
    if (glowRef3.current) glowRef3.current.uniforms.time.value = time
  })
  
  const uniforms1 = useMemo(() => ({
    time: { value: 0 },
    intensity: { value: 0.6 }
  }), [])
  
  const uniforms2 = useMemo(() => ({
    time: { value: 0 },
    intensity: { value: 0.4 }
  }), [])
  
  const uniforms3 = useMemo(() => ({
    time: { value: 0 },
    intensity: { value: 0.2 }
  }), [])
  
  return (
    <group rotation={[Math.PI / 6, Math.PI / 4.5, 0]}>
      {/* Core sphere - brilliant white, stationary */}
      <mesh>
        <sphereGeometry args={[0.7, 64, 64]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      {/* Inner glow layer 1 */}
      <mesh>
        <sphereGeometry args={[0.9, 64, 64]} />
        <shaderMaterial
          ref={glowRef1}
          vertexShader={glowVertexShader}
          fragmentShader={glowFragmentShader}
          uniforms={uniforms1}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Middle glow layer */}
      <mesh>
        <sphereGeometry args={[1.1, 64, 64]} />
        <shaderMaterial
          ref={glowRef2}
          vertexShader={glowVertexShader}
          fragmentShader={glowFragmentShader}
          uniforms={uniforms2}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Outer glow layer */}
      <mesh>
        <sphereGeometry args={[1.4, 64, 64]} />
        <shaderMaterial
          ref={glowRef3}
          vertexShader={glowVertexShader}
          fragmentShader={glowFragmentShader}
          uniforms={uniforms3}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
