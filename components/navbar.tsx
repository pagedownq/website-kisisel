"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { name: "Ana Sayfa", href: "#hero" },
  { name: "Hakkımda", href: "#about" },
  { name: "Projeler", href: "#projects" },
  { name: "İletişim", href: "#contact" },
] as const

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20)
          ticking = false
        })
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    if (isOpen) {
      document.addEventListener("keydown", handleEsc)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleEsc)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      document.querySelector(href)?.scrollIntoView({
        behavior: "smooth",
      })
      setIsOpen(false)
    },
    []
  )

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-xl px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? "bg-zinc-950/80 backdrop-blur-md border border-zinc-800 shadow-lg"
              : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Ana Sayfa"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-950 font-bold text-sm">
              MG
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-semibold text-base text-zinc-100 tracking-tight leading-none group-hover:text-zinc-300 transition-colors">
                Mehmet Gülhan
              </span>
              <span className="text-[10px] text-zinc-400 font-medium tracking-wider uppercase mt-0.5">
                Software Dev
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-zinc-900/80 px-2 py-1 border border-zinc-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="px-4 py-1.5 text-xs font-medium text-zinc-400 hover:text-white rounded-full transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Status */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>İş Birliğine Açık</span>
            </div>

            <Button
              asChild
              size="sm"
              className="bg-white hover:bg-zinc-200 text-zinc-950 font-medium rounded-lg text-xs px-4 py-2"
            >
              <a href="#contact" onClick={(e) => scrollToSection(e, "#contact")}>
                <Send className="w-3.5 h-3.5 mr-1.5" />
                İletişim
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:bg-zinc-800 rounded-lg"
              aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden shadow-xl"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 w-max">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>İş Birliğine Açık</span>
              </div>

              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <Button
                asChild
                className="w-full bg-white hover:bg-zinc-200 text-zinc-950 rounded-lg py-2.5 font-medium text-sm"
              >
                <a href="#contact" onClick={(e) => scrollToSection(e, "#contact")}>
                  İletişime Geç
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
