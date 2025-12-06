"use client"

import Link from "next/link"
import { Calendar, Mail, Shirt, MapPin, Users, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function PremiumQuickNav() {
  const navItems = [
    {
      title: "The Weekend",
      description: "Four magical days in Montana",
      href: "/schedule",
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      title: "Join Us",
      description: "RSVP for our celebration",
      href: "/rsvp",
      icon: <Mail className="w-6 h-6" />,
    },
    {
      title: "Attire",
      description: "What to wear for our celebration",
      href: "/attire",
      icon: <Shirt className="w-6 h-6" />,
    },
    {
      title: "Travel & Stay",
      description: "Your guide to Montana",
      href: "/travel",
      icon: <MapPin className="w-6 h-6" />,
    },
    {
      title: "Questions",
      description: "Everything you need to know",
      href: "/faq",
      icon: <Users className="w-6 h-6" />,
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-black sm:py-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-4">
        <div>
          <div className="text-center mb-16 sm:mb-12">
            <h2 className="font-script text-4xl md:text-5xl mb-4 text-dark-maroon sm:text-3xl">Celebrate With Us</h2>
            <div className="w-16 h-px bg-gray-300 dark:bg-gray-600 mx-auto mb-6 sm:mb-4" />
            <p className="font-serif text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed sm:text-base">
              Four days of love, laughter, and unforgettable memories in the heart of Montana
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-4">
          {navItems.map((item, index) => (
            <div key={index}>
              <Link href={item.href} className="group block h-full">
                <Card className="border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-900 h-full mobile-card touch-feedback">
                  <CardContent className="p-8 text-center h-full flex flex-col justify-center sm:p-6">
                    <div className="text-gray-600 dark:text-gray-400 group-hover:text-dark-maroon transition-all duration-300 mb-6 sm:mb-4 transform group-hover:scale-110">
                      {item.icon}
                    </div>

                    <h3 className="font-script text-2xl md:text-3xl mb-4 text-gray-900 dark:text-gray-100 group-hover:text-dark-maroon transition-colors duration-300 sm:text-xl sm:mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 font-serif leading-relaxed mb-6 sm:text-sm sm:mb-4">
                      {item.description}
                    </p>

                    {/* Hover Arrow */}
                    <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <div className="flex items-center gap-2 text-dark-maroon font-serif text-sm">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
