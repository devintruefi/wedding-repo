"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import Image from "next/image"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "How do I get there?",
      answer:
        "Guests should fly into Bozeman Yellowstone International Airport (BZN), about a 1.5-hour drive to Big Sky. Options include arranged transportation or rental cars.",
    },
    {
      question: "Where should I stay?",
      answer: "Please see our Accommodations page for details on booking through Overseas Network.",
    },
    {
      question: "What is the dress code?",
      answer:
        "Please see our Dress Code page for detailed information on attire for each event. Saturday is Black Tie, All Black.",
    },
    {
      question: "Are children invited?",
      answer: "This will be an adults-only celebration.",
    },
    {
      question: "What will the weather be like?",
      answer:
        "Mountain evenings can be cool. Warm layers recommended. June days are typically 70-80°F with nights around 50°F.",
    },
    {
      question: "What about altitude?",
      answer: "Big Sky sits at 7,500 feet. Some guests may feel the elevation. Stay hydrated and take it slow.",
    },
    {
      question: "What wellness services are available?",
      answer: "The One&Only spa offers a range of treatments. Appointments can be booked directly with the hotel.",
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
            Questions & Answers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-7xl md:text-9xl text-foreground mb-8"
          >
            FAQ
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
            Everything you need to know
          </motion.p>
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {/* Left Column - Decorative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="hidden md:flex flex-col items-center justify-start pt-8"
            >
              <div className="w-24 relative mb-8">
                <Image
                  src="/images/photobooth-strip-1.png"
                  alt="Photo memories"
                  width={96}
                  height={288}
                  className="w-full h-auto opacity-70"
                />
              </div>
              <div className="w-px h-32 bg-gradient-to-b from-foreground/20 to-transparent" />
            </motion.div>

            {/* Right Column - FAQ Accordion */}
            <div className="md:col-span-2">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full py-6 md:py-8 flex items-center justify-between text-left hover:opacity-70 transition-opacity group"
                  >
                    <span className="font-serif text-base md:text-lg pr-8">{faq.question}</span>
                    <span className="w-8 h-8 border border-border rounded-full flex items-center justify-center group-hover:border-foreground transition-colors flex-shrink-0">
                      {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 font-serif text-muted-foreground text-sm md:text-base leading-relaxed pl-0 md:pl-4 border-l-0 md:border-l-2 border-[#B22222]/30 ml-0 md:ml-2">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-24 px-6 bg-muted/30 border-y border-border">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-script text-4xl md:text-5xl mb-6"
          >
            Still Have Questions?
          </motion.h2>
          <p className="font-serif text-muted-foreground mb-10 italic">
            We're here to help make your Montana experience perfect.
          </p>
          <a
            href="mailto:poonamanddevin2026@gmail.com"
            className="inline-block border border-foreground px-10 py-4 font-serif text-sm tracking-[0.1em] uppercase hover:bg-foreground hover:text-background transition-colors"
          >
            Email Us
          </a>
        </div>
      </section>

      {/* Bottom Decoration */}
      <div className="py-16 flex justify-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-foreground/20" />
          <div className="w-2 h-2 rotate-45 border border-foreground/20" />
          <div className="w-12 h-px bg-foreground/20" />
        </div>
      </div>
    </div>
  )
}
