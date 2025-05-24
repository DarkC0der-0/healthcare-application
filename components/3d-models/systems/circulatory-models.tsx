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

// 1. Heart Pumping - Detailed heart model with animated chambers, valves, and blood flow
export function CirculatoryHeartPumpingModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const heartRef = useRef<THREE.Group>(null)
  const leftVentricleRef = useRef<THREE.Mesh>(null)
  const rightVentricleRef = useRef<THREE.Mesh>(null)
  const leftAtriumRef = useRef<THREE.Mesh>(null)
  const rightAtriumRef = useRef<THREE.Mesh>(null)
  const bloodParticlesRef = useRef<THREE.Points>(null)
  
  // Create blood particle system
  const particleCount = 500
  const particlePositions = new Float32Array(particleCount * 3)
  const particleSizes = new Float32Array(particleCount)
  
  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3
    particlePositions[i3] = (Math.random() - 0.5) * 0.5
    particlePositions[i3 + 1] = (Math.random() - 0.5) * 0.5
    particlePositions[i3 + 2] = (Math.random() - 0.5) * 0.5
    particleSizes[i] = Math.random() * 0.03 + 0.01
  }
  
  useFrame((state, delta) => {
    if (animate) {
      if (heartRef.current) {
        // Subtle heart rotation for realism
        heartRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
      }
      
      // Heart chambers pulsating at different phases
      if (leftVentricleRef.current && rightVentricleRef.current) {
        const ventricleScale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08
        leftVentricleRef.current.scale.set(ventricleScale, ventricleScale, ventricleScale)
        rightVentricleRef.current.scale.set(ventricleScale, ventricleScale, ventricleScale)
      }
      
      if (leftAtriumRef.current && rightAtriumRef.current) {
        // Atria contract slightly out of phase with ventricles
        const atriaScale = 1 + Math.sin(state.clock.elapsedTime * 2 + 1) * 0.06
        leftAtriumRef.current.scale.set(atriaScale, atriaScale, atriaScale)
        rightAtriumRef.current.scale.set(atriaScale, atriaScale, atriaScale)
      }
      
      // Animate blood particles
      if (bloodParticlesRef.current) {
        const positions = bloodParticlesRef.current.geometry.attributes.position.array as Float32Array
        
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3
          
          // Create a flowing pattern through the heart
          positions[i3 + 1] += Math.sin(state.clock.elapsedTime * 2 + i * 0.1) * 0.002
          
          // Reset particles that go too far
          if (positions[i3 + 1] > 0.3) {
            positions[i3] = (Math.random() - 0.5) * 0.5
            positions[i3 + 1] = -0.3
            positions[i3 + 2] = (Math.random() - 0.5) * 0.5
          }
        }
        
        bloodParticlesRef.current.geometry.attributes.position.needsUpdate = true
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={heartRef}>
      {/* Heart base structure */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#8B0000" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Left ventricle */}
      <mesh position={[-0.2, -0.1, 0.1]} ref={leftVentricleRef} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color="#AA0000" roughness={0.5} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Right ventricle */}
      <mesh position={[0.2, -0.1, 0.1]} ref={rightVentricleRef} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshStandardMaterial color="#990000" roughness={0.5} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Left atrium */}
      <mesh position={[-0.2, 0.25, 0]} ref={leftAtriumRef} castShadow>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color="#CC0000" roughness={0.5} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Right atrium */}
      <mesh position={[0.2, 0.25, 0]} ref={rightAtriumRef} castShadow>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color="#BB0000" roughness={0.5} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Aorta */}
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.15, 0.05, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#AA0000" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Pulmonary artery */}
      <mesh position={[0.3, 0.4, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 16]} />
        <meshStandardMaterial color="#AA0000" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Pulmonary vein */}
      <mesh position={[-0.3, 0.4, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 16]} />
        <meshStandardMaterial color="#0000AA" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Coronary arteries */}
      <mesh position={[0, 0, 0.5]} castShadow>
        <torusGeometry args={[0.35, 0.01, 8, 32]} />
        <meshStandardMaterial color="#AA0000" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Blood particles */}
      <points ref={bloodParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[particleSizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#FF0000"
          sizeAttenuation
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Heart valves */}
      <mesh position={[-0.1, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <ringGeometry args={[0.05, 0.08, 16]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      <mesh position={[0.1, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <ringGeometry args={[0.05, 0.08, 16]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Heart tissue texture overlay */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial 
          color="#AA0000" 
          roughness={0.8} 
          metalness={0.1} 
          transparent 
          opacity={0.3}
          wireframe
        />
      </mesh>
    </group>
  )
}

// 2. Oxygen Delivery - Capillary network with red blood cells carrying oxygen to tissue cells
export function CirculatoryOxygenDeliveryModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const arteriesRef = useRef<THREE.Group>(null)
  const capillariesRef = useRef<THREE.Group>(null)
  const redBloodCellsRef = useRef<THREE.Group>(null)
  const tissueRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      // Subtle pulsing of arteries
      if (arteriesRef.current) {
        const arteryPulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
        arteriesRef.current.scale.set(arteryPulse, arteryPulse, arteryPulse)
      }
      
      // Animate red blood cells
      if (redBloodCellsRef.current) {
        redBloodCellsRef.current.children.forEach((cell, i) => {
          // Move cells along the capillary network
          cell.position.x += 0.005
          
          // Reset position when they reach the end
          if (cell.position.x > 1) {
            cell.position.x = -1
            cell.position.y = (Math.random() - 0.5) * 0.5
            cell.position.z = (Math.random() - 0.5) * 0.5
          }
          
          // Rotate cells for realism
          cell.rotation.x += 0.01
          cell.rotation.y += 0.01
        })
      }
      
      // Subtle movement of tissue cells
      if (tissueRef.current) {
        tissueRef.current.children.forEach((cell, i) => {
          const cellPulse = 1 + Math.sin(state.clock.elapsedTime + i * 0.5) * 0.02
          cell.scale.set(cellPulse, cellPulse, cellPulse)
        })
      }
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Artery */}
      <group ref={arteriesRef}>
        <mesh position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.5, 16]} />
          <meshStandardMaterial color="#AA0000" roughness={0.3} metalness={0.1} transparent opacity={0.8} />
        </mesh>
        
        {/* Artery wall detail */}
        <mesh position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.5, 16]} />
          <meshStandardMaterial 
            color="#CC0000" 
            roughness={0.8} 
            metalness={0.1} 
            transparent 
            opacity={0.3}
            wireframe
          />
        </mesh>
      </group>
      
      {/* Capillary network */}
      <group ref={capillariesRef}>
        {Array.from({ length: 15 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              -0.7 + i * 0.1, 
              (Math.sin(i * 0.5) * 0.2), 
              (Math.cos(i * 0.5) * 0.2)
            ]} 
            rotation={[0, 0, Math.PI / 2]} 
            castShadow
          >
            <cylinderGeometry args={[0.02, 0.02, 0.3 + Math.random() * 0.2, 8]} />
            <meshStandardMaterial color="#CC0000" roughness={0.4} metalness={0.1} transparent opacity={0.6} />
          </mesh>
        ))}
        
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              -0.5 + i * 0.15, 
              (Math.sin(i * 0.8) * 0.15), 
              (Math.cos(i * 0.8) * 0.15) + 0.3
            ]} 
            rotation={[Math.PI / 4, 0, Math.PI / 2]} 
            castShadow
          >
            <cylinderGeometry args={[0.015, 0.015, 0.25 + Math.random() * 0.15, 8]} />
            <meshStandardMaterial color="#CC0000" roughness={0.4} metalness={0.1} transparent opacity={0.6} />
          </mesh>
        ))}
        
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              -0.5 + i * 0.15, 
              (Math.sin(i * 0.8) * 0.15), 
              (Math.cos(i * 0.8) * 0.15) - 0.3
            ]} 
            rotation={[-Math.PI / 4, 0, Math.PI / 2]} 
            castShadow
          >
            <cylinderGeometry args={[0.015, 0.015, 0.25 + Math.random() * 0.15, 8]} />
            <meshStandardMaterial color="#CC0000" roughness={0.4} metalness={0.1} transparent opacity={0.6} />
          </mesh>
        ))}
      </group>
      
      {/* Red blood cells */}
      <group ref={redBloodCellsRef}>
        {Array.from({ length: 30 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              -1 + Math.random() * 2, 
              (Math.random() - 0.5) * 0.5, 
              (Math.random() - 0.5) * 0.5
            ]} 
            rotation={[
              Math.random() * Math.PI, 
              Math.random() * Math.PI, 
              Math.random() * Math.PI
            ]} 
            castShadow
          >
            <cylinderGeometry args={[0.03, 0.03, 0.01, 16]} />
            <meshStandardMaterial color="#FF0000" roughness={0.4} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Tissue cells */}
      <group ref={tissueRef} position={[0.5, 0, 0]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              (Math.random() - 0.5) * 0.6, 
              (Math.random() - 0.5) * 0.6, 
              (Math.random() - 0.5) * 0.6
            ]} 
            castShadow
          >
            <sphereGeometry args={[0.1 + Math.random() * 0.05, 16, 16]} />
            <meshStandardMaterial color="#FFCCAA" roughness={0.6} metalness={0.1} transparent opacity={0.9} />
          </mesh>
        ))}
        
        {/* Cell nuclei */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              (Math.random() - 0.5) * 0.5, 
              (Math.random() - 0.5) * 0.5, 
              (Math.random() - 0.5) * 0.5
            ]} 
            castShadow
          >
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshStandardMaterial color="#6666AA" roughness={0.4} metalness={0.1} />
          </mesh>
        ))}
        
        {/* Oxygen molecules (small particles) */}
        {Array.from({ length: 20 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              (Math.random() - 0.5) * 0.8, 
              (Math.random() - 0.5) * 0.8, 
              (Math.random() - 0.5) * 0.8
            ]} 
            castShadow
          >
            <sphereGeometry args={[0.01, 8, 8]} />
            <meshStandardMaterial color="#00FFFF" roughness={0.3} metalness={0.3} emissive="#00FFFF" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

// 3. Waste Collection - Venous system collecting cellular waste and CO2
export function CirculatoryWasteCollectionModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const systemRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (!animate || !systemRef.current) return
    const time = state.clock.getElapsedTime()
    
    // Simple rotation animation
    systemRef.current.rotation.y = Math.sin(time * 0.5) * 0.2
  })
  
  return (
    <group position={position} scale={scale} ref={systemRef}>
      {/* Central tissue */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
      
      {/* Label */}
      <group position={[0, 1.2, 0]}>
        <mesh>
          <planeGeometry args={[1.5, 0.3]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.1}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          Waste Collection
        </Text>
      </group>
    </group>
  )
}

