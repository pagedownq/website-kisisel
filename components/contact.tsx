"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Github, Instagram, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"


const contactInfo = [
  {
    icon: <Mail className="h-5 w-5 text-purple-400" />,
    title: "E-posta",
    value: "mehmetirem305@gmail.com",
    link: "mailto:mehmetirem305@gmail.com",
  },
  {
    icon: <Phone className="h-5 w-5 text-blue-400" />,
    title: "Telefon",
    value: "+90 545 696 2060",
    link: "tel:+905456962060",
  },
  {
    icon: <MapPin className="h-5 w-5 text-pink-400" />,
    title: "Konum",
    value: "İstanbul, Türkiye",
    link: "https://maps.google.com/?q=Istanbul",
  },
] as const

const socialLinks = [
  {
    icon: <Linkedin className="h-5 w-5" />,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mehmet-g%C3%BClhan-973b86328/",
    color: "bg-[#0077B5] hover:bg-[#0077B5]/80",
  },
  {
    icon: <Github className="h-5 w-5" />,
    name: "GitHub",
    url: "https://github.com/pagedownq",
    color: "bg-[#333] hover:bg-[#333]/80",
  },
  {
    icon: <Instagram className="h-5 w-5" />,
    name: "Instagram",
    url: "https://www.instagram.com/mehmet__gulhan/?hl=tr",
    color: "bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] hover:opacity-90",
  },
  {
    icon: <MessageCircle className="h-5 w-5" />,
    name: "WhatsApp",
    url: "https://api.whatsapp.com/send/?phone=05456962060&text&type=phone_number&app_absent=0",
    color: "bg-[#25D366] hover:bg-[#25D366]/80",
  },
] as const

export default function Contact() {

  return (
    <section id="contact" className="relative py-20" aria-labelledby="contact-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/30 to-slate-950" aria-hidden="true" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 id="contact-heading" className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
            <span className="relative">
              <span className="relative z-10">İletişim</span>
              <span className="absolute -bottom-1 left-0 z-0 h-1 w-full bg-gradient-to-r from-purple-500 to-blue-500" aria-hidden="true" />
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-slate-300">
            Projeleriniz veya iş birliği fırsatları hakkında konuşmak isterseniz, aşağıdaki iletişim bilgilerinden bana
            ulaşabilirsiniz.
          </p>
        </motion.div>

        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-center text-2xl font-bold text-white">Bana Ulaşın</h3>

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              {contactInfo.map((item) => (
                <Card
                  key={item.title}
                  className="border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10"
                >
                  <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800" aria-hidden="true">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-400">{item.title}</h4>
                      <a
                        href={item.link}
                        className="text-white transition-colors hover:text-purple-400"
                        target={item.link.startsWith("http") ? "_blank" : undefined}
                        rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <h3 className="mb-4 text-center text-xl font-bold text-white">Sosyal Medya</h3>
            <nav className="flex flex-wrap justify-center gap-3" aria-label="Sosyal medya bağlantıları">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-white transition-all duration-300 ${social.color}`}
                  aria-label={`${social.name} profilime git`}
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </nav>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
