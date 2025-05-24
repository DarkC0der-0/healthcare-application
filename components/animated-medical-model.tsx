"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Brain, TreesIcon as Lungs, Bone, Layers, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"

// Medical model data
const medicalModels = [
  {
    id: "heart",
    name: "Heart",
    icon: <Heart className="h-5 w-5" />,
    parts: ["Left Ventricle", "Right Ventricle", "Left Atrium", "Right Atrium", "Aorta", "Pulmonary Artery"],
    image: "/placeholder.svg?height=400&width=600&text=Heart+Model",
  },
  {
    id: "brain",
    name: "Brain",
    icon: <Brain className="h-5 w-5" />,
    parts: ["Cerebrum", "Cerebellum", "Brain Stem", "Hypothalamus", "Thalamus", "Pituitary Gland"],
    image: "/placeholder.svg?height=400&width=600&text=Brain+Model",
  },
  {
    id: "lungs",
    name: "Respiratory System",
    icon: <Lungs className="h-5 w-5" />,
    parts: ["Left Lung", "Right Lung", "Trachea", "Bronchi", "Diaphragm"],
    image: "/placeholder.svg?height=400&width=600&text=Respiratory+System+Model",
  },
  {
    id: "skeleton",
    name: "Skeletal System",
    icon: <Bone className="h-5 w-5" />,
    parts: ["Skull", "Spine", "Ribs", "Pelvis", "Femur", "Tibia", "Fibula", "Humerus", "Radius", "Ulna"],
    image: "/placeholder.svg?height=400&width=600&text=Skeletal+System+Model",
  },
]

export function AnimatedMedicalModel({ className = "" }) {
  const [activeModel, setActiveModel] = useState(medicalModels[0])
  const [selectedPart, setSelectedPart] = useState(null)
  const [exploded, setExploded] = useState(false)
  const [rotationSpeed, setRotationSpeed] = useState(0.5)
  const [highlightParts, setHighlightParts] = useState(true)

  const handlePartClick = (partName) => {
    setSelectedPart(partName === selectedPart ? null : partName)
  }

  const handleReset = () => {
    setSelectedPart(null)
    setExploded(false)
    setRotationSpeed(0.5)
  }

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr]">
          <div className="bg-gray-50 p-4 border-r">
            <h3 className="font-medium mb-4">Medical Models</h3>
            <Tabs defaultValue={activeModel.id} className="mb-6">
              <TabsList className="grid grid-cols-4">
                {medicalModels.map((model) => (
                  <TabsTrigger
                    key={model.id}
                    value={model.id}
                    onClick={() => {
                      setActiveModel(model)
                      setSelectedPart(null)
                    }}
                  >
                    {model.icon}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-2">Parts</h4>
                <div className="space-y-1 max-h-[200px] overflow-y-auto pr-2">
                  {activeModel.parts.map((part) => (
                    <Button
                      key={part}
                      variant={selectedPart === part ? "default" : "outline"}
                      className={`w-full justify-start text-left ${
                        selectedPart === part ? "bg-cyan-600 hover:bg-cyan-700" : ""
                      }`}
                      onClick={() => setSelectedPart(part === selectedPart ? null : part)}
                    >
                      {part}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="rotation-speed">Rotation Speed</Label>
                    <span className="text-sm text-gray-500">{rotationSpeed.toFixed(1)}</span>
                  </div>
                  <Slider
                    id="rotation-speed"
                    min={0}
                    max={2}
                    step={0.1}
                    value={[rotationSpeed]}
                    onValueChange={(value) => setRotationSpeed(value[0])}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="exploded-view">Exploded View</Label>
                  <Switch id="exploded-view" checked={exploded} onCheckedChange={setExploded} />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="highlight-parts">Highlight Parts</Label>
                  <Switch id="highlight-parts" checked={highlightParts} onCheckedChange={setHighlightParts} />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <Button variant="outline" size="sm" onClick={handleReset} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Zoom out logic would go here
                    }}
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Zoom in logic would go here
                    }}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Layers className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[600px] relative">
            <div className="h-full flex items-center justify-center bg-gray-100">
              {/* Replace 3D model with a static image for now */}
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={activeModel.image || "/placeholder.svg"}
                  alt={`${activeModel.name} model`}
                  className={`max-w-full max-h-full transition-transform duration-500 ${exploded ? "scale-110" : "scale-100"}`}
                />

                {/* Highlight selected part with an overlay */}
                {selectedPart && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-cyan-500 bg-opacity-20 p-4 rounded-lg backdrop-blur-sm">
                      <h3 className="text-lg font-bold text-white">{selectedPart}</h3>
                      <p className="text-white">Selected part of the {activeModel.name}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white bg-opacity-80 backdrop-blur-sm p-3 rounded-lg shadow-md">
              <h3 className="font-medium">{activeModel.name}</h3>
              <p className="text-sm text-gray-600 mt-1">
                {selectedPart
                  ? `Viewing: ${selectedPart}`
                  : `Click on a part to learn more about the ${activeModel.name.toLowerCase()}`}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
