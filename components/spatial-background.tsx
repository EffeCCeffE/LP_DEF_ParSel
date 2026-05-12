"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function SpatialBackground() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
  const opacity1 = useTransform(scrollYProgress, [0, 0.3], [0.6, 0.2])
  const opacity2 = useTransform(scrollYProgress, [0, 0.5], [0.4, 0.1])
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 1.3])
  const scale2 = useTransform(scrollYProgress, [0, 1], [1, 1.5])

  return (
    <div ref={ref} className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Deep spatial void gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_oklch(0.12_0.02_260)_0%,_oklch(0.05_0.01_260)_70%,_oklch(0.03_0.005_260)_100%)]" />
      
      {/* Primary blue light field - foreground */}
      <motion.div
        style={{ y: y1, opacity: opacity1, scale: scale1 }}
        className="absolute top-[10%] left-[20%] w-[600px] h-[600px] rounded-full"
      >
        <div className="w-full h-full bg-[radial-gradient(circle,_oklch(0.55_0.2_230_/_0.4)_0%,_transparent_70%)] blur-3xl" />
      </motion.div>
      
      {/* Cyan accent field - midground */}
      <motion.div
        style={{ y: y2, opacity: opacity2, scale: scale2 }}
        className="absolute top-[30%] right-[10%] w-[800px] h-[800px] rounded-full"
      >
        <div className="w-full h-full bg-[radial-gradient(circle,_oklch(0.6_0.15_200_/_0.25)_0%,_transparent_60%)] blur-3xl" />
      </motion.div>
      
      {/* Subtle purple undertone - background layer */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        className="absolute bottom-[20%] left-[40%] w-[1000px] h-[1000px] rounded-full opacity-20"
      >
        <div className="w-full h-full bg-[radial-gradient(circle,_oklch(0.4_0.1_280_/_0.3)_0%,_transparent_60%)] blur-3xl" />
      </motion.div>
      
      {/* Floating ambient particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 spatial-grain" />
    </div>
  )
}
