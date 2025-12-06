"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import Image from "next/image"

interface EnvelopeIntroProps {
  onComplete: () => void
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const [phase, setPhase] = useState<"hidden" | "appearing" | "floating" | "fading">("hidden")
  const onCompleteRef = useRef(onComplete)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const executeAnimation = useCallback(() => {
    const sequence = [
      { phase: "appearing" as const, duration: 1200 },
      { phase: "floating" as const, duration: 2000 },
      { phase: "fading" as const, duration: 800 },
    ]

    let currentStep = 0

    const nextPhase = () => {
      if (currentStep < sequence.length) {
        const { phase: nextPhaseValue, duration } = sequence[currentStep]
        setPhase(nextPhaseValue)
        currentStep++

        if (nextPhaseValue === "fading") {
          timeoutRef.current = setTimeout(() => {
            onCompleteRef.current()
          }, duration)
        } else {
          timeoutRef.current = setTimeout(() => nextPhase(), duration)
        }
      }
    }

    nextPhase()
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      onCompleteRef.current()
      return
    }

    executeAnimation()

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [executeAnimation])

  if (phase === "hidden") {
    return null
  }

  if (phase === "fading") {
    return <div className="fixed inset-0 z-50 bg-white opacity-0 transition-opacity duration-800 pointer-events-none" />
  }

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      <div
        className={`relative transition-all duration-1200 ease-out ${
          phase === "appearing" ? "animate-strip-appear" : phase === "floating" ? "animate-strip-float" : ""
        }`}
      >
        <Image
          src="/images/photobooth-strip-devin-poonam.png"
          alt="Devin & Poonam"
          width={280}
          height={840}
          className="shadow-2xl rounded-lg"
          priority
        />

        <div className="absolute inset-0 rounded-lg shadow-xl opacity-20 bg-gradient-to-t from-black/10 to-transparent" />
      </div>
    </div>
  )
}
