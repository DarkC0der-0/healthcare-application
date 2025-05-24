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

// 1. Brain Structure - Detailed brain model showing different regions and their functions
export function NervousBrainStructureModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const brainRef = useRef<THREE.Group>(null)
  const cerebrumRef = useRef<THREE.Mesh>(null)
  const cerebellumRef = useRef<THREE.Mesh>(null)
  const brainStemRef = useRef<THREE.Mesh>(null)
  const activationRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      if (brainRef.current) {
        // Subtle rotation for viewing
        brainRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
      
      // Subtle pulsing of brain regions
      if (cerebrumRef.current) {
        const cerebrumPulse = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.01
        cerebrumRef.current.scale.set(cerebrumPulse, cerebrumPulse, cerebrumPulse)
      }
      
      if (cerebellumRef.current) {
        const cerebellumPulse = 1 + Math.sin(state.clock.elapsedTime * 0.5 + 0.5) * 0.01
        cerebellumRef.current.scale.set(cerebellumPulse, cerebellumPulse, cerebellumPulse)
      }
      
      // Animate neural activation points
      if (activationRef.current) {
        activationRef.current.children.forEach((point, i) => {
          if (point instanceof THREE.Mesh) {
            // Random activation pattern
            const intensity = (Math.sin(state.clock.elapsedTime * 2 + i) + 1) / 2
            if (point.material instanceof THREE.MeshStandardMaterial) {
              point.material.emissiveIntensity = intensity
            }
          }
        })
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={brainRef}>
      {/* Cerebrum - Main brain mass */}
      <mesh ref={cerebrumRef} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Brain convolutions/sulci */}
      <mesh castShadow>
        <sphereGeometry args={[0.51, 32, 32]} />
        <meshStandardMaterial 
          color="#E6B0AA" 
          roughness={0.8} 
          metalness={0.1} 
          wireframe 
          transparent 
          opacity={0.5}
        />
      </mesh>
      
      {/* Left hemisphere */}
      <mesh position={[-0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Right hemisphere */}
      <mesh position={[0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      
      {/* Cerebellum */}
      <mesh position={[0, -0.4, 0]} ref={cerebellumRef} castShadow>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color="#F1948A" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Brain stem */}
      <mesh position={[0, -0.6, 0]} ref={brainStemRef} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
        <meshStandardMaterial color="#E6B0AA" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Frontal lobe */}
      <mesh position={[0, 0.2, 0.4]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.7} />
      </mesh>
      
      {/* Parietal lobe */}
      <mesh position={[0, 0.2, -0.3]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.7} />
      </mesh>
      
      {/* Temporal lobe - left */}
      <mesh position={[-0.4, -0.1, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.7} />
      </mesh>
      
      {/* Temporal lobe - right */}
      <mesh position={[0.4, -0.1, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#F5B7B1" roughness={0.7} metalness={0.1} transparent opacity={0.7} />
      </mesh>
      
      {/* Neural activation points */}
      <group ref={activationRef}>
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
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial 
              color="#FFFFFF" 
              emissive="#88CCFF" 
              emissiveIntensity={0.5} 
              roughness={0.3} 
              metalness={0.5}
            />
          </mesh>
        ))}
      </group>
      
      {/* Neural connections */}
      {Array.from({ length: 15 }).map((_, i) => {
        const startPoint = new THREE.Vector3(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7
        )
        const endPoint = new THREE.Vector3(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7
        )
        
        // Create a curve between points
        const curve = new THREE.QuadraticBezierCurve3(
          startPoint,
          new THREE.Vector3(
            (startPoint.x + endPoint.x) / 2 + (Math.random() - 0.5) * 0.2,
            (startPoint.y + endPoint.y) / 2 + (Math.random() - 0.5) * 0.2,
            (startPoint.z + endPoint.z) / 2 + (Math.random() - 0.5) * 0.2
          ),
          endPoint
        )
        
        const points = curve.getPoints(20)
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        
        return (
          <primitive key={i} object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: "#AACCFF", transparent: true, opacity: 0.5 }))} />
        )
      })}
      
      {/* Labels for brain regions */}
      <group position={[0, 0.7, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#FF5555" />
        </mesh>
      </group>
      
      <group position={[0, -0.7, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#55FF55" />
        </mesh>
      </group>
      
      <group position={[0.7, 0, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#5555FF" />
        </mesh>
      </group>
    </group>
  )
}

// 2. Neural Transmission - Neuron with action potential propagation along axon
export function NervousNeuralTransmissionModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const neuronRef = useRef<THREE.Group>(null)
  const cellBodyRef = useRef<THREE.Mesh>(null)
  const actionPotentialRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (animate) {
      if (neuronRef.current) {
        // Subtle rotation for viewing
        neuronRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
      
      // Subtle pulsing of cell body
      if (cellBodyRef.current) {
        const cellPulse = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02
        cellBodyRef.current.scale.set(cellPulse, cellPulse, cellPulse)
      }
      
      // Animate action potential propagation
      if (actionPotentialRef.current) {
        actionPotentialRef.current.children.forEach((signal, i) => {
          // Reset position when signal reaches end of axon
          if (signal.position.x > 1.5) {
            signal.position.x = -1.5
          } else {
            // Move signal along axon
            signal.position.x += 0.01
          }
          
          // Vary signal intensity
          if (signal instanceof THREE.Mesh && signal.material instanceof THREE.MeshStandardMaterial) {
            signal.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.5
          }
        })
      }
    }
  })

  return (
    <group position={position} scale={scale} ref={neuronRef}>
      {/* Cell body (soma) */}
      <mesh ref={cellBodyRef} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Nucleus */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#8E44AD" roughness={0.5} metalness={0.1} />
      </mesh>
      
      {/* Dendrites */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const length = 0.3 + Math.random() * 0.3
        return (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh position={[length/2, 0, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
              <cylinderGeometry args={[0.03, 0.01, length, 8]} />
              <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
            </mesh>
            
            {/* Dendrite branches */}
            {Math.random() > 0.5 && (
              <mesh 
                position={[length * 0.7, 0, 0]} 
                rotation={[0, 0, Math.PI/2 + (Math.random() - 0.5) * 0.5]} 
                castShadow
              >
                <cylinderGeometry args={[0.01, 0.005, length * 0.5, 8]} />
                <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
              </mesh>
            )}
          </group>
        )
      })}
      
      {/* Axon hillock */}
      <mesh position={[0.4, 0, 0]} castShadow>
        <coneGeometry args={[0.15, 0.3, 16]} />
        <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Axon */}
      <mesh position={[0.9, 0, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 16]} />
        <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Myelin sheath segments */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[0.4 + i * 0.3, 0, 0]} 
          rotation={[0, 0, Math.PI/2]} 
          castShadow
        >
          <cylinderGeometry args={[0.08, 0.08, 0.2, 16]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.2} transparent opacity={0.9} />
        </mesh>
      ))}
      
      {/* Nodes of Ranvier */}
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[0.55 + i * 0.3, 0, 0]} 
          castShadow
        >
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
        </mesh>
      ))}
      
      {/* Axon terminals */}
      <group position={[1.7, 0, 0]}>
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI - Math.PI/2
          const length = 0.2 + Math.random() * 0.1
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh position={[length/2, 0, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
                <cylinderGeometry args={[0.03, 0.04, length, 8]} />
                <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
              </mesh>
              
              {/* Terminal buttons */}
              <mesh position={[length, 0, 0]} castShadow>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial color="#9B59B6" roughness={0.6} metalness={0.1} />
              </mesh>
            </group>
          )
        })}
      </group>
      
      {/* Action potential propagation */}
      <group ref={actionPotentialRef}>
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[-1.5 + i * 0.8, 0, 0]} 
            castShadow
          >
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial 
              color="#FFFFFF" 
              emissive="#FFAA00" 
              emissiveIntensity={0.8} 
              roughness={0.3} 
              metalness={0.5}
            />
          </mesh>
        ))}
      </group>
      
      {/* Ion channels */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            -0.5 + i * 0.3, 
            0.3 * Math.sin(i), 
            0.3 * Math.cos(i)
          ]} 
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]} 
          castShadow
        >
          <boxGeometry args={[0.03, 0.03, 0.03]} />
          <meshStandardMaterial color="#FFCC00" roughness={0.4} metalness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

