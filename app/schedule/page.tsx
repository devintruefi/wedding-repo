"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function SchedulePage() {
  const events = [
    {
      day: "Thursday",
      date: "June 25",
      title: "Welcome Day",
      description: "Arriving in Bozeman",
      details: [
        {
          title: "Option 1: Welcome Meet-Up + Rodeo",
          items: [
            "Meet at a bar in Bozeman for drinks",
            "Group transportation to Big Sky after the rodeo",
            "Luggage delivered directly to the hotel",
          ],
        },
        {
          title: "Option 2: Settle In at the One&Only",
          items: ["Enjoy the pool, spa, and amenities", "Book spa and activities directly with the hotel"],
        },
      ],
    },
    {
      day: "Friday",
      date: "June 26",
      title: "Adventure & Celebration",
      description: "Morning Activities & Americana Fête",
      details: [
        {
          title: "Morning",
          items: ["Optional guided hiking, fly fishing, mountain biking, yoga", "Breakfast from 8:00–11:00 AM"],
        },
        {
          title: "Americana Fête (1:00–5:00 PM)",
          items: ["Casual celebration with music, games, and summer fun", "Evening open for personal dinner plans"],
        },
      ],
    },
    {
      day: "Saturday",
      date: "June 27",
      title: "Ceremony & Reception",
      description: "The Main Event",
      highlight: "Black Tie, All Black",
      details: [
        {
          title: "Attire",
          items: ["Black Tie, All Black", "Formal gowns and tuxedos encouraged"],
        },
      ],
    },
    {
      day: "Sunday",
      date: "June 28",
      title: "Rise & Shine",
      description: "Farewell breakfast and departures",
      details: [],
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
            June 25–28, 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-7xl md:text-9xl text-foreground mb-8"
          >
            Schedule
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
            Four days of celebration in Big Sky, Montana
          </motion.p>
        </div>
      </section>

      {/* Photobooth Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center py-8 md:py-12"
      >
        <div className="w-20 md:w-28 relative">
          <Image
            src="/images/photobooth-strip-1.png"
            alt="Photo memories"
            width={112}
            height={336}
            className="w-full h-auto opacity-80"
          />
        </div>
      </motion.div>

      {/* Timeline */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.day}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-16 md:mb-24 last:mb-0"
            >
              {/* Decorative Line */}
              {index !== events.length - 1 && (
                <div className="absolute left-1/2 top-full w-px h-16 md:h-24 bg-gradient-to-b from-foreground/20 to-transparent -translate-x-1/2" />
              )}

              {/* Content Card */}
              <div className="text-center">
                {/* Date Badge */}
                <div className="inline-flex items-center gap-4 mb-6">
                  <span className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground">
                    {event.day}
                  </span>
                  <span className="w-1 h-1 bg-foreground/40 rounded-full" />
                  <span className="font-serif text-xs tracking-wider text-muted-foreground">{event.date}</span>
                </div>

                {/* Event Title */}
                <h2 className="font-script text-5xl md:text-6xl mb-4">{event.title}</h2>
                <p className="font-serif text-muted-foreground italic mb-8">{event.description}</p>

                {/* Highlight Badge */}
                {event.highlight && (
                  <div className="inline-block border border-foreground px-6 py-3 mb-8">
                    <span className="font-serif text-sm tracking-[0.2em] uppercase">{event.highlight}</span>
                  </div>
                )}

                {/* Details */}
                {event.details.length > 0 && (
                  <div className="max-w-xl mx-auto space-y-6 mt-8">
                    {event.details.map((detail, idx) => (
                      <div key={idx} className="border border-border/50 p-6 md:p-8 bg-muted/20">
                        <h3 className="font-serif text-sm tracking-[0.2em] uppercase text-foreground mb-4">
                          {detail.title}
                        </h3>
                        <ul className="space-y-3">
                          {detail.items.map((item, i) => (
                            <li key={i} className="text-muted-foreground text-sm flex items-start justify-center gap-3">
                              <span className="w-1.5 h-1.5 bg-[#B22222] rounded-full mt-1.5 flex-shrink-0" />
                              <span className="text-left">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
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
