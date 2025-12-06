import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato, Great_Vibes } from "next/font/google"
import "./globals.css"
import EnhancedNavigation from "@/components/enhanced-navigation"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/components/auth-provider"
import { WeddingAssistant } from "@/components/wedding-assistant"

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
  weight: "400",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700"],
})

export const metadata: Metadata = {
  title: "Poonam & Devin | June 25-28, 2026 | Big Sky, Montana",
  description:
    "Join us for four days of celebration, love, and luxury mountain vibes at One & Only Moonlight Basin. An elegant wedding celebration in the heart of Montana.",
  keywords: "wedding, Montana, Big Sky, Poonam, Devin, celebration, luxury, mountain wedding, elegant",
  openGraph: {
    title: "Poonam & Devin's Wedding",
    description: "Four days of celebration in Big Sky, Montana",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${greatVibes.variable} ${playfair.variable} ${lato.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased overflow-x-hidden transition-colors duration-300">
        <ThemeProvider defaultTheme="light" storageKey="wedding-theme">
          <AuthProvider>
            <EnhancedNavigation />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WeddingAssistant />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
