"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

interface ModelProps {
  position?: [number, number, number];
  scale?: number;
  animate?: boolean;
}

// 1. Inhalation - Diaphragm contraction, lung expansion, and airflow
export function RespiratoryInhalationModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const thoraxRef = useRef<THREE.Group>(null)
  const diaphragmRef = useRef<THREE.Mesh>(null)
  const leftLungRef = useRef<THREE.Mesh>(null)
  const rightLungRef = useRef<THREE.Mesh>(null)
  const airParticlesRef = useRef<THREE.Points>(null)
  
  // Create air particle system
  const particleCount = 200
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 0.6;
      arr[i3 + 1] = -2 + Math.random() * 0.5;
      arr[i3 + 2] = (Math.random() - 0.5) * 0.6;
    }
    return arr;
  }, [particleCount]);
  const particleSizes = useMemo(() => {
    const arr = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      arr[i] = Math.random() * 0.03 + 0.01;
    }
    return arr;
  }, [particleCount]);
  
  const bronchiolesLeftPositions = useMemo(() => {
    const arr = Array.from({ length: 5 }).map(() => [
      -0.2 + (Math.random() - 0.5) * 0.2, 
      0 + (Math.random() - 0.5) * 0.2, 
      (Math.random() - 0.5) * 0.2
    ]);
    return arr;
  }, []);
  const bronchiolesLeftRotations = useMemo(() => {
    const arr = Array.from({ length: 5 }).map(() => [
      Math.random() * Math.PI, 
      Math.random() * Math.PI, 
      Math.random() * Math.PI
    ]);
    return arr;
  }, []);
  
  const bronchiolesRightPositions = useMemo(() => {
    const arr = Array.from({ length: 5 }).map(() => [
      0.2 + (Math.random() - 0.5) * 0.2, 
      0 + (Math.random() - 0.5) * 0.2, 
      (Math.random() - 0.5) * 0.2
    ]);
    return arr;
  }, []);
  const bronchiolesRightRotations = useMemo(() => {
    const arr = Array.from({ length: 5 }).map(() => [
      Math.random() * Math.PI, 
      Math.random() * Math.PI, 
      Math.random() * Math.PI
    ]);
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (animate) {
      const time = state.clock.elapsedTime
      const breathingCycle = (Math.sin(time * 0.5) + 1) / 2 // 0 to 1 breathing cycle
      
      // Diaphragm movement (contracts downward during inhalation)
      if (diaphragmRef.current) {
        diaphragmRef.current.position.y = -0.6 - breathingCycle * 0.2
        
        // Flatten during contraction
        const flatness = 1 - breathingCycle * 0.3
        diaphragmRef.current.scale.set(1, flatness, 1)
      }
      
      // Lung expansion
      if (leftLungRef.current && rightLungRef.current) {
        const expansion = 1 + breathingCycle * 0.15
        leftLungRef.current.scale.set(expansion, expansion, expansion)
        rightLungRef.current.scale.set(expansion, expansion, expansion)
      }
      
      // Thorax expansion
      if (thoraxRef.current) {
        const thoraxExpansion = 1 + breathingCycle * 0.05
        thoraxRef.current.scale.set(thoraxExpansion, 1, thoraxExpansion)
      }
      
      // Animate air particles
      if (airParticlesRef.current) {
        const positions = airParticlesRef.current.geometry.attributes.position.array as Float32Array
        
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3
          
          // Move particles upward during inhalation
          if (breathingCycle > 0.5) {
            positions[i3 + 1] += 0.005
          }
          
          // Reset particles that go too far
          if (positions[i3 + 1] > 0.3) {
            positions[i3] = (Math.random() - 0.5) * 0.2
            positions[i3 + 1] = -0.8 + Math.random() * 0.3
            positions[i3 + 2] = (Math.random() - 0.5) * 0.2
          }
        }
        
        airParticlesRef.current.geometry.attributes.position.needsUpdate = true
      }
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Ribcage/thorax */}
      <group ref={thoraxRef}>
        {/* Ribs */}
        {Array.from({ length: 10 }).map((_, i) => (
          <group key={i} position={[0, 0.3 - i * 0.08, 0]}>
            {/* Left rib */}
            <mesh position={[-0.2 - i * 0.01, 0, 0]} rotation={[0, 0, Math.PI / 3]} castShadow>
              <torusGeometry args={[0.25, 0.02, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#E5E7E9" roughness={0.3} metalness={0.2} />
            </mesh>
            
            {/* Right rib */}
            <mesh position={[0.2 + i * 0.01, 0, 0]} rotation={[0, 0, -Math.PI / 3]} castShadow>
              <torusGeometry args={[0.25, 0.02, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#E5E7E9" roughness={0.3} metalness={0.2} />
            </mesh>
          </group>
        ))}
        
        {/* Sternum */}
        <mesh position={[0, 0.1, 0.2]} castShadow>
          <boxGeometry args={[0.1, 0.5, 0.02]} />
          <meshStandardMaterial color="#E5E7E9" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Spine */}
        <mesh position={[0, 0, -0.3]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
          <meshStandardMaterial color="#D5D8DC" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Vertebrae */}
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i} position={[0, 0.4 - i * 0.08, -0.3]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.03, 8]} />
            <meshStandardMaterial color="#E5E7E9" roughness={0.3} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Diaphragm (dome-shaped muscle) */}
      <mesh position={[0, -0.6, 0]} ref={diaphragmRef} castShadow>
        <sphereGeometry args={[0.4, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#E74C3C" roughness={0.5} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Left lung */}
      <mesh position={[-0.2, 0, 0]} ref={leftLungRef} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Right lung */}
      <mesh position={[0.2, 0, 0]} ref={rightLungRef} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.6} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Trachea */}
      <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Bronchi - left */}
      <mesh position={[-0.1, 0.2, 0]} rotation={[Math.PI / 2, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.2, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Bronchi - right */}
      <mesh position={[0.1, 0.2, 0]} rotation={[Math.PI / 2, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.2, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Bronchioles - left lung */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            -0.2 + (Math.random() - 0.5) * 0.2, 
            0 + (Math.random() - 0.5) * 0.2, 
            (Math.random() - 0.5) * 0.2
          ]} 
          rotation={[
            Math.random() * Math.PI, 
            Math.random() * Math.PI, 
            Math.random() * Math.PI
          ]} 
          castShadow
        >
          <cylinderGeometry args={[0.01, 0.02, 0.1, 8]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
        </mesh>
      ))}
      
      {/* Bronchioles - right lung */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            0.2 + (Math.random() - 0.5) * 0.2, 
            0 + (Math.random() - 0.5) * 0.2, 
            (Math.random() - 0.5) * 0.2
          ]} 
          rotation={[
            Math.random() * Math.PI, 
            Math.random() * Math.PI, 
            Math.random() * Math.PI
          ]} 
          castShadow
        >
          <cylinderGeometry args={[0.01, 0.02, 0.1, 8]} />
          <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
        </mesh>
      ))}
      
      {/* Air particles */}
      <points ref={airParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3} args={[particlePositions, 3]} />
          <bufferAttribute
            attach="attributes-size"
            count={particleCount}
            array={particleSizes}
            itemSize={1} args={[particleSizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#AADDFF"
          sizeAttenuation
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Nasal passage */}
      <mesh position={[0, 0.6, 0.1]} rotation={[Math.PI / 4, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Mouth */}
      <mesh position={[0, 0.55, 0.15]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.1, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  )
}

// 2. Alveolar Exchange - Detailed alveoli structure with bronchioles
export function RespiratoryAlveolarExchangeModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const bronchioleRef = useRef<THREE.Mesh>(null)
  const alveoliGroupRef = useRef<THREE.Group>(null)
  const airParticlesRef = useRef<THREE.Points>(null)
  
  // Create air particle system
  const particleCount = 100
  
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 1;
      arr[i3 + 1] = (Math.random() - 0.5) * 1;
      arr[i3 + 2] = (Math.random() - 0.5) * 1;
    }
    return arr;
  }, [particleCount]);
  const particleSizes = useMemo(() => {
    const arr = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      arr[i] = Math.random() * 0.02 + 0.01;
    }
    return arr;
  }, [particleCount]);

  
  useFrame((state, delta) => {
    if (animate) {
      const time = state.clock.elapsedTime
      
      // Subtle pulsing of alveoli
      if (alveoliGroupRef.current) {
        alveoliGroupRef.current.children.forEach((alveolus, i) => {
          const pulseFactor = 1 + Math.sin(time * 0.5 + i * 0.2) * 0.05
          alveolus.scale.set(pulseFactor, pulseFactor, pulseFactor)
        })
      }
      
      // Animate air particles
      if (airParticlesRef.current) {
        const positions = airParticlesRef.current.geometry.attributes.position.array as Float32Array
        
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3
          
          // Random Brownian motion
          positions[i3] += (Math.random() - 0.5) * 0.01
          positions[i3 + 1] += (Math.random() - 0.5) * 0.01
          positions[i3 + 2] += (Math.random() - 0.5) * 0.01
          
          // Keep particles within bounds
          const distance = Math.sqrt(
            positions[i3] * positions[i3] + 
            positions[i3 + 1] * positions[i3 + 1] + 
            positions[i3 + 2] * positions[i3 + 2]
          )
          
          if (distance > 0.8) {
            positions[i3] *= 0.8 / distance
            positions[i3 + 1] *= 0.8 / distance
            positions[i3 + 2] *= 0.8 / distance
          }
        }
        
        airParticlesRef.current.geometry.attributes.position.needsUpdate = true
      }
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Main bronchiole */}
      <mesh ref={bronchioleRef} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.5} metalness={0.1} transparent opacity={0.7} />
      </mesh>
      
      {/* Bronchiole texture/detail */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.101, 0.101, 1, 16]} />
        <meshStandardMaterial 
          color="#F5B7B1" 
          roughness={0.8} 
          metalness={0.1} 
          transparent 
          opacity={0.3}
          wireframe
        />
      </mesh>
      
      {/* Smaller bronchioles */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <mesh 
            key={i} 
            position={[
              0.5 * Math.cos(angle), 
              0.5 * Math.sin(angle), 
              0
            ]} 
            rotation={[0, 0, angle + Math.PI / 2]} 
            castShadow
          >
            <cylinderGeometry args={[0.05, 0.05, 0.3, 12]} />
            <meshStandardMaterial color="#F5B7B1" roughness={0.5} metalness={0.1} transparent opacity={0.7} />
          </mesh>
        )
      })}
      
      {/* Alveoli clusters */}
      <group ref={alveoliGroupRef}>
        {Array.from({ length: 30 }).map((_, i) => {
          const phi = Math.acos(-1 + (2 * i) / 30)
          const theta = Math.sqrt(30 * Math.PI) * phi
          
          return (
            <mesh 
              key={i} 
              position={[
                0.7 * Math.cos(theta) * Math.sin(phi), 
                0.7 * Math.sin(theta) * Math.sin(phi), 
                0.7 * Math.cos(phi)
              ]} 
              castShadow
            >
              <sphereGeometry args={[0.1 + Math.random() * 0.05, 16, 16]} />
              <meshStandardMaterial 
                color="#F8C4C4" 
                roughness={0.6} 
                metalness={0.1} 
                transparent 
                opacity={0.8} 
              />
            </mesh>
          )
        })}
      </group>
      
      {/* Capillary network around alveoli */}
      {Array.from({ length: 40 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 40)
        const theta = Math.sqrt(40 * Math.PI) * phi
        
        return (
          <mesh 
            key={i} 
            position={[
              0.75 * Math.cos(theta) * Math.sin(phi), 
              0.75 * Math.sin(theta) * Math.sin(phi), 
              0.75 * Math.cos(phi)
            ]} 
            rotation={[
              Math.random() * Math.PI, 
              Math.random() * Math.PI, 
              Math.random() * Math.PI
            ]} 
            castShadow
          >
            <torusGeometry args={[0.05, 0.01, 8, 16]} />
            <meshStandardMaterial color="#FF0000" roughness={0.4} metalness={0.2} transparent opacity={0.7} />
          </mesh>
        )
      })}
      
      {/* Red blood cells in capillaries */}
      {Array.from({ length: 20 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 20)
        const theta = Math.sqrt(20 * Math.PI) * phi
        
        return (
          <mesh 
            key={i} 
            position={[
              0.75 * Math.cos(theta) * Math.sin(phi), 
              0.75 * Math.sin(theta) * Math.sin(phi), 
              0.75 * Math.cos(phi)
            ]} 
            rotation={[
              Math.random() * Math.PI, 
              Math.random() * Math.PI, 
              Math.random() * Math.PI
            ]} 
            castShadow
          >
            <cylinderGeometry args={[0.02, 0.02, 0.01, 16]} />
            <meshStandardMaterial color="#FF0000" roughness={0.4} metalness={0.2} />
          </mesh>
        )
      })}
      
      {/* Air particles */}
      <points ref={airParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3} args={[particlePositions, 3]} />
          <bufferAttribute
            attach="attributes-size"
            count={particleCount}
            array={particleSizes}
            itemSize={1} args={[particleSizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#AADDFF"
          sizeAttenuation
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Alveolar membrane detail */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial 
          color="#FFDDDD" />
      </mesh>
    </group>
  )
}

