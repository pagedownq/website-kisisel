"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Github, Instagram, MessageCircle, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"

type FormStatus = "idle" | "submitting" | "success" | "error"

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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<FormStatus>("idle")

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }, [])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      setStatus("submitting")

      // mailto ile form gönderimi
      const mailtoLink = `mailto:mehmetirem305@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Ad: ${formData.name}\nE-posta: ${formData.email}\n\nMesaj:\n${formData.message}`
      )}`

      window.open(mailtoLink, "_blank")
      setStatus("success")

      // 3 saniye sonra formu sıfırla
      setTimeout(() => {
        setFormData({ name: "", email: "", subject: "", message: "" })
        setStatus("idle")
      }, 3000)
    },
    [formData]
  )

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

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-2xl font-bold text-white">Bana Ulaşın</h3>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              {contactInfo.map((item) => (
                <Card
                  key={item.title}
                  className="border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10"
                >
                  <CardContent className="flex items-start gap-4 p-4">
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

            <h3 className="mb-4 text-xl font-bold text-white">Sosyal Medya</h3>
            <nav className="flex flex-wrap gap-3" aria-label="Sosyal medya bağlantıları">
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

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="mb-4 text-2xl font-bold text-white">Mesaj Gönderin</h3>
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">Adınız</label>
                      <Input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Adınız"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        className="border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500 focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="sr-only">E-posta Adresiniz</label>
                      <Input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="E-posta Adresiniz"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        className="border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500 focus:border-purple-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="sr-only">Konu</label>
                    <Input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder="Konu"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">Mesajınız</label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Mesajınız"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="min-h-[150px] border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500 focus:border-purple-500"
                    />
                  </div>

                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-lg bg-green-500/10 border border-green-500/30 p-3 text-green-400"
                    >
                      <CheckCircle className="h-5 w-5" />
                      <span>Mesajınız oluşturuldu! E-posta uygulamanız açılacak.</span>
                    </motion.div>
                  )}

                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-red-400"
                    >
                      <AlertCircle className="h-5 w-5" />
                      <span>Bir hata oluştu. Lütfen tekrar deneyin.</span>
                    </motion.div>
                  )}

                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 disabled:opacity-50"
                  >
                    {status === "submitting" ? "Gönderiliyor..." : "Gönder"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
