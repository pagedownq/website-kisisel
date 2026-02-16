"use client"

import { useEffect, useRef, useCallback } from "react"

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
  const isVisible = useRef(true)

  const initParticles = useCallback((width: number, height: number) => {
    particles.current = []
    // Mobilde daha az parçacık, masaüstünde daha fazla ama sınırlı
    const isMobile = width < 768
    const particleCount = isMobile
      ? Math.min(Math.floor(width * 0.015), 20)
      : Math.min(Math.floor(width * 0.025), 40)

    for (let i = 0; i < particleCount; i++) {
      particles.current.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 1,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
      })
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    let resizeTimeout: ReturnType<typeof setTimeout>

    const resizeCanvas = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = window.innerWidth * dpr
        canvas.height = window.innerHeight * dpr
        canvas.style.width = `${window.innerWidth}px`
        canvas.style.height = `${window.innerHeight}px`
        ctx.scale(dpr, dpr)
        initParticles(window.innerWidth, window.innerHeight)
      }, 150)
    }

    // Mesafe hesabını sqrt yerine kareli karşılaştırma ile yap (O(1) iyileştirme)
    const maxDistance = 180
    const maxDistanceSq = maxDistance * maxDistance

    const drawParticles = () => {
      if (!isVisible.current) {
        animationFrameId.current = requestAnimationFrame(drawParticles)
        return
      }

      const w = window.innerWidth
      const h = window.innerHeight

      ctx.fillStyle = "#1a4cda"
      ctx.fillRect(0, 0, w, h)

      const pArr = particles.current
      const len = pArr.length
      const mouseX = mousePosition.current.x
      const mouseY = mousePosition.current.y

      // Bağlantıları çiz — batch halinde
      ctx.lineWidth = 0.5

      for (let i = 0; i < len; i++) {
        const p1 = pArr[i]

        // Parçacık-parçacık bağlantıları
        for (let j = i + 1; j < len; j++) {
          const p2 = pArr[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distSq = dx * dx + dy * dy

          if (distSq < maxDistanceSq) {
            const alpha = 0.15 * (1 - distSq / maxDistanceSq)
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }

        // Fare bağlantısı
        const dxM = p1.x - mouseX
        const dyM = p1.y - mouseY
        const distMSq = dxM * dxM + dyM * dyM

        if (distMSq < maxDistanceSq) {
          const alpha = 0.3 * (1 - distMSq / maxDistanceSq)
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`
          ctx.beginPath()
          ctx.moveTo(p1.x, p1.y)
          ctx.lineTo(mouseX, mouseY)
          ctx.stroke()
        }
      }

      // Noktaları çiz
      for (let i = 0; i < len; i++) {
        const p = pArr[i]

        // Parlak glow efekti
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2)
        gradient.addColorStop(0, "rgba(255,255,255,0.8)")
        gradient.addColorStop(1, "rgba(255,255,255,0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2)
        ctx.fill()

        // Merkez nokta
        ctx.fillStyle = "rgba(255,255,255,1)"
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()

        // Pozisyon güncelle
        p.x += p.speedX
        p.y += p.speedY

        // Sınır kontrolü (wrap-around)
        if (p.x > w) p.x = 0
        else if (p.x < 0) p.x = w
        if (p.y > h) p.y = 0
        else if (p.y < 0) p.y = h
      }

      animationFrameId.current = requestAnimationFrame(drawParticles)
    }

    // Passive event listener ile daha iyi performans
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current.x = e.clientX
      mousePosition.current.y = e.clientY
    }

    // Sekme görünürlük API'si — gizli sekmede animasyonu durdur
    const handleVisibilityChange = () => {
      isVisible.current = !document.hidden
    }

    window.addEventListener("resize", resizeCanvas, { passive: true })
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("visibilitychange", handleVisibilityChange)

    // Init
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    ctx.scale(dpr, dpr)
    initParticles(window.innerWidth, window.innerHeight)
    drawParticles()

    return () => {
      clearTimeout(resizeTimeout)
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [initParticles])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 h-full w-full"
      aria-hidden="true"
      role="presentation"
    />
  )
}