// 3. Gas Exchange - Red blood cells and oxygen/CO2 exchange
export function RespiratoryGasExchangeModel({ position = [0, 0, 0], scale = 3, animate = true }: ModelProps) {
  const alveolarSacRef = useRef<THREE.Mesh>(null)
  const capillaryRef = useRef<THREE.Group>(null)
  const redBloodCellsRef = useRef<THREE.Group>(null)
  const oxygenParticlesRef = useRef<THREE.Points>(null)
  const co2ParticlesRef = useRef<THREE.Points>(null)
  
  // Create oxygen particle system
  const oxygenCount = 50
  const oxygenPositions = useMemo(() => {
    const arr = new Float32Array(oxygenCount * 3)
    for (let i = 0; i < oxygenCount; i++) {
      const i3 = i * 3
      // Position particles inside alveolar sac
      const angle = Math.random() * Math.PI * 2
      const radius = 0.2 + Math.random() * 0.1
      const height = Math.random() * Math.PI
      arr[i3] = Math.cos(angle) * Math.sin(height) * radius
      arr[i3 + 1] = Math.cos(height) * radius
      arr[i3 + 2] = Math.sin(angle) * Math.sin(height) * radius
    }
    return arr
  }, [oxygenCount])
  
  const oxygenSizes = useMemo(() => {
    const arr = new Float32Array(oxygenCount)
    for (let i = 0; i < oxygenCount; i++) {
      arr[i] = Math.random() * 0.02 + 0.01
    }
    return arr
  }, [oxygenCount])
  
  // Create CO2 particle system
  const co2Count = 40
  const co2Positions = useMemo(() => {
    const arr = new Float32Array(co2Count * 3)
    for (let i = 0; i < co2Count; i++) {
      const i3 = i * 3
      // Position particles inside capillaries
      arr[i3] = (Math.random() - 0.5) * 0.4
      arr[i3 + 1] = -0.2 + Math.random() * 0.1
      arr[i3 + 2] = (Math.random() - 0.5) * 0.4
    }
    return arr
  }, [co2Count])
  
  const co2Sizes = useMemo(() => {
    const arr = new Float32Array(co2Count)
    for (let i = 0; i < co2Count; i++) {
      arr[i] = Math.random() * 0.02 + 0.01
    }
    return arr
  }, [co2Count])
  
  // Create red blood cell positions
  const rbcPositions = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 0.3,
        -0.2 - Math.random() * 0.1,
        (Math.random() - 0.5) * 0.3
      ] as [number, number, number],
      scale: 0.03 + Math.random() * 0.01,
      speed: Math.random() * 0.2 + 0.1,
      oxygenated: false,
      startTime: Math.random() * 10 // Offset animation start
    }))
  }, [])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Alveolar sac gentle pulsing (breathing)
    if (alveolarSacRef.current) {
      const pulseFactor = 1 + Math.sin(time * 1.5) * 0.03
      alveolarSacRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor)
    }
    
    // Oxygen particles moving from alveoli to capillaries
    if (oxygenParticlesRef.current) {
      const positions = oxygenParticlesRef.current.geometry.attributes.position
      for (let i = 0; i < oxygenCount; i++) {
        const i3 = i * 3
        
        // Move oxygen toward capillaries
        positions.array[i3 + 1] -= 0.003 + Math.random() * 0.002
        
        // If oxygen reaches capillaries, reset to alveoli
        if (positions.array[i3 + 1] < -0.15) {
          const angle = Math.random() * Math.PI * 2
          const radius = 0.2 + Math.random() * 0.1
          const height = Math.random() * Math.PI
          positions.array[i3] = Math.cos(angle) * Math.sin(height) * radius
          positions.array[i3 + 1] = Math.cos(height) * radius
          positions.array[i3 + 2] = Math.sin(angle) * Math.sin(height) * radius
          
          // Oxygenate a random red blood cell
          if (redBloodCellsRef.current && redBloodCellsRef.current.children.length > 0 && Math.random() < 0.1) {
            const randomIndex = Math.floor(Math.random() * redBloodCellsRef.current.children.length)
            const rbc = redBloodCellsRef.current.children[randomIndex]
            if (rbc instanceof THREE.Mesh) {
              const material = rbc.material as THREE.MeshStandardMaterial
              material.color.set('#ff5555') // Bright red for oxygenated
              rbcPositions[randomIndex].oxygenated = true
            }
          }
        }
      }
      positions.needsUpdate = true
    }
    
    // CO2 particles moving from capillaries to alveoli
    if (co2ParticlesRef.current) {
      const positions = co2ParticlesRef.current.geometry.attributes.position
      for (let i = 0; i < co2Count; i++) {
        const i3 = i * 3
        
        // Move CO2 toward alveoli
        positions.array[i3 + 1] += 0.003 + Math.random() * 0.002
        
        // If CO2 reaches alveoli, reset to capillaries
        if (positions.array[i3 + 1] > 0.15) {
          positions.array[i3] = (Math.random() - 0.5) * 0.4
          positions.array[i3 + 1] = -0.2 + Math.random() * 0.1
          positions.array[i3 + 2] = (Math.random() - 0.5) * 0.4
          
          // Deoxygenate a random red blood cell
          if (redBloodCellsRef.current && redBloodCellsRef.current.children.length > 0 && Math.random() < 0.1) {
            const randomIndex = Math.floor(Math.random() * redBloodCellsRef.current.children.length)
            const rbc = redBloodCellsRef.current.children[randomIndex]
            if (rbc instanceof THREE.Mesh) {
              const material = rbc.material as THREE.MeshStandardMaterial
              material.color.set('#aa0000') // Darker red for deoxygenated
              rbcPositions[randomIndex].oxygenated = false
            }
          }
        }
      }
      positions.needsUpdate = true
    }
    
    // Red blood cells flowing through capillaries
    if (redBloodCellsRef.current && redBloodCellsRef.current.children.length > 0) {
      redBloodCellsRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const rbc = rbcPositions[i]
          const cellTime = time + rbc.startTime
          
          // Move along capillary path
          child.position.x = rbc.position[0] + Math.sin(cellTime * rbc.speed) * 0.1
          child.position.z = rbc.position[2] + Math.cos(cellTime * rbc.speed) * 0.1
          
          // Rotate to face direction of movement
          child.rotation.y = Math.atan2(
            Math.cos(cellTime * rbc.speed),
            Math.sin(cellTime * rbc.speed)
          )
        }
      })
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Alveolar sac */}
      <mesh ref={alveolarSacRef} position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial 
          color="#ffcccc" 
          roughness={0.6} 
          metalness={0.1} 
          transparent 
          opacity={0.7} 
        />
      </mesh>
      
      {/* Alveolar membrane */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 24]} />
        <meshStandardMaterial 
          color="#ffdddd" 
          roughness={0.7} 
          metalness={0.1} 
          transparent 
          opacity={0.8} 
        />
      </mesh>
      
      {/* Capillary network */}
      <group ref={capillaryRef} position={[0, -0.2, 0]}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const radius = 0.2
          return (
            <mesh 
              key={i} 
              position={[
                radius * Math.cos(angle),
                0,
                radius * Math.sin(angle)
              ]}
              rotation={[0, angle, 0]}
              castShadow
            >
              <tubeGeometry args={[
                new THREE.CatmullRomCurve3([
                  new THREE.Vector3(0, 0, 0),
                  new THREE.Vector3(0.1, 0.02, 0),
                  new THREE.Vector3(0.2, -0.02, 0),
                  new THREE.Vector3(0.3, 0.01, 0)
                ]),
                20, // tubular segments
                0.02, // radius
                8, // radial segments
                false // closed
              ]} />
              <meshStandardMaterial 
                color="#cc0000" 
                roughness={0.5} 
                metalness={0.2} 
                transparent 
                opacity={0.7} 
              />
            </mesh>
          )
        })}
      </group>
      
      {/* Red blood cells */}
      <group ref={redBloodCellsRef}>
        {rbcPositions.map((rbc, i) => (
          <mesh
            key={i}
            position={rbc.position}
            scale={rbc.scale}
            castShadow
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial 
              color="#aa0000" 
              roughness={0.5} 
              metalness={0.2} 
            />
          </mesh>
        ))}
      </group>
      
      {/* Oxygen particles */}
      <points ref={oxygenParticlesRef}>
        <bufferGeometry>
          <bufferAttribute 
            attach="attributes-position" 
            count={oxygenCount} 
            array={oxygenPositions} 
            itemSize={3} 
            args={[oxygenPositions, 3]}
          />
          <bufferAttribute 
            attach="attributes-size" 
            count={oxygenCount} 
            array={oxygenSizes} 
            itemSize={1} 
            args={[oxygenSizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.02} 
          color="#88ccff" 
          sizeAttenuation 
          transparent 
          opacity={0.8} 
          blending={THREE.AdditiveBlending} 
        />
      </points>
      
      {/* CO2 particles */}
      <points ref={co2ParticlesRef}>
        <bufferGeometry>
          <bufferAttribute 
            attach="attributes-position" 
            count={co2Count} 
            array={co2Positions} 
            itemSize={3} 
            args={[co2Positions, 3]}
          />
          <bufferAttribute 
            attach="attributes-size" 
            count={co2Count} 
            array={co2Sizes} 
            itemSize={1} 
            args={[co2Sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.02} 
          color="#aaaaaa" 
          sizeAttenuation 
          transparent 
          opacity={0.6} 
          blending={THREE.AdditiveBlending} 
        />
      </points>
    </group>
  )
}

