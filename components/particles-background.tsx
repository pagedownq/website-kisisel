"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
}

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mousePosition = useRef({ x: 0, y: 0 })
  const particles = useRef<Particle[]>([])
  const animationFrameId = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particles.current = []
      const particleCount = Math.min(Math.floor(window.innerWidth * 0.03), 50) // Daha az nokta

      for (let i = 0; i < particleCount; i++) {
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 1, // Daha büyük noktalar
          speedX: (Math.random() - 0.5) * 0.2, // Daha yavaş hareket
          speedY: (Math.random() - 0.5) * 0.2,
        })
      }
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Mavi arka plan
      ctx.fillStyle = "#1a4cda" // Görseldeki mavi ton
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Noktaları ve bağlantıları çiz
      const maxDistance = 200 // Maksimum bağlantı mesafesi

      // Önce bağlantıları çiz
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)" // Daha belirgin çizgiler
      ctx.lineWidth = 0.5

      for (let i = 0; i < particles.current.length; i++) {
        const particle1 = particles.current[i]

        // Diğer noktalarla bağlantıları çiz
        for (let j = i + 1; j < particles.current.length; j++) {
          const particle2 = particles.current[j]
          const dx = particle1.x - particle2.x
          const dy = particle1.y - particle2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            ctx.beginPath()
            ctx.moveTo(particle1.x, particle1.y)
            ctx.lineTo(particle2.x, particle2.y)
            ctx.stroke()
          }
        }

        // Fare ile bağlantıları çiz
        const mouseX = mousePosition.current.x
        const mouseY = mousePosition.current.y
        const dxMouse = particle1.x - mouseX
        const dyMouse = particle1.y - mouseY
        const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse)

        if (distanceMouse < maxDistance) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 - (distanceMouse / maxDistance) * 0.3})` // Mesafeye göre opaklık
          ctx.moveTo(particle1.x, particle1.y)
          ctx.lineTo(mouseX, mouseY)
          ctx.stroke()
          ctx.strokeStyle = "rgba(255, 255, 255, 0.15)" // Diğer çizgiler için stili geri al
        }
      }

      // Sonra noktaları çiz
      for (const particle of particles.current) {
        // Parlak nokta efekti
        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 2)
        gradient.addColorStop(0, "rgba(255, 255, 255, 0.8)")
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2)
        ctx.fill()

        // Nokta merkezi
        ctx.fillStyle = "rgba(255, 255, 255, 1)"
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        // Pozisyonu güncelle
        particle.x += particle.speedX
        particle.y += particle.speedY

        // Kenarlardan sekme
        if (particle.x > canvas.width) {
          particle.x = 0
        } else if (particle.x < 0) {
          particle.x = canvas.width
        }

        if (particle.y > canvas.height) {
          particle.y = 0
        } else if (particle.y < 0) {
          particle.y = canvas.height
        }
      }

      animationFrameId.current = requestAnimationFrame(drawParticles)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", handleMouseMove)

    resizeCanvas()
    drawParticles()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full" style={{ opacity: 1 }} />
}
