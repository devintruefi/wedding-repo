"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function Footer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const weddingDate = new Date("2026-06-25T00:00:00")
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = weddingDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image src="/images/footer-mountain.png" alt="" fill className="object-cover" priority={false} />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content - added relative and z-10 to appear above background */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-10">
        {/* Names */}
        <div className="space-y-4">
          <p className="font-script text-5xl text-white">Poonam & Devin</p>
          <div className="w-16 h-px bg-white/30 mx-auto" />
        </div>

        {/* Countdown */}
        <div className="flex justify-center gap-8 md:gap-12">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="text-center">
              <div className="text-3xl md:text-4xl font-light tabular-nums text-white">{value}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">{unit}</div>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="space-y-2 text-sm text-white/60">
          <p>June 25–28, 2026</p>
          <p>Big Sky, Montana</p>
        </div>
      </div>
    </footer>
  )
}
