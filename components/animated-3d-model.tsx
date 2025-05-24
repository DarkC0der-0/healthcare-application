"use client"

import { useRef, useState, useEffect } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { OrbitControls, Environment, PerspectiveCamera } from "@react-three/drei"
import { motion } from "framer-motion-3d"
import { MotionConfig } from "framer-motion"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { Suspense } from "react"

function Model({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const gltf = useLoader(GLTFLoader, url)
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <motion.group
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      animate={{
        y: [0, 0.2, 0],
      }}
      transition={{
        repeat: Number.POSITIVE_INFINITY,
        duration: 3,
        ease: "easeInOut",
      }}
    >
      <primitive object={gltf.scene} />
    </motion.group>
  )
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-12 h-12 border-4 border-cyan-200 border-t-cyan-600 rounded-full animate-spin"></div>
    </div>
  )
}

interface Animated3DModelProps {
  modelUrl: string
  scale?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  backgroundColor?: string
  height?: string
  className?: string
}

export function Animated3DModel({
  modelUrl,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  backgroundColor = "#f5f5f5",
  height = "400px",
  className = "",
}: Animated3DModelProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Preload the model
    const loader = new GLTFLoader()
    loader.load(
      modelUrl,
      () => setIsLoaded(true),
      undefined,
      (error) => console.error("Error loading 3D model:", error),
    )
  }, [modelUrl])

  return (
    <div className={`relative rounded-lg overflow-hidden ${className}`} style={{ height, backgroundColor }}>
      {isLoaded ? (
        <MotionConfig
          transition={{
            type: "spring",
            mass: 5,
            stiffness: 500,
            damping: 50,
            restDelta: 0.0001,
          }}
        >
          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <Suspense fallback={null}>
              <Model url={modelUrl} scale={scale} position={position} rotation={rotation} />
              <Environment preset="city" />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </MotionConfig>
      ) : (
        <LoadingSpinner />
      )}
    </div>
  )
}
