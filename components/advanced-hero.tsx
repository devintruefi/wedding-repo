"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import PhotoBoothStrip from "./PhotoBoothStrip"

export function AdvancedHero() {
  const [scrollY, setScrollY] = useState(0)
  const [windowHeight, setWindowHeight] = useState(0)
  const [windowWidth, setWindowWidth] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    setWindowHeight(window.innerHeight)
    setWindowWidth(window.innerWidth)
    const handleResize = () => {
      setWindowHeight(window.innerHeight)
      setWindowWidth(window.innerWidth)
    }
    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const photos = [
    { src: "/images/booth1.jpg", alt: "Poonam and Devin making peace signs" },
    { src: "/images/booth2.jpg", alt: "Sweet couple moment" },
    { src: "/images/booth3.jpg", alt: "Engagement ring close-up" },
    { src: "/images/booth4.jpg", alt: "Playful couple photo" },
    { src: "/images/booth5.jpg", alt: "Fun photobooth moment" },
    { src: "/images/booth6.jpg", alt: "Loving embrace" },
    { src: "/images/booth7.jpg", alt: "Happy couple photo" },
    { src: "/images/booth8.jpg", alt: "Silly faces together" },
    { src: "/images/booth9.jpg", alt: "Showing off the ring" },
    { src: "/images/booth11.jpg", alt: "Poonam showing her engagement ring" },
    { src: "/images/booth12.jpg", alt: "Playful hands up moment" },
    { src: "/images/booth13.jpg", alt: "Romantic forehead kiss" },
    { src: "/images/booth14.jpg", alt: "Sweet cheek kiss" },
    { src: "/images/booth15.jpg", alt: "Happy couple smiling" },
  ]

  const parallaxOffset = scrollY * 0.5
  const isMobile = windowWidth > 0 && windowWidth < 768
  const stripHeight = Math.round(windowHeight * (isMobile ? 0.3 : 0.6))

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20"
    >
      {/* Background scrolling photobooth strip */}
      <div
        className="absolute inset-0 w-full h-full flex items-center justify-center"
        style={{
          transform: `translateY(${parallaxOffset}px)`,
        }}
      >
        <PhotoBoothStrip images={photos} heightPx={stripHeight} gapPx={8} durationSec={45} />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 sm:px-4">
        <div className="space-y-6">
          {/* Names in red cursive */}
          <h1 className="font-script text-dark-maroon text-6xl md:text-7xl lg:text-8xl leading-tight tracking-wide drop-shadow-lg">
            Poonam & Devin
          </h1>

          {/* "We're getting married!" in red */}
          <p className="font-script text-dark-maroon text-3xl md:text-4xl lg:text-5xl tracking-wide drop-shadow-md">
            We're getting married!
          </p>

          {/* White text content */}
          <div className="pt-6 space-y-4">
            <p className="font-sans text-white text-lg md:text-xl leading-relaxed drop-shadow-md">
              We are delighted to welcome you to our wedding website.
            </p>
            <p className="font-sans text-white text-lg md:text-xl leading-relaxed drop-shadow-md">
              Here, you'll find all the essential details for our wedding weekend.
            </p>
            <p className="font-sans text-white text-lg md:text-xl leading-relaxed drop-shadow-md">
              We kindly request your RSVP by <span className="font-semibold">April 1st, 2026</span>.
            </p>
          </div>

          {/* Elegant RSVP button */}
          <div className="pt-8">
            <Link
              href="/rsvp"
              className="inline-block px-10 py-4 bg-transparent border-2 border-white text-white font-serif text-lg tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
            >
              RSVP
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-secondary dark:bg-secondary z-50">
        <div
          className="h-full bg-dark-maroon transition-all duration-300"
          style={{ width: `${Math.min((scrollY / (heroRef.current?.offsetHeight || 1000)) * 100, 100)}%` }}
        />
      </div>
    </section>
  )
}
