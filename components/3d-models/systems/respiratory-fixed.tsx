"use client"

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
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
  
  useFrame((state) => {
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
      
      // Thorax movement (ribcage lifting)
      if (thoraxRef.current) {
        thoraxRef.current.position.y = 0.1 + breathingCycle * 0.05
        thoraxRef.current.scale.x = 1 + breathingCycle * 0.05
        thoraxRef.current.scale.z = 1 + breathingCycle * 0.05
      }
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Thorax/Ribcage */}
      <group ref={thoraxRef}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[0, 0.3 - i * 0.1, 0]} castShadow>
            <torusGeometry args={[0.5, 0.03, 8, 24, Math.PI * 2]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.3} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Lungs */}
      <mesh ref={leftLungRef} position={[-0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#EF9A9A" roughness={0.6} metalness={0.1} />
      </mesh>
      
      <mesh ref={rightLungRef} position={[0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#EF9A9A" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Diaphragm */}
      <mesh ref={diaphragmRef} position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <sphereGeometry args={[0.5, 24, 24, 0, Math.PI]} />
        <meshStandardMaterial color="#FFCC80" roughness={0.5} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Trachea and bronchi */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.5, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      <mesh position={[-0.1, 0.25, 0]} rotation={[Math.PI / 2, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.04, 0.03, 0.2, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      <mesh position={[0.1, 0.25, 0]} rotation={[Math.PI / 2, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.04, 0.03, 0.2, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Air particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            (Math.random() - 0.5) * 0.2,
            0.5 - Math.random() * 0.8,
            (Math.random() - 0.5) * 0.2
          ]}
          castShadow
        >
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshStandardMaterial color="#E3F2FD" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// 2. Alveolar Exchange - Detailed alveoli structure with bronchioles
export function RespiratoryAlveolarExchangeModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const alveolarSacsRef = useRef<THREE.Group>(null)
  const bronchioleRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (animate) {
      const time = state.clock.elapsedTime
      
      // Gentle pulsing of alveolar sacs
      if (alveolarSacsRef.current) {
        const pulseFactor = 1 + Math.sin(time * 1.5) * 0.05
        alveolarSacsRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor)
      }
      
      // Subtle movement of bronchiole
      if (bronchioleRef.current) {
        bronchioleRef.current.rotation.z = Math.sin(time * 0.5) * 0.05
      }
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Main bronchiole */}
      <mesh ref={bronchioleRef} position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.0, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Alveolar sacs */}
      <group ref={alveolarSacsRef} position={[0, 0, 0]}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 0.4
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          
          return (
            <mesh key={i} position={[x, -0.2, z]} castShadow>
              <sphereGeometry args={[0.15, 16, 12]} />
              <meshStandardMaterial color="#FFCDD2" transparent opacity={0.7} />
            </mesh>
          )
        })}
      </group>
      
      {/* Smaller bronchioles */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        const radius = 0.25
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        
        return (
          <mesh key={i} position={[x, -0.1, z]} rotation={[Math.random() * 0.5, 0, angle]} castShadow>
            <cylinderGeometry args={[0.03, 0.05, 0.3, 8]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
          </mesh>
        )
      })}
    </group>
  )
}

