"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.95])
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.8, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center px-6 py-32">
      {/* Darker background transition */}
      <motion.div
        style={{ opacity: backgroundOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-[oklch(0.04_0.01_260)] to-transparent"
      />
      
      {/* Abstract chaos representation */}
      <motion.div
        style={{ opacity: useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 0.3, 0]) }}
        className="absolute inset-0 overflow-hidden"
      >
        {/* Scattered abstract shapes representing chaos */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-2xl border border-destructive/10 bg-destructive/5"
            style={{
              left: `${15 + (i * 12) % 70}%`,
              top: `${20 + (i * 15) % 60}%`,
              rotate: `${-15 + i * 8}deg`,
            }}
            animate={{
              rotate: [-15 + i * 8, -10 + i * 8, -15 + i * 8],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      <motion.div
        style={{ opacity, y, scale }}
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        {/* Section label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-primary/60 mb-6"
        >
          Il Problema
        </motion.span>

        {/* Main text - floating in mid-layer */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-8 text-balance"
        >
          <span className="text-foreground/90">Parcheggi in doppia fila.</span>
          <br />
          <span className="text-foreground/70">Marciapiedi bloccati.</span>
          <br />
          <span className="text-foreground/50">Accessi negati.</span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground/80 font-light max-w-2xl mx-auto leading-relaxed"
        >
          Ogni giorno, milioni di cittadini subiscono il parcheggio selvaggio.
          <br />
          <span className="text-foreground/60">
            Fino ad oggi, segnalare era troppo complicato.
          </span>
        </motion.p>

        {/* Transition indicator */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.6, 0.8], [0, 1]) }}
          className="mt-16"
        >
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-primary/50 to-transparent mx-auto" />
        </motion.div>
      </motion.div>
    </section>
  )
}
