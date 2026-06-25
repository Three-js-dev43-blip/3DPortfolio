import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { FiArrowDown, FiArrowRight } from 'react-icons/fi'
import { TypeAnimation } from 'react-type-animation'
import * as THREE from 'three'

const ProfileImage = `${process.env.PUBLIC_URL}/assets/profile pic (1).png`

const HeroSection = () => {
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
    camera.position.z = 15

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Geometry - create a double particle ring/torus and sphere
    const particleCount = 1500
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const initialPositions = new Float32Array(particleCount * 3)
    const randomFactors = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      // Create a sphere of particles
      const r = 5 + Math.random() * 2 // radius between 5 and 7
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      initialPositions[i * 3] = x
      initialPositions[i * 3 + 1] = y
      initialPositions[i * 3 + 2] = z

      randomFactors[i] = Math.random()
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Material
    // Create a circular texture dynamically
    const createCircleTexture = () => {
      const matCanvas = document.createElement('canvas')
      matCanvas.width = 16
      matCanvas.height = 16
      const matCtx = matCanvas.getContext('2d')
      const gradient = matCtx.createRadialGradient(8, 8, 0, 8, 8, 8)
      gradient.addColorStop(0, 'rgba(34, 211, 238, 1)')
      gradient.addColorStop(0.2, 'rgba(34, 211, 238, 0.8)')
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      matCtx.fillStyle = gradient
      matCtx.fillRect(0, 0, 16, 16)

      const texture = new THREE.CanvasTexture(matCanvas)
      return texture
    }

    const material = new THREE.PointsMaterial({
      size: 0.22,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particleSystem = new THREE.Points(geometry, material)
    scene.add(particleSystem)

    // Interaction vars
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 4
      mouseY = (event.clientY / window.innerHeight - 0.5) * 4
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    // Animation Loop
    let clock = new THREE.Clock()
    let animationFrameId

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()
      
      // Update particles pos to create an organic morphing/waving effect
      const posArray = geometry.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        const x = initialPositions[i3]
        const y = initialPositions[i3 + 1]
        const z = initialPositions[i3 + 2]

        // Morph using sine waves and elapsed time
        const factor = randomFactors[i]
        const wave = Math.sin(elapsedTime * 1.5 + factor * 100) * 0.4
        
        // Push/pull particles slightly
        posArray[i3] = x + (x / 6) * wave
        posArray[i3 + 1] = y + (y / 6) * wave
        posArray[i3 + 2] = z + (z / 6) * wave
      }
      geometry.attributes.position.needsUpdate = true

      // Rotate particle system
      particleSystem.rotation.y = elapsedTime * 0.05
      particleSystem.rotation.x = elapsedTime * 0.02

      // Tilt toward mouse
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      particleSystem.rotation.y += targetX * 0.5
      particleSystem.rotation.x -= targetY * 0.5

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return (
    <section className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden px-4 bg-[#050816]">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center w-full gap-6">
        <motion.div
          className="flex-1 flex flex-col justify-center items-start text-left mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-base pointer-events-none sm:text-lg uppercase tracking-[0.2em] mb-2 font-semibold">
            Hello, I'm
          </p>
          <h1 className="text-3xl pointer-events-none sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Muhammad <span className="text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">Sohaib</span>{' '}
            Maqsood
          </h1>

          <div className="text-sm pointer-events-none sm:text-lg md:text-xl text-gray-300 mt-3 mb-4 sm:mb-6 font-medium">
            <TypeAnimation
              sequence={[
                'Python Data Scientist ',
                2000,
                'Machine Learning Enthusiast ',
                2000,
                'Web Developer ',
                2000,
                'AI Enthusiast ',
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <motion.a
              href="#/projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-md sm:rounded-lg font-medium hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] text-sm sm:text-base"
            >
              See My Work <FiArrowRight />
            </motion.a>

            <motion.a
              href={`${process.env.PUBLIC_URL}/assets/Sohaib_CV.pdf`}
              download="Muhammad-Sohaib-Maqsood-CV.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-transparent border border-cyan-500 text-cyan-400 px-4 py-2 sm:px-6 sm:py-3 rounded-md sm:rounded-lg font-medium hover:bg-cyan-500/10 transition-colors text-sm sm:text-base"
            >
              Download CV <FiArrowDown />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 flex justify-center relative mt-6 md:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="relative w-40 sm:w-64 md:w-80 group">
            {/* Holographic Glowing Ring around profile */}
            <div className="absolute inset-[-10px] rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-75 blur-xl group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
            <img
              src={ProfileImage}
              alt="Profile"
              className="relative w-full rounded-full border-4 border-cyan-400 shadow-2xl transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
