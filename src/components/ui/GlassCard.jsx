import { useState } from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({
  children,
  className = '',
  spotlightColor = 'rgba(139, 92, 246, 0.18)',
  hoverLift = true,
  ...props
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos((prev) => ({ ...prev, active: false }))}
      whileHover={hoverLift ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`glass-surface group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-purple-400/35 ${className}`}
      {...props}
    >
      {/* Dynamic cursor spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: mousePos.active
            ? `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 65%)`
            : 'none',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
