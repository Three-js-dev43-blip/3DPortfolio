import React, { useEffect, useRef } from 'react'

const TagCloud3D = ({ tags, onClickTag }) => {
  const containerRef = useRef(null)
  const elementsRef = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const N = tags.length
    const radius = Math.min(window.innerWidth * 0.4, 200) // responsive radius
    
    // Initialize points on a sphere
    const points = []
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(-1 + (2 * i + 1) / N)
      const theta = Math.sqrt(N * Math.PI) * phi

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)
      points.push({ x, y, z })
    }

    let rotXSpeed = 0.003
    let rotYSpeed = 0.003
    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      // Calculate speeds based on mouse offset from center
      mouseX = e.clientX - cx
      mouseY = e.clientY - cy
      
      rotYSpeed = (mouseX / (rect.width / 2)) * 0.015
      rotXSpeed = -(mouseY / (rect.height / 2)) * 0.015
    }

    const handleMouseLeave = () => {
      // Return to default slow rotation
      const decelerate = () => {
        rotXSpeed += (0.003 - rotXSpeed) * 0.1
        rotYSpeed += (0.003 - rotYSpeed) * 0.1
        if (Math.abs(rotXSpeed - 0.003) > 0.0001 || Math.abs(rotYSpeed - 0.003) > 0.0001) {
          requestAnimationFrame(decelerate)
        }
      }
      decelerate()
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)

    let animId
    const update = () => {
      animId = requestAnimationFrame(update)

      // Rotate points
      const cosX = Math.cos(rotXSpeed)
      const sinX = Math.sin(rotXSpeed)
      const cosY = Math.cos(rotYSpeed)
      const sinY = Math.sin(rotYSpeed)

      points.forEach((p, idx) => {
        // Rotate X
        const y1 = p.y * cosX - p.z * sinX
        const z1 = p.z * cosX + p.y * sinX

        // Rotate Y
        const x2 = p.x * cosY - z1 * sinY
        const z2 = z1 * cosY + p.x * sinY

        p.x = x2
        p.y = y1
        p.z = z2

        // Apply style directly to DOM elements
        const el = elementsRef.current[idx]
        if (el) {
          // Perspective projection
          const depth = 2.2 * radius
          const scale = (depth + p.z) / (depth + radius) // range: [0.6, 1.4]
          const opacity = (p.z + radius) / (2 * radius) * 0.8 + 0.2 // range: [0.2, 1.0]
          
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, ${p.z}px) scale(${scale})`
          el.style.opacity = opacity
          el.style.zIndex = Math.round(p.z + radius)
        }
      })
    }

    update()

    return () => {
      cancelAnimationFrame(animId)
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [tags])

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center select-none mx-auto"
      style={{
        width: '100%',
        maxWidth: '500px',
        height: '450px',
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
    >
      {tags.map((tag, idx) => (
        <div
          key={idx}
          ref={(el) => (elementsRef.current[idx] = el)}
          onClick={() => onClickTag && onClickTag(tag)}
          className="absolute bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 xs:px-4 xs:py-2 flex items-center gap-1.5 xs:gap-2 cursor-pointer transition-colors duration-200 hover:bg-cyan-500/25 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] group text-xs xs:text-sm sm:text-base font-semibold text-gray-300 hover:text-white"
          style={{
            transformOrigin: 'center center',
            backfaceVisibility: 'hidden',
          }}
        >
          <span className="text-cyan-400 group-hover:scale-110 transition-transform duration-200 text-base xs:text-lg sm:text-xl">
            {tag.icon}
          </span>
          <span>{tag.label}</span>
        </div>
      ))}
    </div>
  )
}

export default TagCloud3D
