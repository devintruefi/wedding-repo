"use client"

import type React from "react"

import { useEffect, useState } from "react"

export function useMobileAnimations() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-in-up")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return { isVisible }
}

export function MobileAnimationWrapper({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div
      className={`animate-on-scroll opacity-0 stagger-${Math.min(delay, 6)}`}
      style={{ animationDelay: `${delay * 0.1}s` }}
    >
      {children}
    </div>
  )
}
