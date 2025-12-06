"use client"

import type React from "react"

import Image from "next/image"
import { useEffect, useState } from "react"

type Props = {
  images: { src: string; alt?: string }[]
  heightPx?: number
  gapPx?: number
  durationSec?: number
  reverse?: boolean
}

export default function PhotoBoothStrip({ images, heightPx, gapPx = 12, durationSec = 40, reverse = false }: Props) {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images]

  const stripStyle = {
    "--h": heightPx ? `${heightPx}px` : "240px",
    "--gap": `${gapPx}px`,
    "--dur": `${durationSec}s`,
  } as React.CSSProperties

  return (
    <>
      <style jsx global>{`
        @keyframes boothScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div
        className="w-full overflow-hidden bg-white dark:bg-gray-900"
        aria-label="Photobooth film strip"
        style={{ height: heightPx || 240 }}
      >
        <div
          className="flex items-center will-change-transform hover:[animation-play-state:paused]"
          style={{
            gap: gapPx,
            height: "100%",
            animation: reducedMotion ? "none" : `boothScroll ${durationSec}s linear infinite`,
            animationDirection: reverse ? "reverse" : "normal",
            ...(reducedMotion && { overflowX: "auto", scrollBehavior: "smooth" }),
          }}
        >
          {duplicatedImages.map((image, index) => (
            <div key={`${image.src}-${index}`} className="shrink-0 h-full bg-white border-4 border-black shadow-lg">
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt || `Photobooth photo ${(index % images.length) + 1}`}
                height={heightPx || 240}
                width={Math.round((heightPx || 240) * 0.78)}
                className="h-full w-auto object-cover block border-2 border-gray-800"
                priority={index < 4}
                sizes="(max-width: 640px) 120px, 187px"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
