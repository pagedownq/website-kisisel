"use client"

import { useState, useMemo, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Clock, Download, Smartphone, Layers, Laptop, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface Project {
  id: number
  title: string
  description: string
  image: string
  category: string
  technologies: string[]
  visitUrl?: string
  downloadUrl?: string
  comingSoon?: boolean
  demoUrl?: string
  githubUrl?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "LinkHub",
    description: "MGverse Tarafından Tasarlanmış Ve Üretilen Linkleri Sunan Bir Topluluk Uygulaması",
    image: "/images/linkhub.png",
    category: "web",
    technologies: ["Next.js", "Tailwind CSS", "React"],
    visitUrl: "https://mehmetgulhan.online",
  },
  {
    id: 2,
    title: "WhatsApp Analiz",
    description: "WhatsApp sohbet verilerinizi analiz eden ve detaylı istatistikler sunan web uygulaması",
    image: "/images/whatsapp-analiz.png",
    category: "web",
    technologies: ["JavaScript", "HTML", "CSS", "Chart.js"],
    visitUrl: "https://analizore.netlify.app/",
  },
  {
    id: 3,
    title: "Zip Çıkartıcı",
    description: "ZIP dosyalarından TXT dosyalarını tarayıcıda anında çıkarmak için kullanılan hızlı web aracı",
    image: "/images/zip-cikarici.png",
    category: "web",
    technologies: ["HTML", "CSS", "JavaScript"],
    visitUrl: "https://pagedownq.github.io/zipcikarici/",
  },
  {
    id: 4,
    title: "Dijital Portfolyo Oluşturucu",
    description: "Profesyonel ve etkileyici bir portfolyo oluşturmak için tasarlanmış kullanıcı dostu web uygulaması",
    image: "/images/dijital-portfolyo.jpeg",
    category: "web",
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    visitUrl: "https://v0-digital-portfolyo-olustur-bhgreb.vercel.app/",
  },
  {
    id: 7,
    title: "Kişisel Web Sitesi",
    description: "Modern tasarım ve kullanıcı dostu arayüz ile hazırlanmış kişisel web sitesi",
    image: "/modern-personal-website-design-with-purple-and-blu.png",
    category: "web",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    visitUrl: "https://mehmetgulhan.xyz",
  },
  {
    id: 8,
    title: "MG-CRM",
    description: "Müşteri takip ve yönetim için geliştirilmiş profesyonel masaüstü CRM sistemi",
    image: "/images/mg-crm.png",
    category: "desktop",
    technologies: ["Electron", "JavaScript", "Node.js", "SQLite"],
    downloadUrl: "https://drive.google.com/file/d/16nZEx915Xn0Wp8ynNysS26ZpCWaFZ5nJ/view?usp=sharing",
  },
  {
    id: 6,
    title: "BütçeAilem",
    description: "Aile bütçesi ve harcama yönetimi için geliştirilen kullanıcı dostu mobil uygulama",
    image: "/images/butceailem-new.png",
    category: "mobile",
    technologies: ["React Native", "Expo", "JavaScript"],
    visitUrl: "https://play.google.com/store/apps/details?id=com.MGverse.butceailem.app",
  },
  {
    id: 9,
    title: "Akıllı Buzdolabım",
    description: "Buzdolabınızdaki ürünleri takip eden, son kullanma tarihlerini hatırlatan ve gıda israfını önleyen akıllı mobil uygulama",
    image: "/grafik.png",
    category: "mobile",
    technologies: ["Flutter", "Dart", "Firebase"],
    visitUrl: "https://play.google.com/store/apps/details?id=com.mgverse.akillibuzdolabim",
  },
  {
    id: 5,
    title: "Çok Yakında",
    description: "Heyecan verici yeni bir proje üzerinde çalışıyorum. Çok yakında burada duyurulacaktır!",
    image: "/images/yakinda.jpeg",
    category: "web",
    technologies: ["Next.js", "React", "Node.js"],
    comingSoon: true,
  },
]

const filters = [
  { id: "all", name: "Tüm Projeler", icon: <Layers className="w-4 h-4 mr-1.5" /> },
  { id: "web", name: "Web", icon: <Globe className="w-4 h-4 mr-1.5" /> },
  { id: "mobile", name: "Mobil App", icon: <Smartphone className="w-4 h-4 mr-1.5" /> },
  { id: "desktop", name: "Masaüstü", icon: <Laptop className="w-4 h-4 mr-1.5" /> },
] as const

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredProjects = useMemo(
    () => (activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter)),
    [activeFilter]
  )

  const handleFilterChange = useCallback((filterId: string) => {
    setActiveFilter(filterId)
  }, [])

  return (
    <section id="projects" className="relative py-24 overflow-hidden" aria-labelledby="projects-heading">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            Portfolyo
          </div>
          <h2 id="projects-heading" className="font-sans text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Öne Çıkan Projelerim
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Farklı teknolojiler ve yaratıcı çözümler kullanarak geliştirdiğim web, mobil ve masaüstü projeler.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <Button
                key={filter.id}
                onClick={() => handleFilterChange(filter.id)}
                size="sm"
                className={`rounded-xl px-4 py-2 font-medium text-xs sm:text-sm transition-colors ${
                  isActive
                    ? "bg-white text-zinc-950 hover:bg-zinc-200 border-0"
                    : "bg-zinc-900/90 text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                {filter.icon}
                {filter.name}
              </Button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-zinc-950/80 group flex flex-col h-full overflow-hidden rounded-2xl border border-zinc-800/80 hover:border-zinc-700 transition-colors">
                  {/* Image Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    <Image
                      src={project.image}
                      alt={`${project.title} ekran görüntüsü`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading={index < 3 ? "eager" : "lazy"}
                      unoptimized={project.image.startsWith("http")}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />

                    {/* Overlay Action Button */}
                    <div className="absolute bottom-3 right-3 z-10">
                      {project.comingSoon ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900/90 text-[11px] font-medium text-amber-400 border border-zinc-800">
                          <Clock className="w-3 h-3" />
                          Çok Yakında
                        </span>
                      ) : project.downloadUrl ? (
                        <a
                          href={project.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-950 text-xs font-medium transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          İndir
                        </a>
                      ) : (
                        project.visitUrl && (
                          <a
                            href={project.visitUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-950 text-xs font-medium transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {project.category === "mobile" ? "Google Play" : "Ziyaret Et"}
                          </a>
                        )
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="flex flex-col flex-grow p-5">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-zinc-800 bg-zinc-900 text-zinc-300 text-[11px] font-normal px-2 py-0.5 rounded-md"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="mb-1.5 text-base font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
