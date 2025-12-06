import PhotoBoothStrip from "@/components/PhotoBoothStrip"

export default function PhotoboothPage() {
  // Replace placeholder with my photos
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
    { src: "/images/booth10.jpg", alt: "Another fun moment" },
    { src: "/images/booth11.jpg", alt: "Poonam showing her engagement ring" },
    { src: "/images/booth12.jpg", alt: "Playful hands up moment" },
    { src: "/images/booth13.jpg", alt: "Romantic forehead kiss" },
    { src: "/images/booth14.jpg", alt: "Sweet cheek kiss" },
    { src: "/images/booth15.jpg", alt: "Happy couple smiling" },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="py-20 text-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl mb-8 tracking-wide">Photobooth</h1>
          <div className="w-32 h-px bg-black dark:bg-white mx-auto mb-8"></div>
          <p className="font-serif text-xl md:text-2xl italic text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Our favorite candid moments captured in classic black and white
          </p>
        </div>
      </section>

      {/* Photobooth Strips */}
      <main className="py-10 space-y-8">
        <PhotoBoothStrip images={photos} heightPx={240} gapPx={12} durationSec={40} />
        <PhotoBoothStrip images={photos} heightPx={220} gapPx={10} durationSec={34} reverse />
      </main>

      {/* Bottom Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-script text-4xl mb-8">Our Journey in Pictures</h2>
          <p className="font-serif text-lg text-gray-700 dark:text-gray-300">
            From silly moments to sweet embraces, these photos capture the joy and love we share every day.
          </p>
        </div>
      </section>
    </div>
  )
}
