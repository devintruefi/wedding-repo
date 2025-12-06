"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "HOME" },
    { href: "/schedule", label: "SCHEDULE" },
    { href: "/travel", label: "TRAVEL" },
    { href: "/gallery", label: "GALLERY" },
    { href: "/rsvp", label: "RSVP" },
    { href: "/faq", label: "FAQ" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-lg mx-4 mt-4 shadow-lg border border-white/20 dark:border-gray-800/20">
        <div className="flex justify-between items-center">
          <Link href="/" className="font-script text-4xl text-dark-maroon">
            P & D
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link font-serif text-sm font-medium tracking-widest uppercase transition-colors hover:text-dark-maroon ${
                  pathname === item.href ? "text-dark-maroon" : "text-black dark:text-white"
                }`}
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-sm font-medium tracking-widest uppercase transition-colors hover:text-dark-maroon ${
                    pathname === item.href ? "text-dark-maroon" : "text-black dark:text-white"
                  }`}
                >
                  {item.label.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