// 4. Exhalation - Diaphragm relaxation, lung contraction, and air expulsion
export function RespiratoryExhalationModel({ position = [0, 0, 0], scale = 3, animate = true }: ModelProps) {
  const thoraxRef = useRef<THREE.Group>(null)
  const diaphragmRef = useRef<THREE.Mesh>(null)
  const leftLungRef = useRef<THREE.Mesh>(null)
  const rightLungRef = useRef<THREE.Mesh>(null)
  const airParticlesRef = useRef<THREE.Points>(null)
  
  // Create air particle system for exhalation
  const particleCount = 200
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      // Position particles inside lungs initially
      arr[i3] = (Math.random() - 0.5) * 0.6
      arr[i3 + 1] = 0.2 + Math.random() * 0.5 // Higher in respiratory tract
      arr[i3 + 2] = (Math.random() - 0.5) * 0.6
    }
    return arr
  }, [particleCount])
  
  const particleSizes = useMemo(() => {
    const arr = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      arr[i] = Math.random() * 0.03 + 0.01
    }
    return arr
  }, [particleCount])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Invert the breathing cycle for exhalation
    const exhale = (Math.sin(time * 1.2 + Math.PI) + 1) / 2 // 0 to 1, offset by PI
    
    // Diaphragm relaxes (moves up during exhalation)
    if (diaphragmRef.current) {
      diaphragmRef.current.position.y = -1.4 - (1 - exhale) * 0.6
      diaphragmRef.current.scale.y = 0.5 + 0.2 * exhale
    }
    
    // Lungs contract
    if (leftLungRef.current && rightLungRef.current) {
      const lungScale = 1 + (1 - exhale) * 0.25
      leftLungRef.current.scale.set(lungScale, lungScale, lungScale)
      rightLungRef.current.scale.set(lungScale, lungScale, lungScale)
    }
    
    // Animate air particles moving upward and out
    if (airParticlesRef.current) {
      const attr = airParticlesRef.current.geometry.attributes.position
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        
        // Move particles up and out during exhale
        attr.array[i3 + 1] += 0.03 * exhale
        
        // Reset particles that exit
        if (attr.array[i3 + 1] > 1.5) {
          attr.array[i3] = (Math.random() - 0.5) * 0.6
          attr.array[i3 + 1] = 0.2 + Math.random() * 0.5
          attr.array[i3 + 2] = (Math.random() - 0.5) * 0.6
        }
      }
      attr.needsUpdate = true
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Ribcage */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, 0.7 - i * 0.18, 0]} rotation={[0, 0, Math.PI / 2.5]}>
          <torusGeometry args={[0.9 - i * 0.09, 0.04, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#e5e7e9" roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
      
      {/* Lungs */}
      <mesh ref={leftLungRef} position={[-0.45, 0, 0]} castShadow>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#ffb3b3" roughness={0.4} metalness={0.1} transparent opacity={0.85} />
      </mesh>
      <mesh ref={rightLungRef} position={[0.45, 0, 0]} castShadow>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#ffb3b3" roughness={0.4} metalness={0.1} transparent opacity={0.85} />
      </mesh>
      
      {/* Diaphragm */}
      <mesh ref={diaphragmRef} position={[0, -1.4, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[0.7, 32, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#ffe066" roughness={0.6} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Trachea */}
      <mesh position={[0, 1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.1, 16]} />
        <meshStandardMaterial color="#d0d3d4" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Air particles (CO2-rich) */}
      <points ref={airParticlesRef}>
        <bufferGeometry>
          <bufferAttribute 
            attach="attributes-position" 
            count={particleCount} 
            array={particlePositions} 
            itemSize={3} 
            args={[particlePositions, 3]}
          />
          <bufferAttribute 
            attach="attributes-size" 
            count={particleCount} 
            array={particleSizes} 
            itemSize={1} 
            args={[particleSizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.03} 
          color="#aaaaaa" 
          sizeAttenuation 
          transparent 
          opacity={0.5} 
          blending={THREE.AdditiveBlending} 
        />
      </points>
    </group>
  )
}

// 5. Regulation - Brain stem and chemoreceptors
export function RespiratoryRegulationModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const brainStemRef = useRef<THREE.Mesh>(null)
  const chemoreceptorsRef = useRef<THREE.Group>(null)
  const signalPathwaysRef = useRef<THREE.Group>(null)
  const diaphragmRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      const time = state.clock.elapsedTime
      
      // Brain stem subtle pulsing to indicate activity
      if (brainStemRef.current) {
        const pulseFactor = 1 + Math.sin(time * 2) * 0.02
        brainStemRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor)
      }
      
      // Chemoreceptors detecting CO2 levels
      if (chemoreceptorsRef.current) {
        const children = chemoreceptorsRef.current.children
        children.forEach((child, i) => {
          if (child instanceof THREE.Mesh) {
            // Simulate activation based on CO2 levels
            const activation = (Math.sin(time * 0.5 + i) + 1) / 2
            const material = child.material as THREE.MeshStandardMaterial
            material.emissive.setRGB(activation * 0.5, 0, 0)
          }
        })
      }
      
      // Neural signal pathways lighting up
      if (signalPathwaysRef.current) {
        const children = signalPathwaysRef.current.children
        children.forEach((child, i) => {
          if (child instanceof THREE.Mesh) {
            // Create a wave of activation down the neural pathway
            const delay = i * 0.2
            const activation = Math.max(0, Math.sin(time * 3 - delay) * 0.5 + 0.5)
            const material = child.material as THREE.MeshStandardMaterial
            material.emissive.setRGB(0, activation * 0.5, activation * 0.5)
          }
        })
      }
      
      // Diaphragm responding to signals
      if (diaphragmRef.current) {
        const breathingCycle = (Math.sin(time * 0.5) + 1) / 2
        diaphragmRef.current.position.y = -0.8 - breathingCycle * 0.1
        
        // Flatten during contraction
        const flatness = 1 - breathingCycle * 0.2
        diaphragmRef.current.scale.set(1, flatness, 1)
      }
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Brain and brain stem */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <sphereGeometry args={[0.3, 32, 16]} />
        <meshStandardMaterial color="#FFCCBC" roughness={0.6} metalness={0.1} />
      </mesh>
      
      <mesh ref={brainStemRef} position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#FFCCBC" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Chemoreceptors */}
      <group ref={chemoreceptorsRef}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[(i - 2) * 0.1, 0.1, 0]} castShadow>
            <sphereGeometry args={[0.03, 16, 8]} />
            <meshStandardMaterial color="#EF5350" roughness={0.3} metalness={0.3} emissive="#500000" />
          </mesh>
        ))}
      </group>
      
      {/* Neural signal pathways */}
      <group ref={signalPathwaysRef}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[0, 0.3 - i * 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.01, 0.01, 0.1, 8]} />
            <meshStandardMaterial color="#81D4FA" roughness={0.3} metalness={0.5} emissive="#004080" />
          </mesh>
        ))}
      </group>
      
      {/* Simplified diaphragm */}
      <mesh ref={diaphragmRef} position={[0, -0.8, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <sphereGeometry args={[0.4, 24, 24, 0, Math.PI]} />
        <meshStandardMaterial color="#FFCC80" roughness={0.5} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