// 3. Synaptic Transmission - Neurotransmitter release and receptor binding
export function NervousSynapticTransmissionModel({ position = [0, 0, 0], scale = 3, animate = true }: ModelProps) {
  const synapseRef = useRef<THREE.Group>(null)
  const presynapticRef = useRef<THREE.Mesh>(null)
  const postsynapticRef = useRef<THREE.Mesh>(null)
  const vesiclesRef = useRef<THREE.Group>(null)
  const neurotransmittersRef = useRef<THREE.Group>(null)
  const receptorsRef = useRef<THREE.Group>(null)
  
  // Create neurotransmitter particles
  const particleCount = 40
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      // Position particles inside vesicles
      const angle = Math.random() * Math.PI * 2
      const radius = 0.05 + Math.random() * 0.05
      arr[i3] = Math.cos(angle) * radius * 0.5
      arr[i3 + 1] = 0.1 + Math.random() * 0.1 // Inside presynaptic terminal
      arr[i3 + 2] = Math.sin(angle) * radius * 0.5
    }
    return arr
  }, [particleCount])
  
  // Create receptor positions
  const receptorPositions = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const radius = 0.15
      return {
        position: [
          radius * Math.cos(angle) * 0.5,
          -0.1, // On postsynaptic membrane
          radius * Math.sin(angle) * 0.5
        ] as [number, number, number],
        scale: 0.02 + Math.random() * 0.01,
        activated: false
      }
    })
  }, [])
  
  // Track which neurotransmitters are released
  const releasedParticles = useMemo(() => new Array(particleCount).fill(false), [particleCount])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Subtle rotation of the entire synapse
    if (synapseRef.current) {
      synapseRef.current.rotation.y = Math.sin(time * 0.2) * 0.1
    }
    
    // Presynaptic terminal activity (action potential arrival)
    if (presynapticRef.current) {
      const material = presynapticRef.current.material as THREE.MeshStandardMaterial
      
      // Simulate action potential arrival
      if (Math.random() < 0.01) {
        material.emissiveIntensity = 1.0
        
        // Release neurotransmitters
        for (let i = 0; i < 5; i++) {
          const randomIndex = Math.floor(Math.random() * particleCount)
          releasedParticles[randomIndex] = true
        }
      } else {
        // Gradually fade
        material.emissiveIntensity *= 0.95
      }
    }
    
    // Neurotransmitter movement
    if (neurotransmittersRef.current && neurotransmittersRef.current.children.length > 0) {
      neurotransmittersRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh && releasedParticles[i]) {
          // Move released neurotransmitters toward receptors
          child.position.y -= 0.01
          
          // Check if neurotransmitter reached receptors
          if (child.position.y < -0.08) {
            // Find closest receptor
            if (receptorsRef.current && receptorsRef.current.children.length > 0) {
              let closestDistance = Infinity
              let closestReceptor: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | null = null
              
              receptorsRef.current.children.forEach((obj) => {
                const receptor = obj as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
                if (receptor.material) {
                  const distance = child.position.distanceTo(receptor.position)
                  if (distance < closestDistance) {
                    closestDistance = distance
                    closestReceptor = receptor
                  }
                }
              })
              
              // Bind to receptor if close enough
              if (closestReceptor && closestDistance < 0.05) {
                // Activate receptor
                const receptorMesh = closestReceptor as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
                const material = Array.isArray(receptorMesh.material) 
                  ? receptorMesh.material[0]
                  : receptorMesh.material;
                material.emissiveIntensity = 1.0
                
                // Reset neurotransmitter
                child.position.set(
                  (Math.random() - 0.5) * 0.1,
                  0.1 + Math.random() * 0.1,
                  (Math.random() - 0.5) * 0.1
                )
                releasedParticles[i] = false
                
                // Activate postsynaptic terminal
                if (postsynapticRef.current) {
                  const postMaterial = postsynapticRef.current.material as THREE.MeshStandardMaterial
                  postMaterial.emissiveIntensity = 0.8
                }
              }
              
              // Return to vesicle if missed receptors
              if (child.position.y < -0.2) {
                child.position.set(
                  (Math.random() - 0.5) * 0.1,
                  0.1 + Math.random() * 0.1,
                  (Math.random() - 0.5) * 0.1
                )
                releasedParticles[i] = false
              }
            }
          }
        }
      })
    }
    
    // Receptor activity
    if (receptorsRef.current && receptorsRef.current.children.length > 0) {
      receptorsRef.current.children.forEach((child) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          // Gradually fade receptor activation
          material.emissiveIntensity *= 0.95
        }
      })
    }
    
    // Postsynaptic terminal activity
    if (postsynapticRef.current) {
      const material = postsynapticRef.current.material as THREE.MeshStandardMaterial
      // Gradually fade postsynaptic activation
      material.emissiveIntensity *= 0.97
    }
  })
  
  return (
    <group position={position} scale={scale} ref={synapseRef}>
      {/* Synaptic cleft */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#E0F7FA" transparent opacity={0.3} />
      </mesh>
      
      {/* Presynaptic terminal */}
      <mesh position={[0, 0.2, 0]} ref={presynapticRef} castShadow>
        <sphereGeometry args={[0.2, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#81D4FA" 
          emissive="#29B6F6"
          emissiveIntensity={0.2}
          roughness={0.6} 
          metalness={0.2} 
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Postsynaptic terminal */}
      <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]} ref={postsynapticRef} castShadow>
        <sphereGeometry args={[0.2, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#B3E5FC" 
          emissive="#03A9F4"
          emissiveIntensity={0}
          roughness={0.6} 
          metalness={0.2} 
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Synaptic vesicles */}
      <group ref={vesiclesRef}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const radius = 0.1
          return (
            <mesh 
              key={i} 
              position={[
                radius * Math.cos(angle),
                0.15,
                radius * Math.sin(angle)
              ]}
              castShadow
            >
              <sphereGeometry args={[0.03, 16, 16]} />
              <meshStandardMaterial 
                color="#B39DDB" 
                roughness={0.5} 
                metalness={0.2} 
                transparent 
                opacity={0.9} 
              />
            </mesh>
          )
        })}
      </group>
      
      {/* Neurotransmitters */}
      <group ref={neurotransmittersRef}>
        {Array.from({ length: particleCount }).map((_, i) => (
          <mesh 
            key={i} 
            position={[
              particlePositions[i * 3],
              particlePositions[i * 3 + 1],
              particlePositions[i * 3 + 2]
            ]}
            castShadow
          >
            <sphereGeometry args={[0.01, 8, 8]} />
            <meshStandardMaterial 
              color="#CE93D8" 
              emissive="#9C27B0"
              emissiveIntensity={0.5}
              transparent 
              opacity={0.8} 
            />
          </mesh>
        ))}
      </group>
      
      {/* Receptors */}
      <group ref={receptorsRef}>
        {receptorPositions.map((receptor, i: number) => (
          <mesh
            key={i}
            position={receptor.position}
            scale={receptor.scale}
            castShadow
          >
            <cylinderGeometry args={[0.5, 1, 1, 8]} />
            <meshStandardMaterial 
              color="#80CBC4" 
              emissive="#26A69A"
              emissiveIntensity={0}
              roughness={0.6} 
              metalness={0.2} 
            />
          </mesh>
        ))}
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
          Synaptic Transmission
        </Text>
      </group>
    </group>
  )
}

