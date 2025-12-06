"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Heart, Sparkles, Star } from "lucide-react"

export function FloatingElements() {
  const [elements, setElements] = useState<
    Array<{ id: number; x: number; y: number; delay: number; icon: React.ReactNode }>
  >([])

  useEffect(() => {
    const icons = [
      <Heart key="heart" className="w-4 h-4" />,
      <Sparkles key="sparkles" className="w-4 h-4" />,
      <Star key="star" className="w-4 h-4" />,
    ]

    const newElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      icon: icons[Math.floor(Math.random() * icons.length)],
    }))

    setElements(newElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute text-dark-maroon/20 dark:text-dark-maroon/30"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            animationDelay: `${element.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
          }}
        >
          {element.icon}
        </div>
      ))}
    </div>
  )
}
