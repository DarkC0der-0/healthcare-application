"use client"

import { useState, useEffect, Suspense } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Brain, TreesIcon as Lungs, Bone, ArrowRight, ArrowLeft, Play, Pause, RotateCcw } from "lucide-react"
import dynamic from "next/dynamic"

// Dynamically import the original 3D model renderer with no SSR to avoid hydration issues
const MedicalModelRenderer = dynamic(
  () => import("@/components/3d-models/medical-model-renderer"),
  { 
    ssr: false, 
    loading: () => (
      <div className="h-[400px] w-full flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-blue-700 font-medium">Loading 3D model...</p>
        </div>
      </div>
    )
  }
)

interface AnimatedMedicalIllustrationProps {
  className?: string
  modelType?: 'circulatory' | 'nervous' | 'respiratory' | 'skeletal'
  step?: number
}

type SystemType = 'circulatory' | 'nervous' | 'respiratory' | 'skeletal';

export function AnimatedMedicalIllustration({ className = "", modelType, step }: AnimatedMedicalIllustrationProps) {
  const [activeSystem, setActiveSystem] = useState<SystemType>(modelType || "circulatory")
  const [activeStep, setActiveStep] = useState(step ? step - 1 : 0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [interval, setIntervalId] = useState<NodeJS.Timeout | null>(null)
  
  // Update state when props change
  useEffect(() => {
    if (modelType) {
      setActiveSystem(modelType)
    }
    if (step !== undefined) {
      setActiveStep(step - 1)
    }
  }, [modelType, step])

  const medicalSystems = {
    circulatory: {
      title: "Circulatory System",
      description: "How blood flows through your body",
      icon: <Heart className="h-5 w-5" />,
      steps: [
        {
          title: "Heart Pumping",
          description: "The heart pumps oxygen-rich blood from the lungs to the rest of the body through the arteries.",
          image: "/illustrations/circulatory-1.svg",
        },
        {
          title: "Oxygen Delivery",
          description:
            "Blood carries oxygen and nutrients to cells throughout the body via smaller and smaller blood vessels.",
          image: "/illustrations/circulatory-2.svg",
        },
        {
          title: "Waste Collection",
          description: "Deoxygenated blood collects carbon dioxide and waste products from cells and tissues.",
          image: "/illustrations/circulatory-3.svg",
        },
        {
          title: "Return to Heart",
          description: "Deoxygenated blood returns to the heart through veins.",
          image: "/illustrations/circulatory-4.svg",
        },
        {
          title: "Lung Oxygenation",
          description: "Blood is pumped to the lungs where it releases carbon dioxide and absorbs oxygen.",
          image: "/illustrations/circulatory-5.svg",
        },
      ],
    },
    nervous: {
      title: "Nervous System",
      description: "How signals travel through your body",
      icon: <Brain className="h-5 w-5" />,
      steps: [
        {
          title: "Signal Reception",
          description: "Sensory receptors detect stimuli from the environment.",
          image: "/illustrations/nervous-1.svg",
        },
        {
          title: "Signal Transmission",
          description: "Sensory neurons transmit signals to the spinal cord and brain.",
          image: "/illustrations/nervous-2.svg",
        },
        {
          title: "Signal Processing",
          description: "The brain processes and interprets the signals.",
          image: "/illustrations/nervous-3.svg",
        },
        {
          title: "Response Generation",
          description: "The brain generates appropriate responses to the stimuli.",
          image: "/illustrations/nervous-4.svg",
        },
        {
          title: "Motor Action",
          description: "Motor neurons transmit signals from the brain to muscles and glands.",
          image: "/illustrations/nervous-5.svg",
        },
      ],
    },
    respiratory: {
      title: "Respiratory System",
      description: "How you breathe and exchange gases",
      icon: <Lungs className="h-5 w-5" />,
      steps: [
        {
          title: "Inhalation",
          description: "The diaphragm contracts and moves downward, creating negative pressure in the chest cavity.",
          image: "/illustrations/respiratory-1.svg",
        },
        {
          title: "Air Flow",
          description: "Air flows through the nose/mouth, trachea, and bronchi into the lungs.",
          image: "/illustrations/respiratory-2.svg",
        },
        {
          title: "Gas Exchange",
          description: "Oxygen diffuses from the alveoli into the bloodstream, and carbon dioxide diffuses out.",
          image: "/illustrations/respiratory-3.svg",
        },
        {
          title: "Exhalation",
          description: "The diaphragm relaxes, creating positive pressure that pushes air out of the lungs.",
          image: "/illustrations/respiratory-4.svg",
        },
        {
          title: "Regulation",
          description: "The respiratory center in the brain stem regulates breathing rate based on blood CO2 levels.",
          image: "/illustrations/respiratory-5.svg",
        },
      ],
    },
    skeletal: {
      title: "Skeletal System",
      description: "How your bones support and protect your body",
      icon: <Bone className="h-5 w-5" />,
      steps: [
        {
          title: "Structure & Support",
          description: "The skeleton provides structure and support for the body.",
          image: "/illustrations/skeletal-1.svg",
        },
        {
          title: "Protection",
          description: "Bones protect vital organs like the brain, heart, and lungs.",
          image: "/illustrations/skeletal-2.svg",
        },
        {
          title: "Movement",
          description: "Bones work with muscles to enable movement through joints.",
          image: "/illustrations/skeletal-3.svg",
        },
        {
          title: "Blood Cell Production",
          description: "Bone marrow produces red and white blood cells and platelets.",
          image: "/illustrations/skeletal-4.svg",
        },
        {
          title: "Mineral Storage",
          description: "Bones store minerals like calcium and phosphorus.",
          image: "/illustrations/skeletal-5.svg",
        },
      ],
    },
  }

  const currentSystem = medicalSystems[activeSystem as keyof typeof medicalSystems]
  const totalSteps = currentSystem.steps.length

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const newInterval = setInterval(() => {
        setActiveStep((prev) => (prev === currentSystem.steps.length - 1 ? 0 : prev + 1))
      }, 3000)
      setIntervalId(newInterval)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
        setIntervalId(null)
      }
    }
  }, [isPlaying, activeSystem, currentSystem, interval])

  // Reset step when changing systems
  useEffect(() => {
    setActiveStep(0)
    setIsPlaying(false)
  }, [activeSystem])

  const handleNext = () => {
    setActiveStep((prev) => (prev === totalSteps - 1 ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setActiveStep((prev) => (prev === 0 ? totalSteps - 1 : prev - 1))
  }

  const handleReset = () => {
    setActiveStep(0)
    setIsPlaying(false)
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Interactive Medical Illustrations</CardTitle>
            <CardDescription>Explore how different body systems work</CardDescription>
          </div>
          <Tabs value={activeSystem} onValueChange={(value: string) => setActiveSystem(value as SystemType)} className="w-auto">
            <TabsList className="grid grid-cols-4">
              <TabsTrigger value="circulatory">
                <Heart className="h-5 w-5" />
              </TabsTrigger>
              <TabsTrigger value="nervous">
                <Brain className="h-5 w-5" />
              </TabsTrigger>
              <TabsTrigger value="respiratory">
                <Lungs className="h-5 w-5" />
              </TabsTrigger>
              <TabsTrigger value="skeletal">
                <Bone className="h-5 w-5" />
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">{currentSystem.title}</h3>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handlePlayPause}>
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div
            className="relative h-[400px] bg-gray-50 rounded-lg overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSystem}-${activeStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* 3D Medical Model Renderer */}
                <div className="w-full h-full">
                  <MedicalModelRenderer 
                    modelType={activeSystem as 'circulatory' | 'nervous' | 'respiratory' | 'skeletal'} 
                    step={activeStep + 1} 
                    className="w-full h-full"
                    key={`${activeSystem}-${activeStep}`} // Add key to force re-render when model changes
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              {isHovered && (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-white bg-opacity-80 hover:bg-opacity-100"
                      onClick={handlePrev}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-white bg-opacity-80 hover:bg-opacity-100"
                      onClick={handleNext}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm p-4">
              <h4 className="font-medium">{currentSystem.steps[activeStep].title}</h4>
              <p className="text-sm text-gray-600 mt-1">{currentSystem.steps[activeStep].description}</p>
            </div>
          </div>

          <div className="flex justify-center space-x-2 mt-4">
            {currentSystem.steps.map((_, index: number) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${index === activeStep ? "bg-primary" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
