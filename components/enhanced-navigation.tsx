"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User, LogOut } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { AuthModal } from "./auth-modal"
import { useAuth } from "./auth-provider"
import { Button } from "@/components/ui/button"

export default function EnhancedNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleMenuToggle = () => {
    setIsAnimating(true)
    setIsOpen(!isOpen)
    setTimeout(() => setIsAnimating(false), 300)
  }

  const navItems = [
    { href: "/", label: "HOME" },
    { href: "/schedule", label: "SCHEDULE" },
    { href: "/travel", label: "TRAVEL" },
    { href: "/what-to-wear", label: "WHAT TO WEAR" },
    { href: "/rsvp", label: "RSVP" },
    { href: "/faq", label: "FAQ" },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
        <div
          className={`w-full px-6 transition-all duration-500 sm:px-4 ${
            scrolled
              ? "bg-background/98 backdrop-blur-xl shadow-xl border-b border-border/50"
              : "bg-background/95 backdrop-blur-lg shadow-lg border-b border-border/30"
          }`}
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center py-3 sm:py-2">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center">
              <Link href="/" className="font-script text-xl text-dark-maroon touch-feedback sm:text-lg">
                P & D
              </Link>
            </div>

            {/* Centered Navigation - Desktop only */}
            <div className="hidden lg:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-12">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link font-serif text-sm font-medium tracking-[0.15em] uppercase transition-all duration-300 hover:text-dark-maroon relative group touch-feedback ${
                      pathname === item.href ? "text-dark-maroon" : "text-foreground/70"
                    }`}
                  >
                    {item.label}
                    <div
                      className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-dark-maroon transition-all duration-300 group-hover:w-full ${pathname === item.href ? "w-full" : ""}`}
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 sm:gap-2">
              {user ? (
                <div className="flex items-center gap-2 sm:gap-1">
                  <div className="hidden md:flex items-center gap-2 px-2 py-1 bg-muted rounded-full mobile-card sm:px-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-muted-foreground font-serif">
                      {user.user_metadata?.full_name?.split(" ")[0] ||
                        user.email?.split("@")[0]?.split(".")[0] ||
                        "User"}
                    </span>
                  </div>
                  <Button
                    onClick={signOut}
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-dark-maroon hover:bg-muted transition-all duration-300 rounded-full min-w-[40px] min-h-[40px] p-2 mobile-button touch-ripple touch-feedback"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowAuthModal(true)}
                  variant="ghost"
                  className="text-dark-maroon hover:text-primary-foreground hover:bg-dark-maroon border border-dark-maroon/30 hover:border-dark-maroon px-3 py-1.5 rounded-lg transition-all duration-300 text-xs font-serif h-8 font-medium tracking-wide touch-feedback sm:px-2 sm:py-1 sm:h-7 sm:text-xs"
                >
                  <User className="w-3 h-3 mr-1.5 sm:w-3 sm:h-3 sm:mr-1" />
                  Sign In
                </Button>
              )}

              {/* Desktop Theme Toggle */}
              <div className="hidden lg:block">
                <ThemeToggle />
              </div>

              {/* Mobile Menu Button with Theme Toggle */}
              <div className="lg:hidden flex items-center gap-2">
                <ThemeToggle />
                <button
                  onClick={handleMenuToggle}
                  disabled={isAnimating}
                  className="p-2 hover:bg-muted rounded-full transition-all duration-300 min-w-[40px] min-h-[40px] flex items-center justify-center mobile-button touch-ripple touch-feedback"
                >
                  <div className="relative w-5 h-5">
                    <Menu
                      className={`absolute inset-0 w-5 h-5 text-foreground transition-all duration-300 ${
                        isOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
                      }`}
                    />
                    <X
                      className={`absolute inset-0 w-5 h-5 text-foreground transition-all duration-300 ${
                        isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="max-w-7xl mx-auto mt-4 pb-6 border-t border-border/50 sm:pb-4">
              <div className="flex flex-col space-y-1 pt-6 sm:pt-4">
                {navItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false)
                      setIsAnimating(true)
                      setTimeout(() => setIsAnimating(false), 300)
                    }}
                    className={`font-serif text-base font-medium tracking-wide uppercase transition-all duration-300 hover:text-dark-maroon hover:bg-muted relative group py-3 px-4 rounded-lg min-h-[48px] flex items-center mobile-card touch-feedback slide-in-left stagger-${
                      index + 1
                    } sm:text-sm sm:py-2 sm:min-h-[44px] ${
                      pathname === item.href ? "text-dark-maroon bg-muted" : "text-foreground/70"
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.label}
                    <div
                      className={`absolute bottom-2 left-4 w-0 h-0.5 bg-dark-maroon transition-all duration-300 group-hover:w-8 ${pathname === item.href ? "w-8" : ""}`}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
