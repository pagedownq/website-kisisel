"use client"

import { ArrowUp, Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#060910] py-12" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left info */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#hero" className="font-heading font-extrabold text-xl text-white tracking-tight mb-1">
              Mehmet Gülhan
            </a>
            <p className="text-xs text-slate-400">
              &copy; {currentYear} Tüm hakları saklıdır. Modern & Yaratıcı Web Çözümleri.
            </p>
          </div>

          {/* Center message
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Next.js & React ile</span>
            <Heart className="w-3.5 h-3.5 text-purple-500 fill-purple-500" />
            <span>özenle tasarlandı</span>
          </div> */}

          {/* Right scroll to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-xs font-medium text-slate-300 hover:text-white hover:border-purple-500/40 transition-all group"
            aria-label="Sayfanın en üstüne git"
          >
            <span>Yukarı Çık</span>
            <ArrowUp className="w-4 h-4 text-purple-400 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}
