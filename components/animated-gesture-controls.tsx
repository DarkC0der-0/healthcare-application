"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useMotionValue, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Hand, HandMetal, Fingerprint, Maximize2, Minimize2, RotateCcw, Info, X } from "lucide-react"

interface AnimatedGestureControlsProps {
  className?: string
}

export function AnimatedGestureControls({ className = "" }: AnimatedGestureControlsProps) {
  const [isEnabled, setIsEnabled] = useState(true)
  const [showTutorial, setShowTutorial] = useState(false)
  const [currentGesture, setCurrentGesture] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const containerRef = useRef<HTMLDivElement>(null)
  const gestureTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Motion values for the model
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateZ = useMotionValue(0)
  const modelScale = useMotionValue(1)

  // Update motion values when state changes
  useEffect(() => {
    x.set(position.x)
    y.set(position.y)
    rotateZ.set(rotation)
    modelScale.set(scale)
  }, [position, rotation, scale, x, y, rotateZ, modelScale])

  // Clear gesture indicator after a delay
  useEffect(() => {
    if (currentGesture) {
      if (gestureTimeoutRef.current) {
        clearTimeout(gestureTimeoutRef.current)
      }

      gestureTimeoutRef.current = setTimeout(() => {
        setCurrentGesture(null)
      }, 2000)
    }

    return () => {
      if (gestureTimeoutRef.current) {
        clearTimeout(gestureTimeoutRef.current)
      }
    }
  }, [currentGesture])

  // Simulate gesture detection
  const handleGesture = (gesture: string) => {
    if (!isEnabled) return

    setCurrentGesture(gesture)

    switch (gesture) {
      case "pinch-in":
        setScale((prev) => Math.max(0.5, prev - 0.1))
        break
      case "pinch-out":
        setScale((prev) => Math.min(1.5, prev + 0.1))
        break
      case "rotate-left":
        setRotation((prev) => prev - 45)
        break
      case "rotate-right":
        setRotation((prev) => prev + 45)
        break
      case "swipe-up":
        setPosition((prev) => ({ ...prev, y: prev.y - 20 }))
        break
      case "swipe-down":
        setPosition((prev) => ({ ...prev, y: prev.y + 20 }))
        break
      case "swipe-left":
        setPosition((prev) => ({ ...prev, x: prev.x - 20 }))
        break
      case "swipe-right":
        setPosition((prev) => ({ ...prev, x: prev.x + 20 }))
        break
      case "reset":
        handleReset()
        break
      default:
        break
    }
  }

  const handleReset = () => {
    setScale(1)
    setRotation(0)
    setPosition({ x: 0, y: 0 })
  }

  // Tutorial gestures
  const tutorialGestures = [
    { name: "Pinch In", icon: <Minimize2 className="h-5 w-5" />, action: "Zoom out", gesture: "pinch-in" },
    { name: "Pinch Out", icon: <Maximize2 className="h-5 w-5" />, action: "Zoom in", gesture: "pinch-out" },
    {
      name: "Rotate Left",
      icon: <RotateCcw className="h-5 w-5" />,
      action: "Rotate counter-clockwise",
      gesture: "rotate-left",
    },
    {
      name: "Rotate Right",
      icon: <RotateCcw className="h-5 w-5 transform scale-x-[-1]" />,
      action: "Rotate clockwise",
      gesture: "rotate-right",
    },
    { name: "Swipe", icon: <Hand className="h-5 w-5" />, action: "Move model", gesture: "swipe-right" },
    { name: "Reset", icon: <Fingerprint className="h-5 w-5" />, action: "Reset position", gesture: "reset" },
  ]

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Gesture Controls</CardTitle>
            <CardDescription>Control the 3D model with hand gestures</CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <Switch id="gesture-mode" checked={isEnabled} onCheckedChange={setIsEnabled} />
              <Label htmlFor="gesture-mode">Enabled</Label>
            </div>
            <Button variant="outline" size="icon" onClick={() => setShowTutorial(!showTutorial)}>
              <Info className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-6">
          <div ref={containerRef} className="relative bg-gray-50 rounded-lg h-[400px] overflow-hidden">
            {/* 3D Model Placeholder */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-48 h-48 bg-cyan-100 rounded-lg flex items-center justify-center"
              style={{
                x,
                y,
                rotate: rotateZ,
                scale: modelScale,
                transformOrigin: "center center",
              }}
              animate={{
                x: position.x,
                y: position.y,
                rotate: rotation,
                scale: scale,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <HandMetal className="h-24 w-24 text-cyan-600" />
            </motion.div>

            {/* Gesture Indicator */}
            <AnimatePresence>
              {currentGesture && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg"
                >
                  <span className="font-medium">{currentGesture.replace(/-/g, " ")}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Current Status</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Scale:</span>
                  <span>{scale.toFixed(1)}x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rotation:</span>
                  <span>{rotation}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Position:</span>
                  <span>
                    X: {position.x}, Y: {position.y}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-3">Try a Gesture</h3>
              <div className="grid grid-cols-3 gap-2">
                {tutorialGestures.map((item) => (
                  <Button
                    key={item.gesture}
                    variant="outline"
                    className="flex flex-col items-center p-3 h-auto"
                    onClick={() => handleGesture(item.gesture)}
                    disabled={!isEnabled}
                  >
                    <div className="mb-1">{item.icon}</div>
                    <span className="text-xs">{item.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={handleReset} disabled={!isEnabled}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset View
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showTutorial && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-6 p-4 bg-cyan-50 rounded-lg border border-cyan-200"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium text-cyan-800">Gesture Controls Tutorial</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-cyan-800 hover:bg-cyan-100"
                  onClick={() => setShowTutorial(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tutorialGestures.map((item) => (
                  <div key={item.gesture} className="flex items-start gap-3">
                    <div className="bg-cyan-100 p-2 rounded-full">{item.icon}</div>
                    <div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-cyan-700">{item.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
