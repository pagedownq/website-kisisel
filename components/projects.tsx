"use client"

import { useState, useMemo, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Clock, Download } from "lucide-react"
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
    description: "WhatsApp sohbet verilerinizi analiz eden ve istatistikler sunan web uygulaması",
    image: "/images/whatsapp-analiz.png",
    category: "web",
    technologies: ["JavaScript", "HTML", "CSS", "Chart.js"],
    visitUrl: "https://analizore.netlify.app/",
  },
  {
    id: 3,
    title: "Zip Çıkartıcı",
    description: "ZIP dosyalarından TXT dosyalarını çıkarmak için kullanılan basit ve kullanışlı bir web aracı",
    image: "/images/zip-cikarici.png",
    category: "web",
    technologies: ["HTML", "CSS", "JavaScript"],
    visitUrl: "https://pagedownq.github.io/zipcikarici/",
  },
  {
    id: 4,
    title: "Dijital Portfolyo Oluşturucu",
    description: "Profesyonel ve etkileyici bir portfolyo oluşturmak için kullanıcı dostu web uygulaması",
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
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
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
    description: "Aile bütçesi yönetimi için geliştirilen kullanıcı dostu mobil uygulama",
    image: "/images/butceailem-new.png",
    category: "mobile",
    technologies: ["React Native", "Expo", "JavaScript"],
    visitUrl: "https://play.google.com/store/apps/details?id=com.MGverse.butceailem.app",
  },
  {
    id: 9,
    title: "Akıllı Buzdolabım",
    description: "Buzdolabınızdaki ürünleri takip eden, son kullanma tarihlerini hatırlatan ve gıda israfını önlemeye yardımcı olan akıllı mobil uygulama",
    image: "/grafik.png",
    category: "mobile",
    technologies: ["Flutter", "Dart", "Firebase"],
    visitUrl: "https://play.google.com/store/apps/details?id=com.mgverse.akillibuzdolabim",
  },
  {
    id: 5,
    title: "Çok Yakında",
    description: "Heyecan verici yeni bir proje üzerinde çalışıyorum. Çok yakında burada olacak!",
    image: "/images/yakinda.jpeg",
    category: "web",
    technologies: ["Next.js", "React", "Node.js"],
    comingSoon: true,
  },
]

const filters = [
  { id: "all", name: "Tümü" },
  { id: "web", name: "Web" },
  { id: "mobile", name: "Mobil" },
  { id: "desktop", name: "Masaüstü" },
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
    <section id="projects" className="relative py-20" aria-labelledby="projects-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/30 to-slate-950" aria-hidden="true" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 id="projects-heading" className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
            <span className="relative">
              <span className="relative z-10">Projelerim</span>
              <span className="absolute -bottom-1 left-0 z-0 h-1 w-full bg-gradient-to-r from-purple-500 to-blue-500" aria-hidden="true" />
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-slate-300">
            Geliştirdiğim projelerden bazıları. Her bir proje, farklı teknolojiler ve yaklaşımlar kullanılarak özenle
            tasarlanmıştır.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Proje kategorileri">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              role="tab"
              aria-selected={activeFilter === filter.id}
              aria-controls="projects-grid"
              className={`
                ${activeFilter === filter.id
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "border-slate-700 bg-transparent text-slate-300 hover:border-purple-500 hover:bg-purple-500/10 hover:text-white"
                }
              `}
              onClick={() => handleFilterChange(filter.id)}
            >
              {filter.name}
            </Button>
          ))}
        </div>

        <div id="projects-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                layout
              >
                <Card className="group overflow-hidden border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} proje ekran görüntüsü`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      loading={index < 3 ? "eager" : "lazy"}
                      quality={80}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 p-4 opacity-0 transition-all duration-300 group-hover:bottom-4 group-hover:opacity-100">
                      {project.comingSoon ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/20 bg-slate-900/80 text-white backdrop-blur-sm hover:bg-white/20"
                          disabled
                          aria-label="Bu proje çok yakında yayınlanacak"
                        >
                          <Clock className="mr-2 h-4 w-4" />
                          Çok Yakında
                        </Button>
                      ) : project.downloadUrl ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/20 bg-slate-900/80 text-white backdrop-blur-sm hover:bg-white/20"
                          onClick={() => window.open(project.downloadUrl, "_blank", "noopener,noreferrer")}
                          aria-label={`${project.title} projesini indir`}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          İndir
                        </Button>
                      ) : (
                        project.visitUrl && (
                          <a
                            href={project.visitUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} projesini ziyaret et`}
                          >
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-white/20 bg-slate-900/80 text-white backdrop-blur-sm hover:bg-white/20"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              {project.category === "mobile" ? "Google Play" : "Ziyaret Et"}
                            </Button>
                          </a>
                        )
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-2 flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-purple-500/30 bg-purple-500/10 text-purple-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>
                    <p className="text-slate-400">{project.description}</p>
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
