"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Text } from '@react-three/drei'
import * as THREE from 'three'

interface ModelProps {
  position?: [number, number, number];
  scale?: number;
  animate?: boolean;
}

// 1. Structure & Support - Full skeletal system with different bone types
export function SkeletalStructureModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const skeletonRef = useRef<THREE.Group>(null)
  const spineRef = useRef<THREE.Group>(null)
  const ribcageRef = useRef<THREE.Group>(null)
  const pelvisRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      if (skeletonRef.current) {
        // Subtle rotation for viewing
        skeletonRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
      
      // Subtle movement of spine
      if (spineRef.current) {
        spineRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.02
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={skeletonRef}>
      {/* Skull */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Jaw */}
      <mesh position={[0, 0.7, 0.05]} castShadow>
        <boxGeometry args={[0.1, 0.03, 0.08]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Spine */}
      <group ref={spineRef} position={[0, 0.5, 0]}>
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} position={[0, -i * 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
            <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
          </mesh>
        ))}
        
        {/* Intervertebral discs */}
        {Array.from({ length: 23 }).map((_, i) => (
          <mesh key={i} position={[0, -0.015 - i * 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.01, 16]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.5} metalness={0.1} />
          </mesh>
        ))}
      </group>
      
      {/* Ribcage */}
      <group ref={ribcageRef} position={[0, 0.4, 0]}>
        {Array.from({ length: 12 }).map((_, i) => {
          const width = 0.2 - i * 0.01
          return (
            <group key={i} position={[0, -i * 0.025, 0]}>
              {/* Left rib */}
              <mesh position={[-width/2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <torusGeometry args={[width, 0.01, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
              </mesh>
              
              {/* Right rib */}
              <mesh position={[width/2, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                <torusGeometry args={[width, 0.01, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
              </mesh>
            </group>
          )
        })}
        
        {/* Sternum */}
        <mesh position={[0, -0.15, 0.15]} castShadow>
          <boxGeometry args={[0.03, 0.25, 0.02]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>
      
      {/* Pelvis */}
      <mesh position={[0, -0.2, 0]} ref={pelvisRef} castShadow>
        <torusGeometry args={[0.15, 0.03, 16, 32]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left femur */}
      <mesh position={[-0.1, -0.4, 0]} rotation={[0.1, 0, 0.1]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.4, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right femur */}
      <mesh position={[0.1, -0.4, 0]} rotation={[0.1, 0, -0.1]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.4, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left tibia/fibula */}
      <mesh position={[-0.12, -0.7, 0]} rotation={[0.05, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.4, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right tibia/fibula */}
      <mesh position={[0.12, -0.7, 0]} rotation={[0.05, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.4, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left foot */}
      <mesh position={[-0.12, -0.9, 0.05]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.02, 0.1]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right foot */}
      <mesh position={[0.12, -0.9, 0.05]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.02, 0.1]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left humerus */}
      <mesh position={[-0.2, 0.3, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.3, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right humerus */}
      <mesh position={[0.2, 0.3, 0]} rotation={[0, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.3, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left radius/ulna */}
      <mesh position={[-0.3, 0.1, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.015, 0.02, 0.3, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right radius/ulna */}
      <mesh position={[0.3, 0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.015, 0.02, 0.3, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Left hand */}
      <mesh position={[-0.35, -0.05, 0]} castShadow>
        <boxGeometry args={[0.04, 0.08, 0.02]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Right hand */}
      <mesh position={[0.35, -0.05, 0]} castShadow>
        <boxGeometry args={[0.04, 0.08, 0.02]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Clavicles */}
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.3, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Scapulae */}
      <mesh position={[0, 0.45, -0.1]} rotation={[Math.PI / 4, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.2, 0.01]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Bone texture overlay */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          color="#FFFFFF" 
          roughness={0.8} 
          metalness={0.1} 
          transparent 
          opacity={0.03}
          wireframe
        />
      </mesh>
    </group>
  )
}

// 2. Protection - Skull, ribcage, and vertebral column protecting vital organs
export function SkeletalProtectionModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const protectionRef = useRef<THREE.Group>(null)
  const skullRef = useRef<THREE.Group>(null)
  const ribcageRef = useRef<THREE.Group>(null)
  const spineRef = useRef<THREE.Group>(null)
  const organsRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      if (protectionRef.current) {
        // Subtle rotation for viewing
        protectionRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
      
      // Subtle pulsing of organs
      if (organsRef.current) {
        organsRef.current.children.forEach((organ, i) => {
          const pulseFactor = 1 + Math.sin(state.clock.elapsedTime * 0.5 + i * 0.2) * 0.03
          organ.scale.set(pulseFactor, pulseFactor, pulseFactor)
        })
      }
      
      // Subtle breathing movement of ribcage
      if (ribcageRef.current) {
        const breathingFactor = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03
        ribcageRef.current.scale.set(breathingFactor, 1, breathingFactor)
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={protectionRef}>
      {/* Skull protecting brain */}
      <group ref={skullRef}>
        {/* Cranium */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} transparent opacity={0.9} />
        </mesh>
        
        {/* Brain (protected organ) */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} />
        </mesh>
        
        {/* Skull base */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.1, 0.1, 16]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Eye sockets */}
        <mesh position={[0.06, 0.82, 0.12]} castShadow>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#000000" roughness={0.3} metalness={0.2} transparent opacity={0.5} />
        </mesh>
        
        <mesh position={[-0.06, 0.82, 0.12]} castShadow>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#000000" roughness={0.3} metalness={0.2} transparent opacity={0.5} />
        </mesh>
      </group>
      
      {/* Spine protecting spinal cord */}
      <group ref={spineRef} position={[0, 0.5, 0]}>
        {/* Vertebrae */}
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} position={[0, -i * 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
            <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} transparent opacity={0.9} />
          </mesh>
        ))}
        
        {/* Spinal cord (protected organ) */}
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.7, 16]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} />
        </mesh>
        
        {/* Vertebral processes */}
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} position={[0, -i * 0.03, -0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.01, 0.01, 0.1, 8]} />
            <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Ribcage protecting heart and lungs */}
      <group ref={ribcageRef} position={[0, 0.3, 0]}>
        {/* Ribs */}
        {Array.from({ length: 12 }).map((_, i) => {
          const width = 0.25 - i * 0.01
          return (
            <group key={i} position={[0, -i * 0.025, 0]}>
              {/* Left rib */}
              <mesh position={[-width/2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <torusGeometry args={[width, 0.01, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} transparent opacity={0.9} />
              </mesh>
              
              {/* Right rib */}
              <mesh position={[width/2, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                <torusGeometry args={[width, 0.01, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} transparent opacity={0.9} />
              </mesh>
            </group>
          )
        })}
        
        {/* Sternum */}
        <mesh position={[0, -0.15, 0.2]} castShadow>
          <boxGeometry args={[0.04, 0.3, 0.02]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>
      
      {/* Protected organs */}
      <group ref={organsRef}>
        {/* Heart */}
        <mesh position={[0, 0.2, 0]} castShadow>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color="#AA0000" roughness={0.6} metalness={0.1} />
        </mesh>
        
        {/* Left lung */}
        <mesh position={[-0.15, 0.2, 0]} castShadow>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} />
        </mesh>
        
        {/* Right lung */}
        <mesh position={[0.15, 0.2, 0]} castShadow>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} />
        </mesh>
      </group>
      
      {/* Pelvis protecting lower organs */}
      <group position={[0, -0.2, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.2, 0.03, 16, 32]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} transparent opacity={0.9} />
        </mesh>
        
        {/* Lower organs */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} />
        </mesh>
      </group>
    </group>
  )
}

// 3. Movement - Joint mechanics with muscle attachments
export function SkeletalMovementModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const movementRef = useRef<THREE.Group>(null)
  const jointRef = useRef<THREE.Group>(null)
  const musclesRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      if (movementRef.current) {
        // Subtle rotation for viewing
        movementRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
      
      // Joint movement animation
      if (jointRef.current) {
        const jointAngle = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
        jointRef.current.rotation.x = jointAngle
      }
      
      // Muscle contraction
      if (musclesRef.current) {
        musclesRef.current.children.forEach((muscle, i) => {
          if (i % 2 === 0) { // Flexor muscles
            const contractionFactor = 1 - Math.max(0, Math.sin(state.clock.elapsedTime * 0.5)) * 0.2
            muscle.scale.set(1, contractionFactor, 1)
          } else { // Extensor muscles
            const contractionFactor = 1 - Math.max(0, -Math.sin(state.clock.elapsedTime * 0.5)) * 0.2
            muscle.scale.set(1, contractionFactor, 1)
          }
        })
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={movementRef}>
      {/* Upper bone (e.g., humerus) */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Joint (e.g., elbow) */}
      <group position={[0, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.06, 24, 24]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Joint capsule */}
        <mesh castShadow>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial 
            color="#E0E0E0" 
            roughness={0.5} 
            metalness={0.1} 
            transparent 
            opacity={0.3}
            wireframe
          />
        </mesh>
      </group>
      
      {/* Lower bone group (e.g., radius/ulna) - this will rotate */}
      <group ref={jointRef} position={[0, 0, 0]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.04, 0.4, 16]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Hand/distal part */}
        <mesh position={[0, -0.5, 0]} castShadow>
          <boxGeometry args={[0.08, 0.1, 0.02]} />
          <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>
      
      {/* Muscles */}
      <group ref={musclesRef}>
        {/* Flexor muscle */}
        <mesh position={[0.08, 0.15, 0]} rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.03, 0.02, 0.3, 16]} />
          <meshStandardMaterial color="#E74C3C" roughness={0.5} metalness={0.1} />
        </mesh>
        
        {/* Extensor muscle */}
        <mesh position={[-0.08, 0.15, 0]} rotation={[0, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.03, 0.02, 0.3, 16]} />
          <meshStandardMaterial color="#E74C3C" roughness={0.5} metalness={0.1} />
        </mesh>
        
        {/* Muscle fibers texture */}
        <mesh position={[0.08, 0.15, 0]} rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.031, 0.021, 0.3, 16]} />
          <meshStandardMaterial 
            color="#C0392B" 
            roughness={0.7} 
            metalness={0.1} 
            transparent 
            opacity={0.5}
            wireframe
          />
        </mesh>
        
        <mesh position={[-0.08, 0.15, 0]} rotation={[0, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.031, 0.021, 0.3, 16]} />
          <meshStandardMaterial 
            color="#C0392B" 
            roughness={0.7} 
            metalness={0.1} 
            transparent 
            opacity={0.5}
            wireframe
          />
        </mesh>
      </group>
      
      {/* Tendons */}
      <mesh position={[0.08, -0.05, 0]} rotation={[0, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.2, 8]} />
        <meshStandardMaterial color="#F5F5F5" roughness={0.4} metalness={0.1} />
      </mesh>
      
      <mesh position={[-0.08, -0.05, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.2, 8]} />
        <meshStandardMaterial color="#F5F5F5" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Ligaments around joint */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        return (
          <mesh 
            key={i} 
            position={[
              0.05 * Math.cos(angle), 
              0.05 * Math.sin(angle), 
              0
            ]} 
            castShadow
          >
            <sphereGeometry args={[0.01, 8, 8]} />
            <meshStandardMaterial color="#F5F5F5" roughness={0.4} metalness={0.1} />
          </mesh>
        )
      })}
    </group>
  )
}

