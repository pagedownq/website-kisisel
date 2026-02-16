"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"

export default function Hero() {
  const [, setScrollY] = useState(0)
  const rafId = useRef<number>()

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        rafId.current = requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking = false
        })
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  const scrollToAbout = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden" aria-label="Ana sayfa giriş bölümü">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a4cda]/30 to-slate-950" aria-hidden="true" />

      <Navbar />

      <div className="relative z-10 flex h-[calc(100vh-80px)] flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <h1 className="mb-2 font-heading text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="relative">
              <span className="relative z-10">Mehmet Gülhan</span>
              <span className="absolute -inset-1 z-0 block animate-pulse blur-xl filter" aria-hidden="true">
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-500 to-pink-500 opacity-70" />
              </span>
            </span>
          </h1>
          <h2 className="text-xl text-slate-300 md:text-2xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Web Geliştirici &amp; Tasarımcı
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-8 max-w-lg text-slate-300"
        >
          Modern ve yaratıcı web çözümleri geliştiren tutkulu bir yazılım geliştiricisi. Kullanıcı deneyimini ön planda
          tutan, yenilikçi projeler üretiyorum.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Button
            variant="outline"
            className="border-purple-500 bg-transparent text-white hover:bg-purple-500/20"
            onClick={scrollToAbout}
            aria-label="Hakkımda bölümüne git"
          >
            Keşfedin
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        aria-hidden="true"
      >
        <ChevronDown className="h-8 w-8 text-purple-400 opacity-70" />
      </motion.div>
    </section>
  )
}
