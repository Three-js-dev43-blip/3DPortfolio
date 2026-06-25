import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const Background3D = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 30

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0x0ea5e9, 1.5)
    directionalLight1.position.set(20, 20, 20)
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0x3b82f6, 1.5)
    directionalLight2.position.set(-20, -20, 20)
    scene.add(directionalLight2)

    // Geometries & Meshes
    const shapes = []
    const geometries = [
      new THREE.TorusGeometry(2, 0.6, 16, 100),
      new THREE.IcosahedronGeometry(2, 0),
      new THREE.OctahedronGeometry(2, 0),
      new THREE.TorusKnotGeometry(1.5, 0.4, 100, 16),
      new THREE.ConeGeometry(1.5, 3, 4),
    ]

    const material = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.12,
      wireframe: false,
    })

    const count = 12
    for (let i = 0; i < count; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)]
      const mesh = new THREE.Mesh(geometry, material.clone())
      
      // Randomize scale, position, speed
      const scale = Math.random() * 0.8 + 0.4
      mesh.scale.set(scale, scale, scale)
      
      mesh.position.x = (Math.random() - 0.5) * 45
      mesh.position.y = (Math.random() - 0.5) * 45
      mesh.position.z = (Math.random() - 0.5) * 30 - 10

      // Custom properties for animation
      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.005,
        rotSpeedY: (Math.random() - 0.5) * 0.005,
        rotSpeedZ: (Math.random() - 0.5) * 0.005,
        driftX: (Math.random() - 0.5) * 0.002,
        driftY: (Math.random() - 0.5) * 0.002,
        initialX: mesh.position.x,
        initialY: mesh.position.y,
      }

      // Slightly vary color
      mesh.material.color.setHSL(0.5 + Math.random() * 0.1, 0.9, 0.6)

      scene.add(mesh)
      shapes.push(mesh)
    }

    // Interaction vars
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 8
      mouseY = (event.clientY / window.innerHeight - 0.5) * 8
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Scroll parallax vars
    let scrollY = window.scrollY

    const handleScroll = () => {
      scrollY = window.scrollY
    }
    window.addEventListener('scroll', handleScroll)

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animationFrameId
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.03
      targetY += (mouseY - targetY) * 0.03

      // Update shapes
      shapes.forEach((shape) => {
        shape.rotation.x += shape.userData.rotSpeedX
        shape.rotation.y += shape.userData.rotSpeedY
        shape.rotation.z += shape.userData.rotSpeedZ

        // Drift slowly
        shape.userData.initialX += shape.userData.driftX
        shape.userData.initialY += shape.userData.driftY

        // Wrap around boundaries
        if (Math.abs(shape.userData.initialX) > 25) shape.userData.driftX *= -1
        if (Math.abs(shape.userData.initialY) > 25) shape.userData.driftY *= -1

        // Parallax effect using mouse and scroll
        shape.position.x = shape.userData.initialX + targetX * (shape.position.z * 0.015)
        shape.position.y = shape.userData.initialY - targetY * (shape.position.z * 0.015) - (scrollY * 0.008)
      })

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      shapes.forEach((shape) => {
        shape.geometry.dispose()
        shape.material.dispose()
      })
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  )
}

export default Background3D