// 4. Blood Cell Production - Bone marrow with hematopoietic cells
export function SkeletalBloodCellProductionModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const boneRef = useRef<THREE.Mesh>(null)
  const marrowRef = useRef<THREE.Group>(null)
  const cellsRef = useRef<THREE.Group>(null)
  const particlesRef = useRef<THREE.Points>(null)
  
  // Create blood cell particles
  const particleCount = 100
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      // Position particles inside the bone cavity
      arr[i3] = (Math.random() - 0.5) * 0.3
      arr[i3 + 1] = (Math.random() - 0.5) * 0.8
      arr[i3 + 2] = (Math.random() - 0.5) * 0.3
    }
    return arr
  }, [particleCount])
  
  const particleSizes = useMemo(() => {
    const arr = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      // Different sizes for different cell types
      arr[i] = Math.random() * 0.03 + 0.01
    }
    return arr
  }, [particleCount])
  
  const particleColors = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const cellType = Math.random()
      
      if (cellType < 0.4) {
        // Red blood cells (red)
        arr[i3] = 0.9
        arr[i3 + 1] = 0.2
        arr[i3 + 2] = 0.2
      } else if (cellType < 0.7) {
        // White blood cells (white/light blue)
        arr[i3] = 0.9
        arr[i3 + 1] = 0.9
        arr[i3 + 2] = 1.0
      } else {
        // Platelets (purple)
        arr[i3] = 0.6
        arr[i3 + 1] = 0.2
        arr[i3 + 2] = 0.8
      }
    }
    return arr
  }, [particleCount])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Animate bone marrow pulsing
    if (marrowRef.current) {
      const pulseFactor = 1 + Math.sin(time * 0.8) * 0.05
      marrowRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor)
    }
    
    // Animate blood cells forming and moving
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position
      const colors = particlesRef.current.geometry.attributes.color
      
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        
        // Move particles slightly
        positions.array[i3] += Math.sin(time + i) * 0.001
        positions.array[i3 + 1] += Math.cos(time + i * 0.5) * 0.001
        positions.array[i3 + 2] += Math.sin(time * 0.7 + i) * 0.001
        
        // Occasionally "mature" cells by changing color
        if (Math.random() < 0.01) {
          if (Math.random() < 0.7) {
            // Turn into red blood cell
            colors.array[i3] = 0.9
            colors.array[i3 + 1] = 0.2
            colors.array[i3 + 2] = 0.2
          }
        }
      }
      
      positions.needsUpdate = true
      colors.needsUpdate = true
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Bone cross-section */}
      <mesh ref={boneRef} rotation={[0, 0, Math.PI/2]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 1.2, 24]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Bone marrow */}
      <group ref={marrowRef} position={[0, 0, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 1.1, 24]} />
          <meshStandardMaterial color="#FFCDD2" roughness={0.6} metalness={0.1} transparent opacity={0.9} />
        </mesh>
      </group>
      
      {/* Blood cells - using individual meshes instead of points for better compatibility */}
      <group ref={cellsRef}>
        {Array.from({ length: 30 }).map((_, i) => {
          // Determine cell type and color
          const cellType = Math.random();
          let color = "#E57373"; // Red blood cell
          if (cellType > 0.7) color = "#E1F5FE"; // White blood cell
          else if (cellType > 0.4) color = "#CE93D8"; // Platelet
          
          // Random position within bone marrow
          const xPos = (Math.random() - 0.5) * 0.25;
          const yPos = (Math.random() - 0.5) * 0.8;
          const zPos = (Math.random() - 0.5) * 0.25;
          
          // Random size based on cell type
          const cellSize = 0.01 + Math.random() * 0.02;
          
          return (
            <mesh
              key={i}
              position={[xPos, yPos, zPos]}
              scale={[cellSize, cellSize, cellSize]}
              castShadow
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial 
                color={color}
                emissive={color}
                emissiveIntensity={0.3}
                transparent
                opacity={0.9}
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Labels */}
      <group position={[0.5, 0.3, 0]} rotation={[0, 0, 0]}>
        <mesh>
          <planeGeometry args={[0.3, 0.1]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0, 0.001]}
          fontSize={0.03}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          Red Blood Cells
        </Text>
      </group>
    </group>
  )
}