// 4. Return to Heart - Venous system returning blood to the heart
export function CirculatoryReturnToHeartModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const systemRef = useRef<THREE.Group>(null)
  const heartRef = useRef<THREE.Mesh>(null)
  const venaeCavaeRef = useRef<THREE.Group>(null)
  const bloodCellsRef = useRef<THREE.Group>(null)
  
  // Create vein paths (superior and inferior venae cavae)
  const veinPaths = useMemo(() => {
    // Superior vena cava (from head/arms)
    const superiorVC = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.8, 0), // Start at top
      new THREE.Vector3(0.1, 0.6, 0.1),
      new THREE.Vector3(0.2, 0.4, 0),
      new THREE.Vector3(0.1, 0.2, -0.1),
      new THREE.Vector3(0, 0, 0) // End at heart
    ])
    
    // Inferior vena cava (from lower body)
    const inferiorVC = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.8, 0), // Start at bottom
      new THREE.Vector3(-0.1, -0.6, -0.1),
      new THREE.Vector3(-0.2, -0.4, 0),
      new THREE.Vector3(-0.1, -0.2, 0.1),
      new THREE.Vector3(0, 0, 0) // End at heart
    ])
    
    return [superiorVC, inferiorVC]
  }, [])
  
  // Create blood cell positions in veins
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Heart beating animation
    if (heartRef.current) {
      const beatFactor = 1 + Math.sin(time * 3) * 0.05
      heartRef.current.scale.set(beatFactor, beatFactor, beatFactor)
    }
    
    // Simple rotation animation
    if (systemRef.current) {
      systemRef.current.rotation.y = Math.sin(time * 0.3) * 0.1
    }
  })
  
  return (
    <group position={position} scale={scale} ref={systemRef}>
      {/* Heart */}
      <mesh ref={heartRef} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0000ff" />
      </mesh>
      
      {/* Label */}
      <group position={[0, 1.2, 0]}>
        <mesh>
          <planeGeometry args={[1.5, 0.3]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.1}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          Return to Heart
        </Text>
      </group>
    </group>
  )
}

// 5. Lung Oxygenation - Blood oxygenation in the lungs
export function CirculatoryLungOxygenationModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const systemRef = useRef<THREE.Group>(null)
  const lungsRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Subtle breathing animation for lungs
    if (lungsRef.current) {
      const breathFactor = 1 + Math.sin(time * 0.5) * 0.05
      lungsRef.current.scale.set(breathFactor, breathFactor, breathFactor)
    }
    
    // Simple rotation animation
    if (systemRef.current) {
      systemRef.current.rotation.y = Math.sin(time * 0.3) * 0.1
    }
  })
  
  return (
    <group position={position} scale={scale} ref={systemRef}>
      {/* Lungs */}
      <mesh ref={lungsRef} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#00ff00" />
      </mesh>
      
      {/* Label */}
      <group position={[0, 1.2, 0]}>
        <mesh>
          <planeGeometry args={[1.5, 0.3]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.1}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          Lung Oxygenation
        </Text>
      </group>
    </group>
  )
}
