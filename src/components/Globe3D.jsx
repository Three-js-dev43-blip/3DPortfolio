import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const Globe3D = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    )
    camera.position.z = 12

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Globe Group
    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    // Outer Wireframe Sphere
    const geom1 = new THREE.SphereGeometry(3.2, 22, 22)
    const mat1 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const wireframeSphere = new THREE.Mesh(geom1, mat1)
    globeGroup.add(wireframeSphere)

    // Inner Glowing Points (representing nodes/cities)
    const mat2 = new THREE.PointsMaterial({
      color: 0x06b6d4,
      size: 0.12,
      transparent: true,
      opacity: 0.85,
    })
    const pointsSphere = new THREE.Points(geom1, mat2)
    globeGroup.add(pointsSphere)

    // Inner core mesh (semi-transparent sphere to block visual noise from back side)
    const geom2 = new THREE.SphereGeometry(3.1, 22, 22)
    const mat3 = new THREE.MeshBasicMaterial({
      color: 0x030712,
      transparent: true,
      opacity: 0.65,
    })
    const coreSphere = new THREE.Mesh(geom2, mat3)
    globeGroup.add(coreSphere)

    // Floating particles around the globe
    const particleCount = 120
    const geomParticles = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      // random spherical coordinate with radius > globe
      const r = 4.2 + Math.random() * 1.5
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    geomParticles.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const matParticles = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.7,
    })
    const cloudParticles = new THREE.Points(geomParticles, matParticles)
    globeGroup.add(cloudParticles)

    // Interaction vars
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = (e.clientX - rect.left) / rect.width - 0.5
      mouseY = (e.clientY - rect.top) / rect.height - 0.5
    }

    canvas.addEventListener('mousemove', handleMouseMove)

    // Handle Resize
    const resizeObserver = new ResizeObserver(() => {
      if (canvas.clientWidth && canvas.clientHeight) {
        camera.aspect = canvas.clientWidth / canvas.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
      }
    })
    resizeObserver.observe(canvas)

    // Animation Loop
    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)

      // Constant slow rotation
      globeGroup.rotation.y += 0.003
      globeGroup.rotation.x += 0.001

      // Mouse drag tilt
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      globeGroup.rotation.y += targetX * 0.3
      globeGroup.rotation.x += targetY * 0.3

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animId)
      canvas.removeEventListener('mousemove', handleMouseMove)
      resizeObserver.disconnect()
      renderer.dispose()
      geom1.dispose()
      geom2.dispose()
      geomParticles.dispose()
      mat1.dispose()
      mat2.dispose()
      mat3.dispose()
      matParticles.dispose()
    }
  }, [])

  return (
    <div className="w-full max-w-[360px] aspect-square mx-auto flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  )
}

export default Globe3D