// 5. Mineral Storage - Bone tissue with calcium deposits and remodeling
export function SkeletalMineralStorageModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const boneRef = useRef<THREE.Group>(null)
  const compactBoneRef = useRef<THREE.Mesh>(null)
  const trabeculaeRef = useRef<THREE.Group>(null)
  const mineralDepositsRef = useRef<THREE.Group>(null)
  const osteoblastsRef = useRef<THREE.Group>(null)
  const osteoclastsRef = useRef<THREE.Group>(null)
  
  // Create mineral deposit positions
  const mineralPositions = useMemo(() => {
    return Array.from({ length: 20 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.3
      ] as [number, number, number],
      scale: 0.05 + Math.random() * 0.05,
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ] as [number, number, number]
    }))
  }, [])
  
  // Create osteoblast positions (bone builders)
  const osteoblastPositions = useMemo(() => {
    return Array.from({ length: 8 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.3 + 0.2
      ] as [number, number, number],
      scale: 0.03 + Math.random() * 0.02,
      speed: Math.random() * 0.2 + 0.1
    }))
  }, [])
  
  // Create osteoclast positions (bone resorbers)
  const osteoclastPositions = useMemo(() => {
    return Array.from({ length: 5 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.3 - 0.2
      ] as [number, number, number],
      scale: 0.04 + Math.random() * 0.02,
      speed: Math.random() * 0.15 + 0.05
    }))
  }, [])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Subtle bone movement
    if (boneRef.current) {
      boneRef.current.rotation.y = Math.sin(time * 0.2) * 0.1
    }
    
    // Mineral deposit shimmer
    if (mineralDepositsRef.current && mineralDepositsRef.current.children.length > 0) {
      mineralDepositsRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          material.emissiveIntensity = 0.2 + Math.sin(time * 0.5 + i) * 0.1
        }
      })
    }
    
    // Osteoblasts movement (building bone)
    if (osteoblastsRef.current && osteoblastsRef.current.children.length > 0) {
      osteoblastsRef.current.children.forEach((child, i) => {
        const speed = osteoblastPositions[i].speed
        child.position.x += Math.sin(time * speed) * 0.002
        child.position.y += Math.cos(time * speed) * 0.002
        child.position.z = osteoblastPositions[i].position[2] + Math.sin(time * 0.3) * 0.05
      })
    }
    
    // Osteoclasts movement (breaking down bone)
    if (osteoclastsRef.current && osteoclastsRef.current.children.length > 0) {
      osteoclastsRef.current.children.forEach((child, i) => {
        const speed = osteoclastPositions[i].speed
        child.position.x += Math.sin(time * speed + Math.PI) * 0.002
        child.position.y += Math.cos(time * speed + Math.PI) * 0.002
        child.position.z = osteoclastPositions[i].position[2] + Math.sin(time * 0.4 + i) * 0.05
      })
    }
  })
  
  return (
    <group position={position} scale={scale} ref={boneRef}>
      {/* Compact bone (outer layer) */}
      <mesh ref={compactBoneRef} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.8, 24]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.2} transparent opacity={0.9} />
      </mesh>
      
      {/* Trabecular bone (inner structure) */}
      <group ref={trabeculaeRef}>
        {Array.from({ length: 15 }).map((_, i) => {
          const angle = (i / 15) * Math.PI * 2
          const radius = 0.15 + Math.random() * 0.05
          return (
            <mesh 
              key={i} 
              position={[
                radius * Math.cos(angle),
                radius * Math.sin(angle),
                (Math.random() - 0.5) * 0.6
              ]}
              rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
              castShadow
            >
              <boxGeometry args={[0.03, 0.03, 0.2 + Math.random() * 0.1]} />
              <meshStandardMaterial color="#F5F5F5" roughness={0.5} metalness={0.1} />
            </mesh>
          )
        })}
      </group>
      
      {/* Calcium mineral deposits */}
      <group ref={mineralDepositsRef}>
        {mineralPositions.map((mineral: { position: [number, number, number]; scale: number; rotation: [number, number, number] }, i: number) => {
          // Convert scale to a proper vector3 scale
          const mineralScale = typeof mineral.scale === 'number' ? mineral.scale : 0.05;
          
          return (
            <mesh
              key={i}
              position={mineral.position}
              scale={[mineralScale, mineralScale, mineralScale]}
              rotation={mineral.rotation}
              castShadow
            >
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial 
                color="#E0F7FA" 
                emissive="#80DEEA"
                emissiveIntensity={0.3}
                roughness={0.3} 
                metalness={0.7} 
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Osteoblasts (bone building cells) */}
      <group ref={osteoblastsRef}>
        {osteoblastPositions.map((cell: { position: [number, number, number]; scale: number; speed: number }, i: number) => {
          // Convert scale to a proper vector3 scale
          const cellScale = typeof cell.scale === 'number' ? cell.scale : 0.03;
          
          return (
            <mesh
              key={i}
              position={cell.position}
              scale={[cellScale, cellScale, cellScale]}
              castShadow
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial 
                color="#81C784" 
                emissive="#4CAF50"
                emissiveIntensity={0.2}
                roughness={0.6} 
                metalness={0.1} 
                transparent 
                opacity={0.8} 
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Osteoclasts (bone resorbing cells) */}
      <group ref={osteoclastsRef}>
        {osteoclastPositions.map((cell: { position: [number, number, number]; scale: number; speed: number }, i: number) => {
          // Convert scale to a proper vector3 scale
          const cellScale = typeof cell.scale === 'number' ? cell.scale : 0.04;
          
          return (
            <mesh
              key={i}
              position={cell.position}
              scale={[cellScale, cellScale, cellScale]}
              castShadow
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial 
                color="#E57373" 
                emissive="#F44336"
                emissiveIntensity={0.2}
                roughness={0.6} 
                metalness={0.1} 
                transparent 
                opacity={0.8} 
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Label */}
      <group position={[0.6, 0, 0]} rotation={[0, 0, 0]}>
        <mesh>
          <planeGeometry args={[0.4, 0.1]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0, 0.001]}
          fontSize={0.03}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          Calcium Deposits
        </Text>
      </group>
    </group>
  )
}
