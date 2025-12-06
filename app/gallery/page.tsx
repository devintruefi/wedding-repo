"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const images = [
    { src: "/images/save-the-date-strip.png", alt: "Save the date" },
    { src: "/images/photobooth-strip-1.png", alt: "Photobooth memories" },
    { src: "/images/photobooth-grid.png", alt: "Photobooth grid" },
    { src: "/images/booth1.jpg", alt: "Booth photo" },
  ]

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1)
    }
  }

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
            Our Moments
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-7xl md:text-9xl text-foreground mb-8"
          >
            Gallery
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
            Memories captured together
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid - Polaroid Style */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                onClick={() => setSelectedImage(index)}
                className="cursor-pointer"
              >
                {/* Polaroid Frame */}
                <div className="bg-card border border-border p-3 pb-12 shadow-md hover:shadow-xl transition-shadow">
                  <div className="aspect-square relative overflow-hidden">
                    <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                  </div>
                  <p className="font-script text-xs text-muted-foreground text-center mt-3 absolute bottom-3 left-0 right-0">
                    {image.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Element */}
      <div className="pb-20 flex justify-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-foreground/20" />
          <div className="w-2 h-2 rotate-45 border border-foreground/20" />
          <div className="w-12 h-px bg-foreground/20" />
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white hover:opacity-70 transition-opacity z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity w-12 h-12 border border-white/30 rounded-full flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity w-12 h-12 border border-white/30 rounded-full flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl max-h-[80vh] w-full h-full m-6"
            >
              <Image
                src={images[selectedImage].src || "/placeholder.svg"}
                alt={images[selectedImage].alt}
                fill
                className="object-contain"
              />
            </motion.div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-white/70 text-sm tracking-wider">
              {selectedImage + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
