"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Linkedin, Github, Instagram, MessageCircle, Copy, Check } from "lucide-react"

const contactInfo = [
  {
    icon: <Mail className="h-4 w-4 text-indigo-400" />,
    title: "E-posta",
    value: "mehmetirem305@gmail.com",
    link: "mailto:mehmetirem305@gmail.com",
    copyable: true,
  },
  {
    icon: <Phone className="h-4 w-4 text-zinc-300" />,
    title: "Telefon",
    value: "+90 545 696 2060",
    link: "tel:+905456962060",
    copyable: true,
  },
  {
    icon: <MapPin className="h-4 w-4 text-zinc-300" />,
    title: "Konum",
    value: "Konya, Türkiye",
    link: "https://maps.google.com/?q=Konya",
    copyable: false,
  },
] as const

const socialLinks = [
  {
    icon: <Linkedin className="h-4 w-4" />,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mehmet-g%C3%BClhan-973b86328/",
    color: "bg-[#0077B5] hover:bg-[#0077B5]/80 text-white",
  },
  {
    icon: <Github className="h-4 w-4" />,
    name: "GitHub",
    url: "https://github.com/pagedownq",
    color: "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700",
  },
  {
    icon: <Instagram className="h-4 w-4" />,
    name: "Instagram",
    url: "https://www.instagram.com/mehmet__gulhan/?hl=tr",
    color: "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700",
  },
  {
    icon: <MessageCircle className="h-4 w-4" />,
    name: "WhatsApp",
    url: "https://api.whatsapp.com/send/?phone=05456962060&text&type=phone_number&app_absent=0",
    color: "bg-[#25D366] hover:bg-[#25D366]/80 text-white",
  },
] as const

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(null), 2500)
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden" aria-labelledby="contact-heading">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            İletişim &amp; Sosyal Medya
          </div>
          <h2 id="contact-heading" className="font-sans text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Birlikte Harika Bir Şeyler İnşa Edelim
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Yeni projeler, staj, iş teklifleri veya sadece tanışmak için bana istediğiniz kanaldan ulaşabilirsiniz.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid gap-4 sm:grid-cols-3 mb-10">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="bg-zinc-950/80 p-5 rounded-xl border border-zinc-800/80 flex flex-col items-center text-center justify-between group hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col items-center gap-2 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">{item.title}</h4>
                  <a
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm font-medium text-white hover:text-zinc-300 transition-colors block mt-0.5"
                  >
                    {item.value}
                  </a>
                </div>
              </div>

              {item.copyable && (
                <button
                  onClick={() => copyToClipboard(item.value)}
                  className="px-3 py-1 text-xs text-zinc-400 hover:text-white rounded-md bg-zinc-900 border border-zinc-800 transition-colors flex items-center gap-1.5"
                  title="Kopyala"
                  aria-label="Kopyala"
                >
                  {copiedText === item.value ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="text-center pt-2">
          <h3 className="text-base font-semibold text-white mb-4">Sosyal Medya Kanalları</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 rounded-lg px-4 py-2.5 font-medium text-xs sm:text-sm transition-colors ${social.color}`}
              >
                {social.icon}
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 
        ===================================================================
        Hızlı Mesaj Gönder Formu (Pasif / Yorum Satırında):
        ===================================================================
        <div className="mt-12 bg-zinc-950/80 p-6 sm:p-8 rounded-2xl border border-zinc-800/80">
          <h3 className="text-xl font-bold text-white mb-5">Hızlı Mesaj Gönder</h3>
          <form className="space-y-4">
            ...
          </form>
        </div>
        ===================================================================
        */}
      </div>
    </section>
  )
}
