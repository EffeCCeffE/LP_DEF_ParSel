"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function ProductReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -10])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 5])
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [150, 0, -100])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center px-6 py-32" style={{ perspective: "1500px" }}>
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 w-full max-w-5xl mx-auto"
      >
        {/* Section label */}
        <motion.div className="text-center mb-16">
          <span className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-primary/60 mb-4">
            La Soluzione
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Semplicemente Telegram
          </h2>
          <p className="text-lg text-muted-foreground/70 max-w-xl mx-auto">
            Nessuna app da scaricare. Nessuna registrazione. Solo il bot.
          </p>
        </motion.div>

        {/* Floating glass panel with Telegram interface mockup */}
        <motion.div
          style={{ 
            rotateX, 
            rotateY,
            scale,
            transformStyle: "preserve-3d",
          }}
          className="relative mx-auto max-w-md"
        >
          {/* Glow effect behind the panel */}
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-3xl scale-110" />
          
          {/* Main glass panel */}
          <div className="relative glass rounded-3xl p-1 shadow-spatial-lg">
            {/* Phone frame */}
            <div className="bg-[oklch(0.08_0.01_260)] rounded-[1.4rem] overflow-hidden">
              {/* Status bar */}
              <div className="flex items-center justify-between px-6 py-3 bg-[oklch(0.1_0.015_260)]">
                <span className="text-xs text-foreground/50">9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 rounded-sm border border-foreground/30 relative">
                    <div className="absolute inset-0.5 bg-foreground/60 rounded-sm" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>
              
              {/* Telegram header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border/30">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">ParcheggioSelvaggio</h3>
                  <span className="text-xs text-primary">bot attivo</span>
                </div>
              </div>
              
              {/* Chat messages */}
              <div className="p-4 space-y-4 min-h-[320px]">
                {/* Bot welcome message */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs">🚗</span>
                  </div>
                  <div className="glass-subtle rounded-2xl rounded-tl-md px-4 py-3 max-w-[80%]">
                    <p className="text-sm text-foreground/90">
                      Ciao! Inviami la targa e una foto del veicolo parcheggiato illegalmente.
                    </p>
                  </div>
                </motion.div>
                
                {/* User message - plate */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex justify-end"
                >
                  <div className="bg-primary/20 rounded-2xl rounded-tr-md px-4 py-3">
                    <p className="text-sm text-foreground font-mono">AB 123 CD</p>
                  </div>
                </motion.div>
                
                {/* User message - photo placeholder */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="flex justify-end"
                >
                  <div className="bg-primary/10 rounded-2xl rounded-tr-md p-2 w-48">
                    <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <svg className="w-8 h-8 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
                
                {/* Bot confirmation */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs">✅</span>
                  </div>
                  <div className="glass-subtle rounded-2xl rounded-tl-md px-4 py-3 max-w-[80%] border border-accent/20">
                    <p className="text-sm text-accent">
                      Segnalazione inviata! Grazie per il tuo contributo.
                    </p>
                  </div>
                </motion.div>
              </div>
              
              {/* Input bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-t border-border/30 bg-[oklch(0.1_0.015_260)]">
                <div className="flex-1 bg-secondary/50 rounded-full px-4 py-2">
                  <span className="text-sm text-muted-foreground/50">Scrivi un messaggio...</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating highlight indicators */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -right-4 top-1/3 w-3 h-3 rounded-full bg-primary glow-primary"
          />
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="absolute -left-4 bottom-1/3 w-3 h-3 rounded-full bg-accent glow-accent"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
