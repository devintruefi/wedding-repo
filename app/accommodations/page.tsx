"use client"

import { motion } from "framer-motion"
import { Mail, Phone } from "lucide-react"
import Image from "next/image"

export default function AccommodationsPage() {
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
            Where to Stay
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-6xl md:text-8xl text-foreground mb-8"
          >
            Accommodations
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
            Your home away from home in Big Sky
          </motion.p>
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <div className="relative">
                {/* Polaroid Frame Effect */}
                <div className="bg-card border border-border p-4 pb-16 shadow-lg">
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <Image src="/images/photobooth-grid.png" alt="Montana memories" fill className="object-cover" />
                  </div>
                  <p className="font-script text-center text-muted-foreground text-lg mt-4 absolute bottom-4 left-0 right-0">
                    Big Sky, Montana
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="font-script text-4xl md:text-5xl mb-6 text-center md:text-left">
                One&Only Moonlight Basin
              </h2>
              <div className="w-16 h-px bg-foreground/20 mb-6 mx-auto md:mx-0" />
              <p className="font-serif text-muted-foreground leading-relaxed text-center md:text-left mb-8">
                All wedding events will be held at the One&Only Moonlight Basin, a luxury resort nestled in the heart of
                Montana's breathtaking mountains.
              </p>

              {/* Booking Info */}
              <div className="border border-border p-8 bg-card">
                <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 text-center">
                  Booking Your Room
                </h3>
                <p className="font-serif text-center text-muted-foreground text-sm mb-8">
                  Rooms for the weekend are being managed through Overseas Network.
                </p>

                <div className="w-full h-px bg-border mb-8" />

                <h4 className="font-script text-2xl text-center mb-8">Overseas Network</h4>

                <div className="space-y-4">
                  <a
                    href="mailto:contact@example.com"
                    className="flex items-center justify-center gap-4 py-4 border border-border hover:border-foreground transition-colors font-serif text-sm"
                  >
                    <Mail className="w-4 h-4" />
                    <span>[INSERT EMAIL]</span>
                  </a>
                  <a
                    href="tel:+1234567890"
                    className="flex items-center justify-center gap-4 py-4 border border-border hover:border-foreground transition-colors font-serif text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span>[INSERT PHONE]</span>
                  </a>
                </div>

                <p className="font-serif text-center text-muted-foreground text-xs mt-8 italic">
                  They will assist you with selecting your room and completing your reservation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photobooth Strip Divider */}
      <div className="py-12 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-24 md:w-28"
        >
          <Image
            src="/images/photobooth-strip-1.png"
            alt=""
            width={112}
            height={336}
            className="w-full h-auto opacity-70"
          />
        </motion.div>
      </div>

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