// 4. Sensory Processing - Receptor activation and signal transmission to brain
export function NervousSensoryProcessingModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const sensorSystemRef = useRef<THREE.Group>(null)
  const receptorsRef = useRef<THREE.Group>(null)
  const nervePathwayRef = useRef<THREE.Group>(null)
  const brainProcessingRef = useRef<THREE.Group>(null)
  const signalRef = useRef<THREE.Group>(null)
  
  // Create signal particles for visualization
  const particleCount = 50
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      // Position particles along the nerve pathway
      arr[i3] = 0
      arr[i3 + 1] = -0.8 + (i / particleCount) * 1.6 // Distribute along y-axis
      arr[i3 + 2] = 0
    }
    return arr
  }, [particleCount])
  
  // Receptor positions around the skin
  const receptorPositions = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const radius = 0.3
      return {
        position: [
          radius * Math.cos(angle),
          -0.8, // Bottom of the model
          radius * Math.sin(angle)
        ] as [number, number, number],
        scale: 0.03 + Math.random() * 0.02,
        type: i % 3 // 0: touch, 1: temperature, 2: pain
      }
    })
  }, [])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Subtle rotation of the entire system
    if (sensorSystemRef.current) {
      sensorSystemRef.current.rotation.y = Math.sin(time * 0.2) * 0.1
    }
    
    // Receptor activation (random receptors "fire")
    if (receptorsRef.current && receptorsRef.current.children.length > 0) {
      receptorsRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          
          // Randomly activate receptors
          if (Math.random() < 0.01) {
            material.emissiveIntensity = 1.0
          } else {
            // Gradually fade
            material.emissiveIntensity *= 0.95
          }
        }
      })
    }
    
    // Signal propagation along the nerve pathway
    if (signalRef.current && signalRef.current.children.length > 0) {
      signalRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          // Move signals up the pathway
          child.position.y += 0.01
          
          // Reset position when reaching the brain
          if (child.position.y > 0.8) {
            child.position.y = -0.8
            
            // Activate brain processing when signals arrive
            if (brainProcessingRef.current) {
              const brainParts = brainProcessingRef.current.children
              if (brainParts.length > 0) {
                const randomPart = brainParts[Math.floor(Math.random() * brainParts.length)]
                if (randomPart instanceof THREE.Mesh) {
                  const material = randomPart.material as THREE.MeshStandardMaterial
                  material.emissiveIntensity = 1.0
                }
              }
            }
          }
        }
      })
    }
    
    // Brain processing activity
    if (brainProcessingRef.current && brainProcessingRef.current.children.length > 0) {
      brainProcessingRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          // Gradually fade brain activity
          material.emissiveIntensity *= 0.98
        }
      })
    }
  })
  
  return (
    <group position={position} scale={scale} ref={sensorSystemRef}>
      {/* Skin/receptor surface */}
      <mesh position={[0, -0.8, 0]} rotation={[Math.PI/2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        <meshStandardMaterial color="#FFE0B2" roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Sensory receptors */}
      <group ref={receptorsRef}>
        {receptorPositions.map((receptor: { position: [number, number, number]; scale: number; type: number }, i: number) => {
          // Different colors for different receptor types
          const colors = ["#4FC3F7", "#FF8A65", "#E57373"] // touch, temperature, pain
          const emissiveColors = ["#29B6F6", "#FF5722", "#F44336"]
          
          return (
            <mesh
              key={i}
              position={receptor.position}
              scale={receptor.scale}
              castShadow
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial 
                color={colors[receptor.type]} 
                emissive={emissiveColors[receptor.type]}
                emissiveIntensity={0}
                roughness={0.6} 
                metalness={0.3} 
              />
            </mesh>
          )
        })}
      </group>
      
      {/* Nerve pathway */}
      <group ref={nervePathwayRef}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.6, 8]} />
          <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.2} />
        </mesh>
        
        {/* Nerve branches to receptors */}
        {receptorPositions.map((receptor: { position: [number, number, number]; scale: number; type: number }, i: number) => (
          <mesh key={i} castShadow>
            <tubeGeometry args={[
              new THREE.CatmullRomCurve3([
                new THREE.Vector3(0, -0.7, 0),
                new THREE.Vector3(
                  receptor.position[0] * 0.5, 
                  -0.75, 
                  receptor.position[2] * 0.5
                ),
                new THREE.Vector3(
                  receptor.position[0], 
                  receptor.position[1], 
                  receptor.position[2]
                )
              ]),
              20, // tubular segments
              0.01, // radius
              8, // radial segments
              false // closed
            ]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Signal particles */}
      <group ref={signalRef}>
        {Array.from({ length: 10 }).map((_, i) => {
          // Distribute signals along the nerve pathway with random offsets
          const yPos = -0.8 + (i / 10) * 1.6;
          const xOffset = (Math.random() - 0.5) * 0.01;
          const zOffset = (Math.random() - 0.5) * 0.01;
          
          return (
            <mesh 
              key={i} 
              position={[xOffset, yPos, zOffset]}
              scale={[0.5, 0.5, 0.5]}
              castShadow
            >
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial 
                color="#FFEB3B" 
                emissive="#FFC107"
                emissiveIntensity={0.8}
                transparent 
                opacity={0.8} 
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Brain processing region */}
      <group ref={brainProcessingRef} position={[0, 0.8, 0]}>
        {/* Simplified brain regions */}
        <mesh position={[0, 0.1, 0]} castShadow>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial 
            color="#E1BEE7" 
            emissive="#9C27B0"
            emissiveIntensity={0}
            roughness={0.6} 
            metalness={0.2} 
          />
        </mesh>
        
        {/* Brain subregions */}
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2
          return (
            <mesh 
              key={i} 
              position={[
                0.12 * Math.cos(angle),
                0.1 + 0.12 * Math.sin(angle),
                0.12 * Math.sin(angle) * Math.cos(angle)
              ]}
              castShadow
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial 
                color="#CE93D8" 
                emissive="#8E24AA"
                emissiveIntensity={0}
                roughness={0.6} 
                metalness={0.2} 
              />
            </mesh>
          )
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
          Sensory Processing
        </Text>
      </group>
    </group>
  )
}

// 5. Motor Control - Motor cortex, descending pathways, and muscle activation
export function NervousMotorControlModel({ position = [0, 0, 0], scale = 1, animate = true }: ModelProps) {
  const motorSystemRef = useRef<THREE.Group>(null)
  const brainMotorRef = useRef<THREE.Mesh>(null)
  const spinalCordRef = useRef<THREE.Mesh>(null)
  const muscleRef = useRef<THREE.Group>(null)
  const signalRef = useRef<THREE.Group>(null)
  
  // Create signal particles for visualization
  const particleCount = 30
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      // Position particles along the nerve pathway
      arr[i3] = 0
      arr[i3 + 1] = 0.8 - (i / particleCount) * 1.6 // Distribute from brain down
      arr[i3 + 2] = 0
    }
    return arr
  }, [particleCount])
  
  // Muscle fiber positions
  const musclePositions = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => {
      return {
        position: [
          -0.2 + (i % 4) * 0.13,
          -0.8 + Math.floor(i / 4) * 0.15,
          0
        ] as [number, number, number],
        scale: 0.03 + Math.random() * 0.01,
        rotation: [0, 0, Math.PI / 2] as [number, number, number],
        activated: false
      }
    })
  }, [])
  
  useFrame((state) => {
    if (!animate) return
    const time = state.clock.getElapsedTime()
    
    // Subtle rotation of the entire system
    if (motorSystemRef.current) {
      motorSystemRef.current.rotation.y = Math.sin(time * 0.2) * 0.1
    }
    
    // Brain motor cortex activation (pulsing)
    if (brainMotorRef.current) {
      const material = brainMotorRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 0.3 + Math.sin(time * 2) * 0.2
      
      // Randomly initiate motor commands
      if (Math.random() < 0.01) {
        material.emissiveIntensity = 1.0
        
        // Reset all signal particles to start at brain
        if (signalRef.current && signalRef.current.children.length > 0) {
          const randomSignal = signalRef.current.children[Math.floor(Math.random() * signalRef.current.children.length)]
          if (randomSignal instanceof THREE.Mesh) {
            randomSignal.position.y = 0.8
          }
        }
      }
    }
    
    // Signal propagation down the nerve pathway
    if (signalRef.current && signalRef.current.children.length > 0) {
      signalRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          // Move signals down the pathway
          child.position.y -= 0.01
          
          // Activate muscles when signals reach them
          if (child.position.y < -0.7) {
            child.position.y = 0.8 // Reset to brain
            
            // Activate random muscle fibers
            if (muscleRef.current && muscleRef.current.children.length > 0) {
              const randomMuscleIndex = Math.floor(Math.random() * muscleRef.current.children.length)
              const randomMuscle = muscleRef.current.children[randomMuscleIndex]
              
              if (randomMuscle instanceof THREE.Mesh) {
                const material = randomMuscle.material as THREE.MeshStandardMaterial
                material.emissiveIntensity = 1.0
                
                // Contract the muscle (scale it)
                const originalScale = randomMuscle.scale.clone()
                randomMuscle.scale.y *= 1.2
                
                // Return to original scale after a delay
                setTimeout(() => {
                  if (randomMuscle) {
                    randomMuscle.scale.copy(originalScale)
                  }
                }, 300)
              }
            }
          }
        }
      })
    }
    
    // Muscle fibers gradually return to resting state
    if (muscleRef.current && muscleRef.current.children.length > 0) {
      muscleRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          material.emissiveIntensity *= 0.95
        }
      })
    }
  })
  
  return (
    <group position={position} scale={scale} ref={motorSystemRef}>
      {/* Brain motor cortex */}
      <mesh position={[0, 0.8, 0]} ref={brainMotorRef} castShadow>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial 
          color="#90CAF9" 
          emissive="#2196F3"
          emissiveIntensity={0.3}
          roughness={0.6} 
          metalness={0.2} 
        />
      </mesh>
      
      {/* Spinal cord */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} ref={spinalCordRef} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1.6, 8]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.2} />
      </mesh>
      
      {/* Nerve branches to muscles */}
      <group>
        {musclePositions.map((muscle, i: number) => (
          <mesh key={i} castShadow>
            <tubeGeometry args={[
              new THREE.CatmullRomCurve3([
                new THREE.Vector3(0, -0.6, 0),
                new THREE.Vector3(
                  muscle.position[0] * 0.5, 
                  -0.7, 
                  muscle.position[2]
                ),
                new THREE.Vector3(
                  muscle.position[0], 
                  muscle.position[1], 
                  muscle.position[2]
                )
              ]),
              20, // tubular segments
              0.01, // radius
              8, // radial segments
              false // closed
            ]} />
            <meshStandardMaterial color="#E0E0E0" roughness={0.4} metalness={0.2} />
          </mesh>
        ))}
      </group>
      
      {/* Muscle fibers */}
      <group ref={muscleRef}>
        {musclePositions.map((muscle, i: number) => {
          // Set initial scale for muscle fibers
          const initialScale = muscle.scale || 1;
          
          return (
            <mesh
              key={i}
              position={muscle.position}
              rotation={muscle.rotation}
              scale={[initialScale, initialScale, initialScale]}
              castShadow
            >
              <capsuleGeometry args={[0.1, 0.4, 8, 16]} />
              <meshStandardMaterial 
                color="#EF9A9A" 
                emissive="#E57373"
                emissiveIntensity={0.2}
                roughness={0.7} 
                metalness={0.1} 
              />
            </mesh>
          );
        })}
      </group>
      
      {/* Signal particles */}
      <group ref={signalRef}>
        {Array.from({ length: 5 }).map((_, i) => {
          // Distribute signals along the nerve pathway with random offsets
          const yPos = 0.8 - (i / 5) * 1.6;
          const xOffset = (Math.random() - 0.5) * 0.01;
          const zOffset = (Math.random() - 0.5) * 0.01;
          
          return (
            <mesh 
              key={i} 
              position={[xOffset, yPos, zOffset]}
              scale={[0.5, 0.5, 0.5]}
              castShadow
            >
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial 
                color="#FFEB3B" 
                emissive="#FFC107"
                emissiveIntensity={0.8}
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
          Motor Control
        </Text>
      </group>
    </group>
  )
}
