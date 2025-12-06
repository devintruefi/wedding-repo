"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export default function WhatToWearPage() {
  const [activeEvent, setActiveEvent] = useState(0)

  const events = [
    {
      day: "Thursday",
      title: "Welcome Night",
      code: "Elevated Cozy",
      temp: "50-60°F",
      examples: ["Cashmere sweater with dark jeans", "Midi dress with a denim jacket", "Nice blouse with trousers"],
      tips: ["Layers are your friend", "Comfortable shoes for mingling", "Light jacket for when the sun goes down"],
    },
    {
      day: "Friday",
      title: "Montana Adventures",
      code: "Adventure Ready",
      temp: "70-80°F",
      examples: ["Hiking boots with moisture-wicking clothes", "Comfortable athletic wear", "Sun hat and sunglasses"],
      tips: [
        "Bring sunscreen—mountain sun is stronger",
        "Pack layers for changing weather",
        "Comfortable, broken-in shoes",
      ],
    },
    {
      day: "Saturday",
      title: "Ceremony & Reception",
      code: "Black Tie, All Black",
      temp: "50-65°F",
      examples: ["Formal black gown", "Black tuxedo", "Elegant black cocktail dress"],
      tips: ["Avoid stilettos for outdoor terrain", "Bring a wrap for the evening", "Block heels or wedges work best"],
    },
    {
      day: "Sunday",
      title: "Farewell Brunch",
      code: "Casual Chic",
      temp: "60-75°F",
      examples: ["Sundress with a cardigan", "Nice pants with a blouse", "Casual dress with sneakers"],
      tips: ["Morning mountain air can be crisp", "Comfortable shoes for walking", "Light layers you can adjust"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground mb-8"
          >
            Dress Code
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-7xl md:text-9xl mb-8"
          >
            What to Wear
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-16 md:w-24 h-px bg-foreground/30" />
            <div className="w-2 h-2 rotate-45 border border-foreground/30" />
            <div className="w-16 md:w-24 h-px bg-foreground/30" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-lg md:text-xl text-muted-foreground max-w-xl mx-auto italic"
          >
            Style guide for our Montana celebration
          </motion.p>
        </div>
      </section>

      {/* Photobooth Accent */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center py-6"
      >
        <div className="w-20 md:w-24 relative">
          <Image
            src="/images/photobooth-grid.png"
            alt="Photo memories"
            width={96}
            height={96}
            className="w-full h-auto opacity-70"
          />
        </div>
      </motion.div>

      {/* Day Selector */}
      <section className="py-8 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center gap-1 md:gap-3 overflow-x-auto pb-4">
            {events.map((event, index) => (
              <button
                key={event.day}
                onClick={() => setActiveEvent(index)}
                className={`px-2 md:px-6 py-2 md:py-3 text-xs md:text-sm font-serif tracking-wide whitespace-nowrap transition-all border ${
                  activeEvent === index
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground hover:border-foreground"
                }`}
              >
                {event.day}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="border border-border bg-card"
            >
              {/* Header */}
              <div className="text-center p-8 md:p-12 border-b border-border bg-muted/20">
                <p className="font-serif text-xs text-muted-foreground tracking-wider mb-3">
                  {events[activeEvent].temp}
                </p>
                <h2 className="font-script text-5xl md:text-6xl mb-6">{events[activeEvent].title}</h2>
                <div className="inline-block border border-foreground px-6 py-3">
                  <span className="font-serif text-sm tracking-[0.2em] uppercase">{events[activeEvent].code}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-12">
                  {/* Examples */}
                  <div>
                    <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 text-center md:text-left">
                      Outfit Ideas
                    </h3>
                    <ul className="space-y-4">
                      {events[activeEvent].examples.map((example, i) => (
                        <li key={i} className="flex items-start gap-4 text-sm">
                          <span className="w-2 h-2 bg-[#B22222] rounded-full mt-1.5 flex-shrink-0" />
                          <span className="font-serif">{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tips */}
                  <div>
                    <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 text-center md:text-left">
                      Pro Tips
                    </h3>
                    <ul className="space-y-4">
                      {events[activeEvent].tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-4 text-sm text-muted-foreground">
                          <span className="w-2 h-2 border border-muted-foreground rounded-full mt-1.5 flex-shrink-0" />
                          <span className="font-serif">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom Decoration */}
      <div className="pb-20 flex justify-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-foreground/20" />
          <div className="w-2 h-2 rotate-45 border border-foreground/20" />
          <div className="w-12 h-px bg-foreground/20" />
        </div>
      </div>
    </div>
  )
}
