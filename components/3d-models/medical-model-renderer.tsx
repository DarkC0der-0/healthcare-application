"use client"

import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// Import circulatory system models
import { 
  CirculatoryHeartPumpingModel,
  CirculatoryOxygenDeliveryModel,
  CirculatoryWasteCollectionModel,
  CirculatoryReturnToHeartModel,
  CirculatoryLungOxygenationModel
} from './systems/circulatory-models'

// Import nervous system models
import {
  NervousBrainStructureModel as NervousBrainModel,
  NervousNeuralTransmissionModel as NeuralTransmissionModel,
  NervousSynapticTransmissionModel as SynapticTransmissionModel,
  NervousSensoryProcessingModel as SensoryProcessingModel,
  NervousMotorControlModel as MotorControlModel
} from './systems/nervous-models'

// Import respiratory system models
import {
  RespiratoryInhalationModel as InhalationModel,
  RespiratoryAlveolarExchangeModel as AlveolarExchangeModel,
  RespiratoryGasExchangeModel as GasExchangeModel,
  RespiratoryExhalationModel as ExhalationModel,
  RespiratoryRegulationModel
} from './systems/respiratory-models'

// Import skeletal system models
import {
  SkeletalStructureModel as SkeletonStructureModel,
  SkeletalProtectionModel as SkeletonProtectionModel,
  SkeletalMovementModel as JointMovementModel,
  SkeletalBloodCellProductionModel as BloodCellProductionModel,
  SkeletalMineralStorageModel as MineralStorageModel
} from './systems/skeletal-models'

// Types
type ModelType = 'circulatory' | 'nervous' | 'respiratory' | 'skeletal'

interface MedicalModelRendererProps {
  modelType: ModelType
  step: number
  className?: string
}

// Scene component
const Scene = ({ modelType, step }: { modelType: ModelType; step: number }) => {
  // Lighting setup
  const directionalLightRef = useRef<THREE.DirectionalLight>(null)
  
  useFrame((state) => {
    if (directionalLightRef.current) {
      // Subtle light movement for dynamic shadows
      directionalLightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 5
      directionalLightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.2) * 5
    }
  })

  const renderModel = () => {
    switch (modelType) {
      case 'circulatory':
        switch(step) {
          case 1: // Heart Pumping
            return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
          case 2: // Oxygen Delivery
            return <CirculatoryOxygenDeliveryModel position={[0, 0, 0]} scale={1} animate={true} />
          case 3: // Waste Collection
            return <CirculatoryWasteCollectionModel position={[0, 0, 0]} scale={1} animate={true} />
          case 4: // Return to Heart
            return <CirculatoryReturnToHeartModel position={[0, 0, 0]} scale={1} animate={true} />
          case 5: // Lung Oxygenation
            return <CirculatoryLungOxygenationModel position={[0, 0, 0]} scale={1} animate={true} />
          default:
            return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
        }
      case 'nervous':
        switch(step) {
          case 1: // Brain Structure
            return <NervousBrainModel position={[0, 0, 0]} scale={1} animate={true} />
          case 2: // Neural Transmission
            return <NeuralTransmissionModel position={[0, 0, 0]} scale={1} animate={true} />
          case 3: // Synaptic Transmission
            return <SynapticTransmissionModel position={[0, 0, 0]} scale={1} animate={true} />
          case 4: // Sensory Processing
            return <SensoryProcessingModel position={[0, 0, 0]} scale={1} animate={true} />
          case 5: // Motor Control
            return <MotorControlModel position={[0, 0, 0]} scale={1} animate={true} />
          default:
            return <NervousBrainModel position={[0, 0, 0]} scale={1} animate={true} />
        }
      case 'respiratory':
        switch(step) {
          case 1: // Inhalation
            return <InhalationModel position={[0, 0, 0]} scale={1} animate={true} />
          case 2: // Alveolar Exchange
            return <AlveolarExchangeModel position={[0, 0, 0]} scale={1} animate={true} />
          case 3: // Gas Exchange
            return <GasExchangeModel position={[0, 0, 0]} scale={1} animate={true} />
          case 4: // Exhalation
            return <ExhalationModel position={[0, 0, 0]} scale={1} animate={true} />
          case 5: // Regulation
            return <RespiratoryRegulationModel position={[0, 0, 0]} scale={1} animate={true} />
          default:
            return <InhalationModel position={[0, 0, 0]} scale={1} animate={true} />
        }
      case 'skeletal':
        switch(step) {
          case 1: // Structure & Support
            return <SkeletonStructureModel position={[0, 0, 0]} scale={1} animate={true} />
          case 2: // Protection
            return <SkeletonProtectionModel position={[0, 0, 0]} scale={1} animate={true} />
          case 3: // Movement
            return <JointMovementModel position={[0, 0, 0]} scale={1} animate={true} />
          case 4: // Blood Cell Production
            return <BloodCellProductionModel position={[0, 0, 0]} scale={1} animate={true} />
          case 5: // Mineral Storage
            return <MineralStorageModel position={[0, 0, 0]} scale={1} animate={true} />
          default:
            return <SkeletonStructureModel position={[0, 0, 0]} scale={1} animate={true} />
        }
      default:
        return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
    }
  }

  return (
    <>
      {/* Camera setup */}
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={2}
        maxDistance={10}
      />
      
      {/* Lighting setup for ultra-realistic rendering */}
      <ambientLight intensity={0.5} />
      <directionalLight
        ref={directionalLightRef}
        position={[5, 5, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-5, 5, -5]} intensity={0.5} />
      <spotLight 
        position={[0, 10, 0]} 
        angle={0.3} 
        penumbra={1} 
        intensity={0.8} 
        castShadow 
      />
      
      {/* Environment for realistic reflections - using simple color background instead of HDR */}
      <color attach="background" args={["#f0f8ff"]} />
      <hemisphereLight intensity={0.5} groundColor="#8d6a58" />
      
      {/* Render the appropriate model based on type and step */}
      <Suspense fallback={null}>
        {renderModel()}
      </Suspense>
    </>
  )
}

// Main component
const MedicalModelRenderer: React.FC<MedicalModelRendererProps> = ({ 
  modelType, 
  step,
  className = ''
}) => {
  return (
    <motion.div 
      className={`w-full h-[400px] rounded-lg overflow-hidden shadow-lg ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Canvas shadows>
        <Scene modelType={modelType} step={step} />
      </Canvas>
    </motion.div>
  )
}

export default MedicalModelRenderer
