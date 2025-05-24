"use client"

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

// Import all models directly
import { 
  CirculatoryHeartPumpingModel,
  CirculatoryOxygenDeliveryModel,
  CirculatoryWasteCollectionModel,
  CirculatoryReturnToHeartModel,
  CirculatoryLungOxygenationModel
} from '@/components/3d-models/systems/circulatory-models'

import {
  NervousBrainStructureModel,
  NervousNeuralTransmissionModel,
  NervousSynapticTransmissionModel,
  NervousSensoryProcessingModel,
  NervousMotorControlModel
} from '@/components/3d-models/systems/nervous-models'

import {
  RespiratoryInhalationModel,
  RespiratoryAlveolarExchangeModel,
  RespiratoryGasExchangeModel,
  RespiratoryExhalationModel,
  RespiratoryRegulationModel
} from '@/components/3d-models/systems/respiratory-models'

import {
  SkeletalStructureModel,
  SkeletalProtectionModel,
  SkeletalMovementModel,
  SkeletalBloodCellProductionModel,
  SkeletalMineralStorageModel
} from '@/components/3d-models/systems/skeletal-models'

// Three.js and React Three Fiber imports
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'

// Model data with descriptions
const modelData = {
  circulatory: {
    title: 'Circulatory System',
    models: [
      { id: 1, name: 'Heart Pumping', description: 'Visualize how the heart pumps blood through its chambers and into the circulatory system.' },
      { id: 2, name: 'Oxygen Delivery', description: 'See how oxygen-rich blood travels from the heart through arteries to deliver oxygen to body tissues.' },
      { id: 3, name: 'Waste Collection', description: 'Observe how the venous system collects cellular waste and carbon dioxide from tissues.' },
      { id: 4, name: 'Return to Heart', description: 'Follow the path of deoxygenated blood as it returns to the heart through the venous system.' },
      { id: 5, name: 'Lung Oxygenation', description: 'Explore how blood becomes oxygenated as it passes through the lungs\'s capillary network.' }
    ]
  },
  nervous: {
    title: 'Nervous System',
    models: [
      { id: 1, name: 'Brain Structure', description: 'Explore the structure of the human brain and its different regions.' },
      { id: 2, name: 'Neural Transmission', description: 'Visualize how neurons transmit electrical signals through the nervous system.' },
      { id: 3, name: 'Synaptic Transmission', description: 'See how signals cross the synapse between neurons using neurotransmitters.' },
      { id: 4, name: 'Sensory Processing', description: 'Learn how sensory information is received and processed by the nervous system.' },
      { id: 5, name: 'Motor Control', description: 'Observe how the brain and spinal cord control voluntary and involuntary movements.' }
    ]
  },
  respiratory: {
    title: 'Respiratory System',
    models: [
      { id: 1, name: 'Inhalation', description: 'See how the diaphragm and intercostal muscles work to draw air into the lungs.' },
      { id: 2, name: 'Alveolar Exchange', description: 'Explore the structure of alveoli and how they maximize surface area for gas exchange.' },
      { id: 3, name: 'Gas Exchange', description: 'Visualize how oxygen and carbon dioxide are exchanged between the air and bloodstream.' },
      { id: 4, name: 'Exhalation', description: 'Observe how the respiratory muscles relax to expel air from the lungs.' },
      { id: 5, name: 'Regulation', description: 'Learn how the respiratory center in the brain regulates breathing rate and depth.' }
    ]
  },
  skeletal: {
    title: 'Skeletal System',
    models: [
      { id: 1, name: 'Structure & Support', description: 'Explore how bones provide structural support and shape to the human body.' },
      { id: 2, name: 'Protection', description: 'See how bones protect vital organs from injury.' },
      { id: 3, name: 'Movement', description: 'Visualize how joints and muscles work together to enable body movement.' },
      { id: 4, name: 'Blood Cell Production', description: 'Learn how bone marrow produces blood cells through hematopoiesis.' },
      { id: 5, name: 'Mineral Storage', description: 'Observe how bones store and release minerals like calcium and phosphorus.' }
    ]
  }
};

