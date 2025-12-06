"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Plane, Car, Mountain, Thermometer } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

export default function TravelPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 0.7])

  const tips = [
    {
      icon: <Mountain className="w-5 h-5" />,
      title: "Altitude",
      description: "Big Sky sits at 7,500 feet. Stay hydrated and take it easy your first day.",
    },
    {
      icon: <Thermometer className="w-5 h-5" />,
      title: "Weather",
      description: "June days are typically 70-80°F with cool nights around 50°F.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Parallax Hero */}
      <section ref={heroRef} className="relative h-[70vh] md:h-screen overflow-hidden">
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
          <Image
            src="/images/montana-mountain.png"
            alt="Lone Peak Mountain in Big Sky, Montana"
            fill
            className="object-cover object-top"
            priority
          />
        </motion.div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-xs md:text-sm tracking-[0.4em] uppercase text-white/70 mb-6"
          >
            Getting There
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-6xl md:text-8xl lg:text-9xl text-white mb-6 drop-shadow-2xl"
          >
            Travel
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 md:w-20 h-px bg-white/40" />
            <div className="w-2 h-2 rotate-45 border border-white/40" />
            <div className="w-12 md:w-20 h-px bg-white/40" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-base md:text-xl text-white/80 italic"
          >
            Your journey to the mountains of Montana
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-8 md:bottom-12"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2"
            >
              <motion.div className="w-1 h-2 bg-white/60 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content with Editorial Layout */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Two Column Layout */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20 md:mb-32">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] relative border border-border p-3 bg-card">
                <div className="relative w-full h-full overflow-hidden">
                  <Image src="/images/photobooth-strip-1.png" alt="Polaroid memories" fill className="object-cover" />
                </div>
              </div>
              <p className="font-serif text-xs text-muted-foreground italic text-center mt-4">
                Memories await in Montana
              </p>
            </motion.div>

            {/* Right Column - Flying In */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
                  <Plane className="w-5 h-5" />
                </div>
                <h2 className="font-script text-4xl">Flying In</h2>
              </div>
              <p className="font-serif text-muted-foreground leading-relaxed mb-6">
                Most guests will fly into{" "}
                <strong className="text-foreground">Bozeman Yellowstone International Airport (BZN)</strong>. From the
                airport, it's about a 1.5-hour drive to Big Sky and the One&Only.
              </p>
              <div className="w-16 h-px bg-foreground/20" />
            </motion.div>
          </div>

          {/* Full Width Section - Transportation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 md:mb-32"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
                <Car className="w-5 h-5" />
              </div>
            </div>
            <h2 className="font-script text-5xl md:text-6xl mb-6">Transportation</h2>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-px bg-foreground/20" />
              <div className="w-1.5 h-1.5 rotate-45 border border-foreground/20" />
              <div className="w-12 h-px bg-foreground/20" />
            </div>

            <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-8 mt-12">
              <div className="border border-border p-8 bg-card">
                <h3 className="font-serif text-sm tracking-[0.2em] uppercase mb-4">Thursday Arrivals</h3>
                <p className="font-serif text-muted-foreground text-sm leading-relaxed">
                  If you're joining us for the Thursday rodeo, your luggage will be delivered directly to the hotel, and
                  we'll arrange group transportation. Just show up and relax.
                </p>
              </div>
              <div className="border border-border p-8 bg-card">
                <h3 className="font-serif text-sm tracking-[0.2em] uppercase mb-4">Rental Car</h3>
                <p className="font-serif text-muted-foreground text-sm leading-relaxed">
                  If you prefer flexibility, you can rent a car at the airport and enjoy the scenic drive up to Big Sky.
                  Parking is available at the hotel.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Montana Tips Section */}
      <section className="py-20 md:py-32 px-6 bg-muted/30 border-y border-border">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4"
          >
            Good to Know
          </motion.p>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-script text-5xl md:text-6xl mb-12"
          >
            Montana Tips
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            {tips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full border border-border bg-background flex items-center justify-center mx-auto mb-6">
                  {tip.icon}
                </div>
                <h3 className="font-serif text-lg tracking-wide mb-3">{tip.title}</h3>
                <p className="font-serif text-muted-foreground text-sm leading-relaxed">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Decoration */}
      <div className="py-16 flex justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-16 relative"
        >
          <Image
            src="/images/save-the-date-strip.png"
            alt=""
            width={64}
            height={192}
            className="w-full h-auto opacity-60"
          />
        </motion.div>
      </div>
    </div>
  )
}
