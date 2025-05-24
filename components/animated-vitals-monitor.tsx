"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Activity, Thermometer, Droplet, TreesIcon as Lungs, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { AnimatedPulse } from "@/components/animated-pulse"

interface AnimatedVitalsMonitorProps {
  className?: string
}

export function AnimatedVitalsMonitor({ className = "" }: AnimatedVitalsMonitorProps) {
  const [activeVital, setActiveVital] = useState("heart-rate")
  const [isRunning, setIsRunning] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [heartRate, setHeartRate] = useState(72)
  const [bloodPressure, setBloodPressure] = useState({ systolic: 120, diastolic: 80 })
  const [temperature, setTemperature] = useState(98.6)
  const [oxygenSaturation, setOxygenSaturation] = useState(98)
  const [respirationRate, setRespirationRate] = useState(16)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio("/sounds/heartbeat.mp3")
    audioRef.current.loop = true
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  // Handle audio playback
  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      if (isRunning && !isMuted && activeVital === "heart-rate") {
        // Using a flag to prevent repeated play calls
        if (audio.paused) {
          audio.play().catch((e) => console.error("Audio play failed:", e))
        }
      } else {
        if (!audio.paused) {
          audio.pause()
        }
      }
    }
  }, [isRunning, isMuted, activeVital])

  // Simulate vital sign fluctuations
  useEffect(() => {
    if (!isRunning) return

    // Create stable update functions outside the interval
    const updateHeartRate = (prev: number) => {
      const newRate = Math.floor(prev + (Math.random() * 2 - 1))
      // Keep within reasonable bounds
      return Math.max(70, Math.min(80, newRate))
    }

    const updateBloodPressure = (prev: { systolic: number; diastolic: number }) => ({
      systolic: Math.max(110, Math.min(130, Math.floor(prev.systolic + (Math.random() * 4 - 2)))),
      diastolic: Math.max(70, Math.min(85, Math.floor(prev.diastolic + (Math.random() * 2 - 1)))),
    })

    const updateTemperature = (prev: number) => {
      const newTemp = +(prev + (Math.random() * 0.1 - 0.05)).toFixed(1)
      return Math.max(98.4, Math.min(98.8, newTemp))
    }

    const updateOxygenSaturation = (prev: number) => {
      const newSat = Math.floor(prev + (Math.random() * 0.6 - 0.3))
      return Math.max(97, Math.min(99, newSat))
    }

    const updateRespirationRate = (prev: number) => {
      const newRate = Math.floor(prev + (Math.random() * 0.6 - 0.3))
      return Math.max(14, Math.min(18, newRate))
    }

    const interval = setInterval(() => {
      setHeartRate(updateHeartRate)
      setBloodPressure(updateBloodPressure)
      setTemperature(updateTemperature)
      setOxygenSaturation(updateOxygenSaturation)
      setRespirationRate(updateRespirationRate)
    }, 2000)

    return () => clearInterval(interval)
  }, [isRunning])

  // Draw ECG waveform
  useEffect(() => {
    if (!canvasRef.current || !isRunning) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.clientWidth
    canvas.height = canvas.clientHeight

    let x = 0
    const height = canvas.height
    const width = canvas.width

    // ECG pattern points
    const generateEcgPattern = () => {
      const baselineY = height / 2
      const amplitude = height / 4

      // P wave
      const p = [
        { x: 0, y: baselineY },
        { x: 10, y: baselineY - amplitude * 0.2 },
        { x: 20, y: baselineY },
      ]

      // QRS complex
      const qrs = [
        { x: 30, y: baselineY },
        { x: 35, y: baselineY + amplitude * 0.3 }, // Q
        { x: 40, y: baselineY - amplitude }, // R
        { x: 45, y: baselineY + amplitude * 0.3 }, // S
        { x: 50, y: baselineY },
      ]

      // T wave
      const t = [
        { x: 60, y: baselineY },
        { x: 70, y: baselineY - amplitude * 0.3 },
        { x: 80, y: baselineY },
      ]

      // Combine all segments
      return [...p, ...qrs, ...t]
    }

    const pattern = generateEcgPattern()
    const patternWidth = pattern[pattern.length - 1].x

    // Animation function
    const animate = () => {
      if (!ctx) return

      // Clear a portion of the canvas
      ctx.clearRect(x, 0, 2, height)

      // Draw the ECG line
      ctx.strokeStyle = "#00b4d8"
      ctx.lineWidth = 2
      ctx.beginPath()

      // Find the pattern point for the current x position
      const patternX = x % patternWidth
      const pointIndex = pattern.findIndex((p) => p.x >= patternX)

      if (pointIndex > 0) {
        const p1 = pattern[pointIndex - 1]
        const p2 = pattern[pointIndex]

        // Interpolate between points
        const t = (patternX - p1.x) / (p2.x - p1.x)
        const y = p1.y + t * (p2.y - p1.y)

        ctx.moveTo(x, y)
        ctx.lineTo(x + 1, y)
      } else {
        // Default to baseline if no point found
        ctx.moveTo(x, height / 2)
        ctx.lineTo(x + 1, height / 2)
      }

      ctx.stroke()

      // Increment x position
      x = (x + 1) % width

      // Request next frame
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    // Start animation
    animationFrameRef.current = requestAnimationFrame(animate)

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [canvasRef, isRunning, activeVital])

  const handlePlayPause = () => {
    setIsRunning(!isRunning)
  }

  const handleMuteToggle = () => {
    setIsMuted(!isMuted)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Vital Signs Monitor</CardTitle>
            <CardDescription>Real-time monitoring of vital health metrics</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePlayPause}>
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={handleMuteToggle}>
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeVital} onValueChange={setActiveVital}>
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="heart-rate">
              <Heart className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger value="blood-pressure">
              <Activity className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger value="temperature">
              <Thermometer className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger value="oxygen">
              <Droplet className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger value="respiration">
              <Lungs className="h-5 w-5" />
            </TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-6">
            <div className="bg-black rounded-lg p-4 relative overflow-hidden">
              <canvas ref={canvasRef} className="w-full h-[200px]" />

              {/* Grid lines */}
              <div className="absolute inset-0 grid grid-cols-6 pointer-events-none">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={`v-${i}`} className="border-l border-gray-800 h-full" />
                ))}
              </div>
              <div className="absolute inset-0 grid grid-rows-4 pointer-events-none">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={`h-${i}`} className="border-t border-gray-800 w-full" />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeVital}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-50 rounded-lg p-6 flex flex-col items-center justify-center"
              >
                {activeVital === "heart-rate" && (
                  <div className="text-center">
                    <div className="relative inline-block">
                      <Heart className="h-12 w-12 text-red-500 mb-2" />
                      <AnimatedPulse color="rgba(239, 68, 68, 0.2)" size={60} className="absolute top-1/2 left-1/2" />
                    </div>
                    <h3 className="text-lg font-medium mb-1">Heart Rate</h3>
                    <div className="text-4xl font-bold text-red-500">{heartRate}</div>
                    <div className="text-gray-500 mt-1">BPM</div>
                    <div className="mt-4 text-sm text-gray-600">
                      <div className="flex justify-between mb-1">
                        <span>Normal Range:</span>
                        <span>60-100 BPM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Normal</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeVital === "blood-pressure" && (
                  <div className="text-center">
                    <Activity className="h-12 w-12 text-blue-500 mb-2" />
                    <h3 className="text-lg font-medium mb-1">Blood Pressure</h3>
                    <div className="text-4xl font-bold text-blue-500">
                      {bloodPressure.systolic}/{bloodPressure.diastolic}
                    </div>
                    <div className="text-gray-500 mt-1">mmHg</div>
                    <div className="mt-4 text-sm text-gray-600">
                      <div className="flex justify-between mb-1">
                        <span>Normal Range:</span>
                        <span>90-120/60-80</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Normal</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeVital === "temperature" && (
                  <div className="text-center">
                    <Thermometer className="h-12 w-12 text-orange-500 mb-2" />
                    <h3 className="text-lg font-medium mb-1">Temperature</h3>
                    <div className="text-4xl font-bold text-orange-500">{temperature}</div>
                    <div className="text-gray-500 mt-1">°F</div>
                    <div className="mt-4 text-sm text-gray-600">
                      <div className="flex justify-between mb-1">
                        <span>Normal Range:</span>
                        <span>97.8-99.1°F</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Normal</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeVital === "oxygen" && (
                  <div className="text-center">
                    <Droplet className="h-12 w-12 text-cyan-500 mb-2" />
                    <h3 className="text-lg font-medium mb-1">Oxygen Saturation</h3>
                    <div className="text-4xl font-bold text-cyan-500">{oxygenSaturation}</div>
                    <div className="text-gray-500 mt-1">%</div>
                    <div className="mt-4 text-sm text-gray-600">
                      <div className="flex justify-between mb-1">
                        <span>Normal Range:</span>
                        <span>95-100%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Normal</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeVital === "respiration" && (
                  <div className="text-center">
                    <Lungs className="h-12 w-12 text-purple-500 mb-2" />
                    <h3 className="text-lg font-medium mb-1">Respiration Rate</h3>
                    <div className="text-4xl font-bold text-purple-500">{respirationRate}</div>
                    <div className="text-gray-500 mt-1">breaths/min</div>
                    <div className="mt-4 text-sm text-gray-600">
                      <div className="flex justify-between mb-1">
                        <span>Normal Range:</span>
                        <span>12-20 breaths/min</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Normal</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  )
}