export default function TestModelsPage() {
  const searchParams = useSearchParams()
  const [activeSystem, setActiveSystem] = useState<string>('circulatory')
  const [activeModel, setActiveModel] = useState<number>(1)
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  
  // Process URL parameters on load
  useEffect(() => {
    const system = searchParams.get('system')
    const model = searchParams.get('model')
    
    if (system && ['circulatory', 'nervous', 'respiratory', 'skeletal'].includes(system)) {
      setActiveSystem(system)
    }
    
    if (model && !isNaN(Number(model)) && Number(model) >= 1 && Number(model) <= 5) {
      setActiveModel(Number(model))
    }
    
    // Check if fullscreen parameter is present
    if (searchParams.get('fullscreen') === 'true') {
      setIsFullscreen(true)
    }
  }, [searchParams])
  const renderModel = () => {
    // Circulatory models
    if (activeSystem === 'circulatory') {
      switch(activeModel) {
        case 1: return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
        case 2: return <CirculatoryOxygenDeliveryModel position={[0, 0, 0]} scale={1} animate={true} />
        case 3: return <CirculatoryWasteCollectionModel position={[0, 0, 0]} scale={1} animate={true} />
        case 4: return <CirculatoryReturnToHeartModel position={[0, 0, 0]} scale={1} animate={true} />
        case 5: return <CirculatoryLungOxygenationModel position={[0, 0, 0]} scale={1} animate={true} />
        default: return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
      }
    }
    
    // Nervous models
    if (activeSystem === 'nervous') {
      switch(activeModel) {
        case 1: return <NervousBrainStructureModel position={[0, 0, 0]} scale={1} animate={true} />
        case 2: return <NervousNeuralTransmissionModel position={[0, 0, 0]} scale={1} animate={true} />
        case 3: return <NervousSynapticTransmissionModel position={[0, 0, 0]} scale={1} animate={true} />
        case 4: return <NervousSensoryProcessingModel position={[0, 0, 0]} scale={1} animate={true} />
        case 5: return <NervousMotorControlModel position={[0, 0, 0]} scale={1} animate={true} />
        default: return <NervousBrainStructureModel position={[0, 0, 0]} scale={1} animate={true} />
      }
    }
    
    // Respiratory models
    if (activeSystem === 'respiratory') {
      switch(activeModel) {
        case 1: return <RespiratoryInhalationModel position={[0, 0, 0]} scale={1} animate={true} />
        case 2: return <RespiratoryAlveolarExchangeModel position={[0, 0, 0]} scale={1} animate={true} />
        case 3: return <RespiratoryGasExchangeModel position={[0, 0, 0]} scale={1} animate={true} />
        case 4: return <RespiratoryExhalationModel position={[0, 0, 0]} scale={1} animate={true} />
        case 5: return <RespiratoryRegulationModel position={[0, 0, 0]} scale={1} animate={true} />
        default: return <RespiratoryInhalationModel position={[0, 0, 0]} scale={1} animate={true} />
      }
    }
    
    // Skeletal models
    if (activeSystem === 'skeletal') {
      switch(activeModel) {
        case 1: return <SkeletalStructureModel position={[0, 0, 0]} scale={1} animate={true} />
        case 2: return <SkeletalProtectionModel position={[0, 0, 0]} scale={1} animate={true} />
        case 3: return <SkeletalMovementModel position={[0, 0, 0]} scale={1} animate={true} />
        case 4: return <SkeletalBloodCellProductionModel position={[0, 0, 0]} scale={1} animate={true} />
        case 5: return <SkeletalMineralStorageModel position={[0, 0, 0]} scale={1} animate={true} />
        default: return <SkeletalStructureModel position={[0, 0, 0]} scale={1} animate={true} />
      }
    }
    
    return <CirculatoryHeartPumpingModel position={[0, 0, 0]} scale={1} animate={true} />
  }
  
  const getModelName = () => {
    const currentSystem = modelData[activeSystem as keyof typeof modelData];
    const currentModel = currentSystem.models.find(m => m.id === activeModel);
    return currentModel ? currentModel.name : '';
  }
  
  const getModelDescription = () => {
    const currentSystem = modelData[activeSystem as keyof typeof modelData];
    const currentModel = currentSystem.models.find(m => m.id === activeModel);
    return currentModel ? currentModel.description : '';
  }
  
  // Toggle fullscreen mode
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  }
  
  // Generate shareable link
  const getShareableLink = () => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    return `${baseUrl}/test-models?system=${activeSystem}&model=${activeModel}&fullscreen=true`;
  }
  
  // Copy link to clipboard
  const copyLinkToClipboard = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(getShareableLink());
      // You could add a toast notification here
    }
  }
  
  return (
    <div className={`${isFullscreen ? 'p-0' : 'container mx-auto py-8'}`}>
      {!isFullscreen && (
        <>
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/health-education">Health Education</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/health-education/interactive">Interactive Learning</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink>Test Models</BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">3D Model Viewer</h1>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={copyLinkToClipboard}>
                Copy Shareable Link
              </Button>
              <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                Enter Fullscreen
              </Button>
            </div>
          </div>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Model System and Type</CardTitle>
              <CardDescription>
                Choose a body system and specific model to explore in 3D
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-4">
                <Tabs value={activeSystem} onValueChange={setActiveSystem} className="w-full">
                  <TabsList className="grid grid-cols-4">
                    <TabsTrigger value="circulatory">Circulatory</TabsTrigger>
                    <TabsTrigger value="nervous">Nervous</TabsTrigger>
                    <TabsTrigger value="respiratory">Respiratory</TabsTrigger>
                    <TabsTrigger value="skeletal">Skeletal</TabsTrigger>
                  </TabsList>
                </Tabs>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                  {modelData[activeSystem as keyof typeof modelData].models.map((model) => (
                    <Button 
                      key={model.id}
                      variant={activeModel === model.id ? "default" : "outline"}
                      onClick={() => setActiveModel(model.id)}
                      className="w-full"
                    >
                      {model.name}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
      
      <Card className={isFullscreen ? 'rounded-none border-0' : ''}>
        {!isFullscreen && (
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <Badge className="mb-2">{modelData[activeSystem as keyof typeof modelData].title}</Badge>
                <CardTitle className="text-2xl">{getModelName()}</CardTitle>
                <CardDescription className="mt-2">{getModelDescription()}</CardDescription>
              </div>
            </div>
          </CardHeader>
        )}
        <CardContent className={isFullscreen ? 'p-0' : ''}>
          <div className={`${isFullscreen ? 'h-screen' : 'h-[500px]'} w-full bg-gray-50 rounded-lg overflow-hidden relative`}>
            <Canvas shadows>
              {/* Camera setup */}
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <OrbitControls 
                enableZoom={true}
                enablePan={true}
                enableRotate={true}
                minDistance={2}
                maxDistance={10}
              />
              
              {/* Lighting setup */}
              <ambientLight intensity={0.5} />
              <directionalLight
                position={[5, 5, 5]}
                intensity={1}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
              />
              <pointLight position={[-5, 5, -5]} intensity={0.5} />
              
              {/* Environment */}
              <color attach="background" args={["#f0f8ff"]} />
              <hemisphereLight intensity={0.5} groundColor="#8d6a58" />
              
              {/* Render the selected model */}
              {renderModel()}
            </Canvas>
            
            {isFullscreen && (
              <div className="absolute top-4 right-4 bg-white bg-opacity-80 p-2 rounded-md shadow-md">
                <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                  Exit Fullscreen
                </Button>
              </div>
            )}
          </div>
          
          {!isFullscreen && (
            <div className="mt-4 flex justify-between items-center">
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  Reset View
                </Button>
                <Button variant="outline" size="sm">
                  Take Screenshot
                </Button>
              </div>
              <div>
                <Badge variant="outline">Use mouse to rotate | Scroll to zoom</Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
