"use client"

import { Shirt, Sun, Snowflake, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function DressCodeSection() {
  const dressCodeEvents = [
    {
      event: "Welcome Night",
      date: "Thursday, June 25",
      code: "Elevated Cozy",
      description: "Think stylish but comfortable - nice jeans with a beautiful top, or a casual dress with layers.",
      temp: "Evening: 50-60°F",
      icon: <Sun className="w-6 h-6" />,
      examples: ["Cashmere sweater with dark jeans", "Midi dress with denim jacket", "Nice blouse with trousers"],
    },
    {
      event: "Montana Adventures",
      date: "Friday, June 26",
      code: "Adventure Ready",
      description: "Comfortable clothes for outdoor activities - hiking boots, layers, and weather-appropriate gear.",
      temp: "Day: 70-80°F",
      icon: <Shirt className="w-6 h-6" />,
      examples: ["Hiking boots and athletic wear", "Comfortable layers", "Sun hat and sunglasses"],
    },
    {
      event: "Wedding Ceremony & Reception",
      date: "Saturday, June 27",
      code: "Formal",
      description:
        "Your most elegant attire! Think cocktail dresses, suits, or formal wear suitable for a mountain setting.",
      temp: "Evening: 50-65°F",
      icon: <Sparkles className="w-6 h-6" />,
      examples: ["Cocktail dress with wrap", "Suit with tie", "Formal dress with jacket"],
    },
    {
      event: "Farewell Brunch",
      date: "Sunday, June 28",
      code: "Casual Chic",
      description: "Relaxed but polished - sundresses, nice pants with blouses, or smart casual attire.",
      temp: "Morning: 60-75°F",
      icon: <Snowflake className="w-6 h-6" />,
      examples: ["Sundress with cardigan", "Nice pants with blouse", "Casual dress with sneakers"],
    },
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-script text-4xl md:text-5xl mb-4 text-dark-maroon">What to Wear</h2>
          <div className="w-16 h-px bg-gray-300 dark:bg-gray-600 mx-auto mb-6" />
          <p className="font-serif text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Montana weather can be unpredictable, so we've put together a guide to help you pack and dress perfectly for
            each event.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {dressCodeEvents.map((item, index) => (
            <Card
              key={index}
              className="border border-gray-200 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-800"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-3">
                    <div className="text-gray-600 dark:text-gray-400">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-script text-2xl md:text-3xl text-dark-maroon mb-2">{item.event}</h3>
                    <p className="font-serif text-sm text-gray-600 dark:text-gray-400 mb-1">{item.date}</p>
                    <p className="font-serif text-sm text-gray-600 dark:text-gray-400">{item.temp}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="inline-block bg-dark-maroon text-white px-4 py-2 rounded-full font-serif text-sm font-medium mb-4">
                    {item.code}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-serif leading-relaxed mb-4">{item.description}</p>
                </div>

                <div>
                  <h4 className="font-serif font-semibold text-gray-800 dark:text-gray-200 mb-3">Examples:</h4>
                  <ul className="space-y-2">
                    {item.examples.map((example, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full flex-shrink-0" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Tips */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <h3 className="font-script text-3xl text-dark-maroon mb-6 text-center">Montana Packing Tips</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Snowflake className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </div>
              <h4 className="font-serif font-semibold text-gray-800 dark:text-gray-200 mb-2">Layer Up</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Mountain weather changes quickly. Bring layers you can add or remove throughout the day.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Sun className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </div>
              <h4 className="font-serif font-semibold text-gray-800 dark:text-gray-200 mb-2">Sun Protection</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                High altitude means stronger UV rays. Don't forget sunglasses, sunscreen, and a hat.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shirt className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </div>
              <h4 className="font-serif font-semibold text-gray-800 dark:text-gray-200 mb-2">Comfortable Shoes</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Bring comfortable walking shoes for adventures and dress shoes that you can walk in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
