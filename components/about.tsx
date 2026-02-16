"use client"

import { motion } from "framer-motion"
import { Code, Palette, Lightbulb, Rocket } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function About() {
  const skills = [
    {
      icon: <Code className="h-6 w-6 text-blue-400" />,
      title: "Web Geliştirme",
      description: "Modern web teknolojileri ile kullanıcı dostu ve performanslı web uygulamaları geliştiriyorum.",
    },
    {
      icon: <Palette className="h-6 w-6 text-purple-400" />,
      title: "UI/UX Tasarım",
      description: "Kullanıcı deneyimini ön planda tutan, estetik ve işlevsel arayüzler tasarlıyorum.",
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-pink-400" />,
      title: "Problem Çözme",
      description: "Karmaşık problemleri analitik düşünce ve yaratıcı çözümlerle ele alıyorum.",
    },
    {
      icon: <Rocket className="h-6 w-6 text-indigo-400" />,
      title: "Sürekli Öğrenme",
      description: "Teknoloji dünyasındaki yenilikleri takip ediyor ve kendimi sürekli geliştiriyorum.",
    },
  ]

  return (
    <section id="about" className="relative py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-[#1a4cda]/10 to-slate-950" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
            <span className="relative">
              <span className="relative z-10">Hakkımda</span>
              <span className="absolute -bottom-1 left-0 z-0 h-1 w-full bg-gradient-to-r from-purple-500 to-blue-500" />
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-slate-300">
            Merhaba! Ben Mehmet Gülhan, web geliştirme ve tasarım alanında çalışan bir yazılım geliştiricisiyim. Gazı
            Ortaokulu'nda bilgisayarla tanıştım, Seydişehir Meslek Lisesi'nde bilgisayar programcılığı eğitimi aldım ve
            şu anda Akdeniz Üniversitesi Manavgat Meslek Yüksekokulu'nda bilgisayar programcılığı okuyorum. Modern
            teknolojileri kullanarak kullanıcı odaklı, yaratıcı ve performanslı web çözümleri üretiyorum.
          </p>
        </motion.div>

        {/* Diğer içerik aynı kalacak */}
        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-800">
                    {skill.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">{skill.title}</h3>
                  <p className="text-slate-400">{skill.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="mb-4 text-2xl font-bold text-white">Eğitim & Deneyim</h3>
            <div className="space-y-4">
              <div className="relative border-l border-pink-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-pink-500" />
                <h4 className="text-lg font-semibold text-white">Bilgisayar Programcılığı</h4>
                <p className="text-pink-400">Akdeniz Üniversitesi, Manavgat Meslek Yüksekokulu | Günümüz</p>
                <p className="text-slate-400">Bilgisayar programcılığı alanında eğitim almaktayım.</p>
              </div>
              <div className="relative border-l border-blue-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-blue-500" />
                <h4 className="text-lg font-semibold text-white">Stajyer</h4>
                <p className="text-blue-400">Eti Alüminyum| 2023 - 2024</p>
                <p className="text-slate-400">
                  İnsan Kaynakları Stajyeri Olarak stajımı yaptım.Deneyim Ve Bilgiler Edindim.Toplum içi etkinkinlikler
                  ile zenginlikler kazandım.
                </p>
              </div>
              <div className="relative border-l border-indigo-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-indigo-500" />
                <h4 className="text-lg font-semibold text-white">Bilgisayar Programcılığı</h4>
                <p className="text-indigo-400">Seydişehir Meslek Lisesi</p>
                <p className="text-slate-400">
                  Bilgisayar programcılığı alanında lise eğitimimi tamamladım.{" "}
                  <span className="font-semibold text-indigo-300">Okul birincisi olarak mezun oldum.</span>
                </p>
              </div>
              <div className="relative border-l border-green-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-green-500" />
                <h4 className="text-lg font-semibold text-white">İlk Bilgisayar Deneyimi</h4>
                <p className="text-green-400">Gazı Ortaokulu</p>
                <p className="text-slate-400">Bilgisayar ile ilk tanışmam ve temel bilgisayar eğitimimi aldım.</p>
              </div>
            </div>

            <h3 className="mb-4 mt-8 text-2xl font-bold text-white">Sertifikalar</h3>
            <div className="space-y-4">
              <div className="relative border-l border-yellow-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-yellow-500" />
                <h4 className="text-lg font-semibold text-white">Bilgisayar Teknisyeni Belgesi</h4>
                <p className="text-yellow-400">Milli Eğitim Bakanlığı</p>
                <p className="text-slate-400">Bilgisayar donanım ve yazılım konularında teknik servis yetkinliği.</p>
              </div>
              <div className="relative border-l border-orange-500/50 pl-6">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-orange-500" />
                <h4 className="text-lg font-semibold text-white">İş Yeri Açma Belgesi</h4>
                <p className="text-orange-400">Ticaret ve Sanayi Odası</p>
                <p className="text-slate-400">Bilişim sektöründe iş yeri açma ve işletme yetkinliği.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-4 text-2xl font-bold text-white">Yeteneklerim</h3>

            <div className="mb-4">
              <div className="mb-2 flex justify-between">
                <span className="text-slate-300">Frontend Geliştirme</span>
                <span className="text-purple-400">75%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
              </div>
            </div>

            <div className="mb-4">
              <div className="mb-2 flex justify-between">
                <span className="text-slate-300">Python</span>
                <span className="text-purple-400">60%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
              </div>
            </div>

            <div className="mb-4">
              <div className="mb-2 flex justify-between">
                <span className="text-slate-300">Backend Geliştirme</span>
                <span className="text-purple-400">15%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[15%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
              </div>
            </div>

            <div className="mb-4">
              <div className="mb-2 flex justify-between">
                <span className="text-slate-300">Mobil Uygulama Geliştirme</span>
                <span className="text-purple-400">70%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-lg font-semibold text-white">Teknolojiler</h4>
              <div className="flex flex-wrap gap-4 items-center">
                {[
                  {
                    name: "Python",
                    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
                  },
                  {
                    name: "Next.js",
                    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
                  },
                  {
                    name: "TypeScript",
                    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
                  },
                  {
                    name: "Node.js",
                    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
                  },
                  {
                    name: "Adobe",
                    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
                  },
                  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                  { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
                ].map((tech) => (
                  <div key={tech.name} className="flex flex-col items-center">
                    <div className="group relative h-12 w-12 overflow-hidden rounded-md bg-slate-800 p-2 transition-all duration-300 hover:bg-slate-700">
                      <img
                        src={tech.logo || "/placeholder.svg"}
                        alt={tech.name}
                        className="h-full w-full object-contain transition-all duration-300 filter grayscale group-hover:filter-none"
                      />
                    </div>
                    <span className="mt-1 text-xs text-slate-400">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
