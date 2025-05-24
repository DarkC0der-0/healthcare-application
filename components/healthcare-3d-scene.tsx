'use client'

import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'

const Healthcare3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<any | null>(null)
  const modelsRef = useRef<THREE.Group | null>(null)
  const frameIdRef = useRef<number>(0)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene
    scene.background = new THREE.Color(0x0088cc)
    scene.fog = new THREE.Fog(0x0088cc, 10, 30)

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45, 
      containerRef.current.clientWidth / containerRef.current.clientHeight, 
      0.1, 
      1000
    )
    camera.position.set(0, 0, 12) // Zoomed out to see more of the DNA structure
    camera.lookAt(0, 0, 0) // Ensure camera is looking at the center
    cameraRef.current = camera

    // Enhanced Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true
    })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Cap pixel ratio for performance
    renderer.outputColorSpace = THREE.SRGBColorSpace
    
    // Advanced tone mapping for realistic lighting
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    
    // High-quality shadows
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    
    // Note: Using modern lighting model by default in Three.js r152+
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Auto-rotation setup
    const rotationSpeed = 0.001
    
    // Create a simple rotation function instead of using OrbitControls
    const autoRotate = () => {
      if (modelsRef.current) {
        modelsRef.current.rotation.y += rotationSpeed
      }
    }
    
    controlsRef.current = { update: autoRotate }

    // Enhanced Lighting for Realism
    
    // Ambient light for base illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
    scene.add(ambientLight)
    
    // Main directional light (simulates sun)
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5)
    mainLight.position.set(10, 10, 10)
    mainLight.castShadow = true
    // Improve shadow quality
    mainLight.shadow.mapSize.width = 2048
    mainLight.shadow.mapSize.height = 2048
    mainLight.shadow.camera.near = 0.5
    mainLight.shadow.camera.far = 50
    mainLight.shadow.bias = -0.0001
    scene.add(mainLight)
    
    // Secondary fill light from opposite direction
    const fillLight = new THREE.DirectionalLight(0x8088ff, 0.7)
    fillLight.position.set(-10, 5, -10)
    scene.add(fillLight)
    
    // Rim light for edge highlights
    const rimLight = new THREE.DirectionalLight(0x88ccff, 0.6)
    rimLight.position.set(0, -10, -5)
    scene.add(rimLight)
    
    // Hemisphere light for environmental illumination
    const hemisphereLight = new THREE.HemisphereLight(0x0088cc, 0x102040, 0.5)
    scene.add(hemisphereLight)
    
    // Point light to highlight specific areas
    const pointLight = new THREE.PointLight(0xffffff, 1, 10)
    pointLight.position.set(0, 0, 3)
    scene.add(pointLight)

    // Create a group for all models
    const models = new THREE.Group()
    scene.add(models)
    modelsRef.current = models

    // Create healthcare-related 3D objects
    createHealthcareObjects(models)

    // Add particles for a dynamic background effect
    createParticles(scene)

    // Animation loop
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate)
      
      if (controlsRef.current) {
        controlsRef.current.update()
      }
      
      if (modelsRef.current) {
        // Gentle floating animation for the models
        modelsRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.2
      }
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current)
      }
    }
    
    animate()

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return
      
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      
      cameraRef.current.aspect = width / height
      cameraRef.current.updateProjectionMatrix()
      
      rendererRef.current.setSize(width, height)
    }
    
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameIdRef.current)
      
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement)
      }
      
      if (modelsRef.current) {
        disposeObject(modelsRef.current)
      }
    }
  }, [])

  // Helper function to dispose of 3D objects
  const disposeObject = (obj: THREE.Object3D) => {
    if (obj.children.length > 0) {
      for (let i = 0; i < obj.children.length; i++) {
        disposeObject(obj.children[i])
      }
    }
    
    if ((obj as any).geometry) {
      (obj as any).geometry.dispose()
    }
    
    if ((obj as any).material) {
      if (Array.isArray((obj as any).material)) {
        for (let i = 0; i < (obj as any).material.length; i++) {
          (obj as any).material[i].dispose()
        }
      } else {
        (obj as any).material.dispose()
      }
    }
  }

  // Create healthcare-related 3D objects with enhanced materials - simplified to just DNA
  const createHealthcareObjects = (parent: THREE.Group) => {

    // Create a complete, realistic DNA helix - centered in the scene
    const dnaGroup = new THREE.Group()
    dnaGroup.position.set(0, 0, 0)
    
    // Higher poly count for smoother spheres
    const sphereGeometry = new THREE.SphereGeometry(0.2, 32, 32)
    
    // Enhanced materials with glass-like appearance for DNA bases
    const strandMaterial1 = new THREE.MeshPhysicalMaterial({ 
      color: 0x4285f4,
      roughness: 0.1,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      transmission: 0.2,
      ior: 1.5,            // Index of refraction
      reflectivity: 0.5,
      envMapIntensity: 1.0
    })
    
    const strandMaterial2 = new THREE.MeshPhysicalMaterial({ 
      color: 0x34a853,
      roughness: 0.1,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      transmission: 0.2,
      ior: 1.5,
      reflectivity: 0.5,
      envMapIntensity: 1.0
    })
    
    // More realistic connection material
    const connectionMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0xeeeeee,
      roughness: 0.3,
      metalness: 0.1,
      transmission: 0.1,
      reflectivity: 0.2
    })
    
    // Store references to all DNA spheres for animation
    const dnaSpheres: THREE.Mesh[] = []
    
    // Create the DNA strands with more segments for a complete double helix
    for (let i = 0; i < 45; i++) { // Increased from 30 to 45 for a more complete helix extending downward
      const height = i * 0.3 - 6.75 + 2.25 // Extended range downward and kept vertical centering
      
      // First strand
      const sphere1 = new THREE.Mesh(sphereGeometry, strandMaterial1)
      sphere1.position.set(
        Math.cos(i * 0.6) * 0.8,
        height,
        Math.sin(i * 0.6) * 0.8
      )
      sphere1.castShadow = true
      sphere1.receiveShadow = true
      // Add a unique identifier for animation
      sphere1.userData = { 
        originalY: height,
        pulseOffset: Math.random() * Math.PI * 2, // Random phase offset
        pulseSpeed: 0.05 + Math.random() * 0.05,  // Random speed variation
        pulseAmount: 0.02 + Math.random() * 0.03,  // Random amplitude variation
        scaleOffset: Math.random() * Math.PI * 2,  // Random scale phase
        originalScale: 0.8 + Math.random() * 0.4   // Random base size
      }
      sphere1.scale.set(sphere1.userData.originalScale, sphere1.userData.originalScale, sphere1.userData.originalScale)
      dnaGroup.add(sphere1)
      dnaSpheres.push(sphere1)
      
      // Second strand
      const sphere2 = new THREE.Mesh(sphereGeometry, strandMaterial2)
      sphere2.position.set(
        Math.cos(i * 0.6 + Math.PI) * 0.8,
        height,
        Math.sin(i * 0.6 + Math.PI) * 0.8
      )
      sphere2.castShadow = true
      sphere2.receiveShadow = true
      // Add a unique identifier for animation
      sphere2.userData = { 
        originalY: height,
        pulseOffset: Math.random() * Math.PI * 2, // Random phase offset
        pulseSpeed: 0.05 + Math.random() * 0.05,  // Random speed variation
        pulseAmount: 0.02 + Math.random() * 0.03,  // Random amplitude variation
        scaleOffset: Math.random() * Math.PI * 2,  // Random scale phase
        originalScale: 0.8 + Math.random() * 0.4   // Random base size
      }
      sphere2.scale.set(sphere2.userData.originalScale, sphere2.userData.originalScale, sphere2.userData.originalScale)
      dnaGroup.add(sphere2)
      dnaSpheres.push(sphere2)
      
      // Connections between strands (for both even and odd indices to complete the structure)
      // Higher poly count cylinder for smoother connections
      const connectionGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.6, 16, 1)
      const connection = new THREE.Mesh(connectionGeometry, connectionMaterial)
      connection.position.set(0, height, 0)
      connection.rotation.z = Math.PI / 2
      connection.rotation.y = i * 0.6 + Math.PI / 2
      connection.castShadow = true
      connection.receiveShadow = true
      dnaGroup.add(connection)
    }
    
    // Create animation function for the DNA spheres
    const animateDNASpheres = () => {
      const time = Date.now() * 0.001 // Current time in seconds
      
      // Animate each sphere
      dnaSpheres.forEach(sphere => {
        if (sphere.userData) {
          // Pulse position
          const yOffset = Math.sin(time * sphere.userData.pulseSpeed + sphere.userData.pulseOffset) * sphere.userData.pulseAmount
          sphere.position.y = sphere.userData.originalY + yOffset
          
          // Pulse scale
          const scaleFactor = 1.0 + Math.sin(time * sphere.userData.pulseSpeed * 0.7 + sphere.userData.scaleOffset) * 0.1
          sphere.scale.set(
            sphere.userData.originalScale * scaleFactor,
            sphere.userData.originalScale * scaleFactor,
            sphere.userData.originalScale * scaleFactor
          )
        }
      })
      
      // Request next frame
      requestAnimationFrame(animateDNASpheres)
    }
    
    // Start the animation
    animateDNASpheres()
    
    // Add subtle rotation animation to DNA
    const dnaRotateUpdate = controlsRef.current.update
    controlsRef.current.update = () => {
      if (typeof dnaRotateUpdate === 'function') {
        dnaRotateUpdate()
      }
      dnaGroup.rotation.y += 0.002
    }
    
    // Add environment map for better reflections on DNA
    const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(256)
    const cubeCamera = new THREE.CubeCamera(0.1, 1000, cubeRenderTarget)
    sceneRef.current?.add(cubeCamera)
    
    // Position the cube camera to capture the scene
    cubeCamera.position.set(0, 0, 0)
    if (rendererRef.current && sceneRef.current) {
      cubeCamera.update(rendererRef.current, sceneRef.current)
    }
    
    // Update the materials to use the environment map
    strandMaterial1.envMap = cubeRenderTarget.texture
    strandMaterial2.envMap = cubeRenderTarget.texture
    
    parent.add(dnaGroup)

    // Scale and position the DNA to be perfectly centered in the scene
    parent.scale.set(1.2, 1.2, 1.2)
    parent.position.set(0, 0, 0)
    
    // Ensure camera is looking at the center of the DNA
    if (cameraRef.current) {
      cameraRef.current.lookAt(0, 0, 0)
    }

  }

  // Create particles for a dynamic background
  const createParticles = (scene: THREE.Scene) => {
    const particlesGeometry = new THREE.BufferGeometry()
    const particlesCount = 1000
    
    const posArray = new Float32Array(particlesCount * 3)
    
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 20
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    })
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particlesMesh)
    
    // Animate particles
    const animateParticles = () => {
      particlesMesh.rotation.x += 0.0003
      particlesMesh.rotation.y += 0.0005
      
      requestAnimationFrame(animateParticles)
    }
    
    animateParticles()
  }

  return (
    <motion.div 
      ref={containerRef} 
      className="w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}

export default Healthcare3DScene
