import { motion, useScroll, useSpring } from 'framer-motion'

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sky-400 via-purple-500 to-fuchsia-400 shadow-[0_0_12px_rgba(139,92,246,0.8)]"
      />

      {/* Fixed futuristic dark nebula + grid backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#040611]">
        {/* Deep navy radial base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(30, 58, 138, 0.34), transparent 70%), radial-gradient(ellipse 65% 50% at 85% 25%, rgba(124, 58, 237, 0.2), transparent 65%), radial-gradient(ellipse 60% 55% at 12% 75%, rgba(37, 99, 235, 0.16), transparent 65%)',
          }}
        />

        {/* Subtle cyber grid */}
        <div className="bg-cyber-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]" />

        {/* Animated ambient glows */}
        <motion.div
          animate={{
            x: [0, 36, -18, 0],
            y: [0, -24, 18, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-purple-600/18 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -32, 22, 0],
            y: [0, 28, -20, 0],
            scale: [1, 0.95, 1.06, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-1/5 h-[460px] w-[460px] rounded-full bg-blue-700/18 blur-[135px]"
        />
      </div>
    </>
  )
}
