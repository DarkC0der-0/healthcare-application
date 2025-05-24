"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Healthcare3DIconProps {
  className?: string
}

const Healthcare3DIcon: React.FC<Healthcare3DIconProps> = ({ className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const modelRef = useRef<THREE.Group | null>(null)
  const frameIdRef = useRef<number>(0)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene
    scene.background = null // Transparent background

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50, 
      1, // Square aspect ratio
      0.1, 
      1000
    )
    camera.position.set(0, 0, 5)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
    })
    renderer.setSize(100, 100) // Small fixed size
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight.position.set(5, 5, 5)
    directionalLight.castShadow = true
    scene.add(directionalLight)

    // Create a group for the 3D model
    const modelGroup = new THREE.Group()
    modelRef.current = modelGroup
    scene.add(modelGroup)

    // Create a medical caduceus symbol (medical staff with wings and snakes)
    createMedicalSymbol(modelGroup)

    // Animation loop
    const animate = () => {
      if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return
      
      // Rotate the model
      if (modelRef.current) {
        modelRef.current.rotation.y += 0.01
      }
      
      rendererRef.current.render(sceneRef.current, cameraRef.current)
      frameIdRef.current = requestAnimationFrame(animate)
    }
    
    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(frameIdRef.current)
      if (rendererRef.current && rendererRef.current.domElement && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement)
      }
    }
  }, [])

  // Create a stylized medical caduceus symbol
  const createMedicalSymbol = (parent: THREE.Group) => {
    // Create the staff (rod)
    const staffGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2, 16)
    const staffMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xd4af37, // Gold color
      shininess: 100,
      specular: 0xffffff
    })
    const staff = new THREE.Mesh(staffGeometry, staffMaterial)
    staff.castShadow = true
    staff.receiveShadow = true
    parent.add(staff)

    // Create the wings
    const wingShape = new THREE.Shape()
    wingShape.moveTo(0, 0)
    wingShape.bezierCurveTo(0.2, 0.2, 0.4, 0.3, 0.6, 0.1)
    wingShape.bezierCurveTo(0.8, 0.3, 0.9, 0.5, 0.8, 0.7)
    wingShape.bezierCurveTo(0.6, 0.9, 0.4, 0.8, 0.2, 0.7)
    wingShape.bezierCurveTo(0.1, 0.5, 0, 0.3, 0, 0)

    const wingGeometry = new THREE.ShapeGeometry(wingShape)
    const wingMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xffffff,
      shininess: 80,
      side: THREE.DoubleSide
    })

    // Left wing
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial)
    leftWing.scale.set(0.8, 0.8, 0.8)
    leftWing.position.set(-0.2, 0.5, 0)
    leftWing.rotation.z = Math.PI / 6
    leftWing.castShadow = true
    leftWing.receiveShadow = true
    parent.add(leftWing)

    // Right wing (mirror of left wing)
    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial)
    rightWing.scale.set(-0.8, 0.8, 0.8) // Mirror by scaling negative on X
    rightWing.position.set(0.2, 0.5, 0)
    rightWing.rotation.z = -Math.PI / 6
    rightWing.castShadow = true
    rightWing.receiveShadow = true
    parent.add(rightWing)

    // Create the snakes
    const createSnake = (startX: number, clockwise: boolean) => {
      const snakeGroup = new THREE.Group()
      
      // Create a curved path for the snake
      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(startX, -0.8, 0),
        new THREE.Vector3(startX * 3, -0.4, clockwise ? 0.3 : -0.3),
        new THREE.Vector3(startX * -2, 0.2, clockwise ? -0.3 : 0.3),
        new THREE.Vector3(startX, 0.8, 0)
      )
      
      const points = curve.getPoints(30)
      const snakeGeometry = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(points),
        64,  // tubularSegments
        0.03, // radius
        8,    // radialSegments
        false // closed
      )
      
      const snakeMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x2e8b57, // Sea green
        shininess: 80,
        specular: 0x333333
      })
      
      const snake = new THREE.Mesh(snakeGeometry, snakeMaterial)
      snake.castShadow = true
      snake.receiveShadow = true
      snakeGroup.add(snake)
      
      // Add a head to the snake
      const headGeometry = new THREE.SphereGeometry(0.05, 16, 16)
      const headMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x2e8b57,
        shininess: 100,
        specular: 0x666666
      })
      
      const head = new THREE.Mesh(headGeometry, headMaterial)
      head.position.copy(points[points.length - 1])
      head.scale.set(1.2, 1.5, 1.2)
      snakeGroup.add(head)
      
      // Add eyes to the snake
      const eyeGeometry = new THREE.SphereGeometry(0.01, 8, 8)
      const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 })
      
      const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial)
      leftEye.position.copy(points[points.length - 1])
      leftEye.position.x += 0.03 * (clockwise ? -1 : 1)
      leftEye.position.y += 0.02
      leftEye.position.z += 0.04
      snakeGroup.add(leftEye)
      
      const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial)
      rightEye.position.copy(points[points.length - 1])
      rightEye.position.x += 0.03 * (clockwise ? -1 : 1)
      rightEye.position.y += 0.02
      rightEye.position.z -= 0.04
      snakeGroup.add(rightEye)
      
      return snakeGroup
    }
    
    // Add two snakes wrapped around the staff
    const snake1 = createSnake(0.15, true)
    const snake2 = createSnake(-0.15, false)
    parent.add(snake1)
    parent.add(snake2)
    
    // Add a sphere at the top of the staff
    const sphereGeometry = new THREE.SphereGeometry(0.15, 32, 32)
    const sphereMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x4169e1, // Royal blue
      shininess: 100,
      specular: 0xffffff
    })
    
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.set(0, 0.9, 0)
    sphere.castShadow = true
    sphere.receiveShadow = true
    parent.add(sphere)
    
    // Scale and position the entire model
    parent.scale.set(0.8, 0.8, 0.8)
    parent.rotation.x = Math.PI / 12 // Slight tilt
  }

  return (
    <div 
      ref={containerRef} 
      className={`w-24 h-24 mx-auto ${className}`}
      style={{ 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    />
  )
}

export default Healthcare3DIcon