// 3. Gas Exchange - Red blood cells and oxygen/CO2 exchange
export function RespiratoryGasExchangeModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const alveolarSacRef = useRef<THREE.Mesh>(null)
  const capillaryRef = useRef<THREE.Group>(null)
  const redBloodCellsRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (animate) {
      const time = state.clock.elapsedTime
      
      // Alveolar sac gentle pulsing
      if (alveolarSacRef.current) {
        const pulseFactor = 1 + Math.sin(time * 1.5) * 0.03
        alveolarSacRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor)
      }
      
      // Red blood cells moving through capillary
      if (redBloodCellsRef.current) {
        redBloodCellsRef.current.position.x = Math.sin(time * 0.5) * 0.5
        
        // Change color as they pick up oxygen
        const children = redBloodCellsRef.current.children
        children.forEach((child, i) => {
          if (child instanceof THREE.Mesh) {
            const material = child.material as THREE.MeshStandardMaterial
            // Transition from dark red to bright red as they move through
            const position = child.position.x + redBloodCellsRef.current!.position.x
            const oxygenation = (position + 0.5) / 1.0 // 0 to 1 based on position
            material.color.setRGB(0.8 + oxygenation * 0.2, 0.1 + oxygenation * 0.1, 0.1 + oxygenation * 0.1)
          }
        })
      }
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Alveolar sac */}
      <mesh ref={alveolarSacRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 24, 16]} />
        <meshStandardMaterial color="#FFCDD2" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Capillary network */}
      <group ref={capillaryRef} position={[0, -0.3, 0]}>
        <mesh>
          <torusGeometry args={[0.4, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#BBDEFB" transparent opacity={0.7} />
        </mesh>
      </group>
      
      {/* Red blood cells */}
      <group ref={redBloodCellsRef} position={[0, -0.3, 0]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[-0.4 + i * 0.1, 0, 0]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
            <meshStandardMaterial color="#B71C1C" roughness={0.3} />
          </mesh>
        ))}
      </group>
      
      {/* Oxygen particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh 
          key={`oxygen-${i}`} 
          position={[
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5
          ]}
        >
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshStandardMaterial color="#E3F2FD" emissive="#4FC3F7" emissiveIntensity={0.5} />
        </mesh>
      ))}
      
      {/* CO2 particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh 
          key={`co2-${i}`} 
          position={[
            (Math.random() - 0.5) * 0.3,
            -0.3 + (Math.random() - 0.5) * 0.1,
            (Math.random() - 0.5) * 0.3
          ]}
        >
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshStandardMaterial color="#BDBDBD" emissive="#9E9E9E" emissiveIntensity={0.3} />
        </mesh>
      ))}
    </group>
  )
}

// 4. Exhalation - Diaphragm relaxation, lung contraction, and air expulsion
export function RespiratoryExhalationModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const thoraxRef = useRef<THREE.Group>(null)
  const diaphragmRef = useRef<THREE.Mesh>(null)
  const leftLungRef = useRef<THREE.Mesh>(null)
  const rightLungRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (animate) {
      const time = state.clock.elapsedTime
      // Invert the breathing cycle for exhalation
      const breathingCycle = (Math.sin(time * 0.5 + Math.PI) + 1) / 2 // 0 to 1 breathing cycle, phase shifted
      
      // Diaphragm movement (relaxes upward during exhalation)
      if (diaphragmRef.current) {
        diaphragmRef.current.position.y = -0.6 - (1 - breathingCycle) * 0.2
        
        // Return to dome shape during relaxation
        const flatness = 1 - (1 - breathingCycle) * 0.3
        diaphragmRef.current.scale.set(1, flatness, 1)
      }
      
      // Lung contraction
      if (leftLungRef.current && rightLungRef.current) {
        const contraction = 1 + (1 - breathingCycle) * 0.15
        leftLungRef.current.scale.set(contraction, contraction, contraction)
        rightLungRef.current.scale.set(contraction, contraction, contraction)
      }
      
      // Thorax movement (ribcage moving down)
      if (thoraxRef.current) {
        thoraxRef.current.position.y = 0.1 - breathingCycle * 0.05
        thoraxRef.current.scale.x = 1 - breathingCycle * 0.05
        thoraxRef.current.scale.z = 1 - breathingCycle * 0.05
      }
    }
  })
  
  return (
    <group position={position} scale={scale}>
      {/* Thorax/Ribcage */}
      <group ref={thoraxRef}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[0, 0.3 - i * 0.1, 0]} castShadow>
            <torusGeometry args={[0.5, 0.03, 8, 24, Math.PI * 2]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.3} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Lungs (contracted during exhalation) */}
      <mesh ref={leftLungRef} position={[-0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#EF9A9A" roughness={0.6} metalness={0.1} />
      </mesh>
      
      <mesh ref={rightLungRef} position={[0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#EF9A9A" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Diaphragm (relaxed/domed during exhalation) */}
      <mesh ref={diaphragmRef} position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <sphereGeometry args={[0.5, 24, 24, 0, Math.PI]} />
        <meshStandardMaterial color="#FFCC80" roughness={0.5} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Trachea and bronchi */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.5, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      <mesh position={[-0.1, 0.25, 0]} rotation={[Math.PI / 2, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.04, 0.03, 0.2, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      <mesh position={[0.1, 0.25, 0]} rotation={[Math.PI / 2, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.04, 0.03, 0.2, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Air particles moving upward */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            (Math.random() - 0.5) * 0.2,
            0.3 + Math.random() * 0.5, // Higher in the respiratory tract
            (Math.random() - 0.5) * 0.2
          ]}
        >
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshStandardMaterial color="#BDBDBD" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// 5. Regulation - Brain stem and chemoreceptors
export function RespiratoryRegulationModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const brainStemRef = useRef<THREE.Mesh>(null)
  const chemoreceptorsRef = useRef<THREE.Group>(null)
  const signalPathwaysRef = useRef<THREE.Group>(null)
  const diaphragmRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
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
