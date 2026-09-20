"use client"

import { useCallback } from "react"
import { ArrowRight, Code2, Award, Laptop, Sparkles, Terminal, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const techPills = [
  "Next.js",
  "React Native",
  "TypeScript",
  "Python",
  "Flutter",
  "Node.js",
  "Tailwind CSS",
]

const stats = [
  { icon: <Code2 className="w-4 h-4 text-indigo-400" />, label: "Geliştirilen Proje", value: "8+" },
  { icon: <Award className="w-4 h-4 text-amber-400" />, label: "Seydişehir Meslek Lisesi", value: "Okul 1.si" },
  { icon: <Laptop className="w-4 h-4 text-cyan-400" />, label: "Uzmanlık", value: "Web & Mobil" },
]

export default function Hero() {
  const scrollToProjects = useCallback(() => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }, [])

  const scrollToContact = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section id="hero" className="relative min-h-[90vh] w-full flex flex-col justify-center pt-32 pb-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 flex flex-col text-left">
            
            {/* Minimal Status Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Web &amp; Mobil Geliştirici</span>
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>İş Birliğine Açık</span>
              </div>
            </div>

            {/* Clean Minimal Headline */}
            <h1 className="font-sans font-bold text-4xl sm:text-6xl lg:text-6xl tracking-tight text-white leading-tight mb-6">
              Merhaba, Ben <br />
              <span className="text-zinc-100">Mehmet Gülhan</span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed mb-8 max-w-2xl">
              Akdeniz Üniversitesi Bilgisayar Programcılığı öğrencisi. Modern <strong className="text-zinc-200 font-medium">Next.js, React Native, Python ve TypeScript</strong> teknolojileriyle yüksek performanslı ve sade dijital çözümler üretiyorum.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                onClick={scrollToProjects}
                size="lg"
                className="bg-white hover:bg-zinc-200 text-zinc-950 font-medium px-6 py-5 rounded-xl border-0 transition-colors text-sm shadow-sm"
              >
                Projelerimi İncele
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <Button
                onClick={scrollToContact}
                size="lg"
                variant="outline"
                className="bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 border-zinc-800 px-6 py-5 rounded-xl font-medium transition-colors text-sm"
              >
                İletişime Geç
              </Button>
            </div>

            {/* Tech pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider mr-1">Teknolojiler:</span>
              {techPills.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs font-medium text-zinc-300 hover:border-zinc-700 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Code Snippet / Minimal IDE Window */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-950 rounded-2xl border border-zinc-800/80 overflow-hidden shadow-xl relative">
              {/* IDE Header */}
              <div className="bg-zinc-900/70 px-4 py-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="ml-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                    profile.ts
                  </span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                  TypeScript
                </span>
              </div>

              {/* IDE Content */}
              <div className="p-5 font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto bg-zinc-950">
                <div>
                  <span className="text-indigo-400">const</span> <span className="text-zinc-100">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">name</span>: <span className="text-emerald-400">&quot;Mehmet Gülhan&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">role</span>: <span className="text-emerald-400">&quot;Full-Stack &amp; Mobile Developer&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">education</span>: &#123;
                </div>
                <div className="pl-8">
                  <span className="text-zinc-400">university</span>: <span className="text-emerald-400">&quot;Akdeniz Ünv. Manavgat MYO&quot;</span>,
                </div>
                <div className="pl-8">
                  <span className="text-zinc-400">highSchool</span>: <span className="text-emerald-400">&quot;Seydişehir M.L. (Okul 1.si)&quot;</span>
                </div>
                <div className="pl-4">&#125;,</div>
                <div className="pl-4">
                  <span className="text-zinc-400">skills</span>: [
                </div>
                <div className="pl-8 text-cyan-300">
                  &quot;Next.js&quot;, &quot;React Native&quot;, &quot;TypeScript&quot;, &quot;Python&quot;
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-zinc-400">status</span>: <span className="text-amber-300">&quot;Ready for projects&quot;</span>
                </div>
                <div>&#125;;</div>

                <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center gap-2 text-xs text-zinc-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Clean &amp; Efficient Codebase</span>
                </div>
              </div>
            </div>

            {/* Minimal Stats */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800/70 text-center"
                >
                  <p className="font-sans text-base font-bold text-white mb-0.5">{stat.value}</p>
                  <p className="text-[11px] text-zinc-400 font-normal leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
