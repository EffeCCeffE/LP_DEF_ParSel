"use client"

import { motion } from "framer-motion"

export function FinalCTA() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 py-32"
    >
      {/* Full-screen spatial void */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_oklch(0.08_0.02_260)_0%,_oklch(0.03_0.005_260)_100%)]"
      />
      
      {/* Fading vignette effect */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_oklch(0.02_0.005_260)_80%)]"
      />

      <div
        className="relative z-10 text-center max-w-3xl mx-auto"
      >
        {/* Subtle section indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-primary/40">
            Inizia Ora
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-8 text-balance"
        >
          <span className="text-foreground">Unisciti alla lotta</span>
          <br />
          <span className="text-foreground/60">contro il parcheggio selvaggio</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-xl text-muted-foreground/60 mb-16"
        >
          Una città più vivibile inizia da te.
        </motion.p>

        {/* CTA Button with intense glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative inline-block"
        >
          {/* Pulsating aura behind CTA */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-primary/40 blur-3xl rounded-full scale-[2]"
          />
          <motion.div
            animate={{
              scale: [1.1, 1.3, 1.1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute inset-0 bg-accent/30 blur-3xl rounded-full scale-[2.5]"
          />

          <a
            href="https://t.me/ParcheggioSelvaggio_Bot"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-4 px-10 py-5 rounded-full bg-primary text-primary-foreground font-medium text-xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_60px_oklch(0.65_0.2_230_/_0.6)] group"
          >
            <svg
              className="w-7 h-7 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
            </svg>
            Usa il bot su Telegram
            <svg
              className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground/40"
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span>Privacy garantita</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            <span>100% gratuito</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Attivo 24/7</span>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer
        className="absolute bottom-0 left-0 right-0 py-8 px-6"
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground/30">
          <p>© 2024 ParcheggioSelvaggio. Tutti i diritti riservati.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground/60 transition-colors">Termini</a>
            <a href="#" className="hover:text-foreground/60 transition-colors">Contatti</a>
          </div>
        </div>
      </footer>
    </section>
  )
}
