import React, { useRef, useState } from 'react'

const Tilt3D = ({ children, className = '' }) => {
  const cardRef = useRef(null)
  const [style, setStyle] = useState({})
  const [sheenStyle, setSheenStyle] = useState({ opacity: 0 })

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    
    // Width and height of card
    const w = rect.width
    const h = rect.height
    
    // Position of cursor relative to card center
    const x = e.clientX - rect.left - w / 2
    const y = e.clientY - rect.top - h / 2
    
    // Calculate rotation angles (max 10 degrees)
    const rotX = -(y / (h / 2)) * 10
    const rotY = (x / (w / 2)) * 10

    // Glare position
    const glareX = ((e.clientX - rect.left) / w) * 100
    const glareY = ((e.clientY - rect.top) / h) * 100

    setStyle({
      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03, 1.03, 1.03)`,
      transition: 'transform 0.1s ease-out',
    })

    setSheenStyle({
      opacity: 0.4,
      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(34, 211, 238, 0.25) 0%, transparent 70%)`,
    })
  }

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease',
    })
    setSheenStyle({
      opacity: 0,
      transition: 'opacity 0.5s ease',
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {/* Glare/Sheen Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-xl"
        style={sheenStyle}
      />
      {/* Actual Children */}
      <div style={{ transform: 'translateZ(15px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </div>
  )
}

export default Tilt3D
