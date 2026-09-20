"use client"

import { memo, useMemo } from "react"
import { Code, Palette, Lightbulb, Rocket, GraduationCap, Award, CheckCircle2 } from "lucide-react"
import Image from "next/image"

const SkillCard = memo(function SkillCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-zinc-950/80 p-6 rounded-2xl border border-zinc-800/80 hover:border-zinc-700 transition-colors group">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200">
        {icon}
      </div>
      <h3 className="mb-2 text-base font-semibold text-zinc-100">{title}</h3>
      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">{description}</p>
    </div>
  )
})

const SkillBar = memo(function SkillBar({ name, percentage }: { name: string; percentage: number }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex justify-between items-center text-xs sm:text-sm font-medium">
        <span className="text-zinc-300">{name}</span>
        <span className="text-zinc-400 font-mono">{percentage}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900 p-0.5 border border-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-zinc-400 to-indigo-400"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
})

const technologies = [
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Adobe", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
] as const

export default function About() {
  const skills = useMemo(
    () => [
      {
        icon: <Code className="h-5 w-5 text-indigo-400" />,
        title: "Web & Mobil Geliştirme",
        description: "Modern JavaScript/TypeScript ekosistemi ve mobil teknolojilerle kullanıcı dostu, performanslı uygulamalar inşa ediyorum.",
      },
      {
        icon: <Palette className="h-5 w-5 text-zinc-300" />,
        title: "UI/UX Tasarım & Arayüz",
        description: "Kullanıcı deneyimini ön planda tutarak estetik, duyarlı (responsive) ve etkileyici arayüzler tasarlıyorum.",
      },
      {
        icon: <Lightbulb className="h-5 w-5 text-cyan-400" />,
        title: "Problem Çözme",
        description: "Karmaşık yazılımsal problemleri analitik bakış açısı ve yenilikçi mimarilerle hızlıca çözüyorum.",
      },
      {
        icon: <Rocket className="h-5 w-5 text-emerald-400" />,
        title: "Sürekli Gelişim",
        description: "Yeni nesil teknolojileri, yapay zekayı ve sektör standartlarını yakından takip edip projelerime entegre ediyorum.",
      },
    ],
    []
  )

  return (
    <section id="about" className="relative py-24 overflow-hidden" aria-labelledby="about-heading">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            Hakkımda &amp; Deneyim
          </div>
          <h2 id="about-heading" className="font-sans text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Ben Kimim?
          </h2>
          <p className="mx-auto max-w-3xl text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Merhaba! Ben <span className="text-zinc-200 font-medium">Mehmet Gülhan</span>. Gazı Ortaokulu&apos;nda bilgisayarla tanıştım, Seydişehir Meslek Lisesi Bilgisayar Programcılığı bölümünden <span className="text-zinc-200 font-semibold">Okul Birincisi</span> olarak mezun oldum. Şu anda Akdeniz Üniversitesi Manavgat MYO Bilgisayar Programcılığı bölümünde eğitimime devam ediyorum.
          </p>
        </div>

        {/* Highlight Cards Grid */}
        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <SkillCard key={skill.title} icon={skill.icon} title={skill.title} description={skill.description} />
          ))}
        </div>

        {/* Grid Layout for Timeline & Skills */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left Column: Timeline */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-3">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-bold text-white">Eğitim &amp; Deneyim</h3>
            </div>

            <div className="relative border-l border-zinc-800 ml-2 space-y-6 pl-5">
              {/* Akdeniz Uni */}
              <div className="relative">
                <div className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-zinc-950" />
                <div className="bg-zinc-950/80 p-5 rounded-xl border border-zinc-800/80">
                  <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                    <h4 className="text-base font-semibold text-white">Bilgisayar Programcılığı</h4>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">Günümüz</span>
                  </div>
                  <p className="text-xs font-medium text-indigo-400 mb-2">Akdeniz Üniversitesi, Manavgat MYO</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">Yazılım geliştirme, algoritmalar ve veritabanı sistemleri üzerine yükseköğrenim devam etmektedir.</p>
                </div>
              </div>

              {/* Eti Alüminyum */}
              <div className="relative">
                <div className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full bg-zinc-600 ring-4 ring-zinc-950" />
                <div className="bg-zinc-950/80 p-5 rounded-xl border border-zinc-800/80">
                  <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                    <h4 className="text-base font-semibold text-white">İnsan Kaynakları Stajyeri</h4>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">2023 - 2024</span>
                  </div>
                  <p className="text-xs font-medium text-zinc-400 mb-2">Eti Alüminyum A.Ş.</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">Kurumsal çalışma kültürü, iş iletişimi, etkinlik yönetimi ve departman içi dijital verimlilik süreçlerine katkı sağladım.</p>
                </div>
              </div>

              {/* Lise */}
              <div className="relative">
                <div className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-zinc-950" />
                <div className="bg-zinc-950/80 p-5 rounded-xl border border-zinc-800/80">
                  <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                    <h4 className="text-base font-semibold text-white">Bilgisayar Programcılığı</h4>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">Okul 1.si</span>
                  </div>
                  <p className="text-xs font-medium text-emerald-400 mb-2">Seydişehir Meslek Lisesi</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    Lise eğitimini üstün başarıyla <strong className="text-zinc-200 font-medium">Okul Birincisi</strong> olarak tamamladım.
                  </p>
                </div>
              </div>

              {/* Ortaokul */}
              <div className="relative">
                <div className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full bg-zinc-700 ring-4 ring-zinc-950" />
                <div className="bg-zinc-950/80 p-5 rounded-xl border border-zinc-800/80">
                  <h4 className="text-base font-semibold text-white">İlk Bilgisayar Deneyimi</h4>
                  <p className="text-xs font-medium text-zinc-400 mb-2">Gazi Ortaokulu</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">Bilişim dünyası ve programlama ile ilk temellerin atılması.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Skills, Certifications & Tech Stack */}
          <div className="space-y-6">
            {/* Yetenek Seviyeleri */}
            <div className="bg-zinc-950/80 p-6 rounded-2xl border border-zinc-800/80 space-y-5">
              <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-3">
                <Award className="w-5 h-5 text-indigo-400" />
                <h3 className="text-xl font-bold text-white">Yetkinlikler &amp; Yetenekler</h3>
              </div>

              <div className="space-y-3">
                <SkillBar name="Frontend Geliştirme (React, Next.js, HTML/CSS)" percentage={75} />
                <SkillBar name="Mobil Uygulama Geliştirme (React Native, Flutter)" percentage={70} />
                <SkillBar name="Python (Scripting & Otomasyon)" percentage={60} />
                <SkillBar name="Backend Geliştirme (Node.js, APIs)" percentage={35} />
              </div>
            </div>

            {/* Sertifikalar */}
            <div className="bg-zinc-950/80 p-6 rounded-2xl border border-zinc-800/80 space-y-4">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Sertifikalar &amp; Belgeler
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <span className="text-[11px] font-medium text-amber-400 block mb-1">Milli Eğitim Bakanlığı</span>
                  <h4 className="font-semibold text-white text-xs sm:text-sm">Bilgisayar Teknisyeni Belgesi</h4>
                  <p className="text-[11px] text-zinc-400 mt-1">Donanım, yazılım ve teknik destek yetkinliği.</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <span className="text-[11px] font-medium text-amber-400 block mb-1">Ticaret ve Sanayi Odası</span>
                  <h4 className="font-semibold text-white text-xs sm:text-sm">İş Yeri Açma Belgesi</h4>
                  <p className="text-[11px] text-zinc-400 mt-1">Bilişim ve teknoloji sektöründe resmi girişim yetkisi.</p>
                </div>
              </div>
            </div>

            {/* Teknolojiler */}
            <div className="bg-zinc-950/80 p-6 rounded-2xl border border-zinc-800/80">
              <h3 className="text-lg font-bold text-white mb-3">Kullandığım Teknolojiler</h3>
              <div className="flex flex-wrap gap-3 items-center">
                {technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300"
                  >
                    <Image
                      src={tech.logo}
                      alt={`${tech.name} logosu`}
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                      unoptimized
                    />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
