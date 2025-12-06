"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Check, Loader2, Lock } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/components/auth-provider"
import { createClient } from "@/lib/supabase/client"
import { AuthModal } from "@/components/auth-modal"

export default function RSVPPage() {
  const { user, loading: authLoading } = useAuth()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [formData, setFormData] = useState({
    guestNames: "",
    events: [] as string[],
    dietaryRestrictions: "",
    message: "",
  })
  const supabase = createClient()

  const events = [
    { id: "thursday", name: "Thursday Welcome Day" },
    { id: "friday-morning", name: "Friday Morning Activities" },
    { id: "friday-fete", name: "Friday Americana Fête" },
    { id: "saturday", name: "Saturday Ceremony & Reception" },
    { id: "sunday", name: "Sunday Farewell Breakfast" },
  ]

  useEffect(() => {
    if (user) {
      if (user.user_metadata?.full_name) {
        setFormData((prev) => ({
          ...prev,
          guestNames: prev.guestNames || user.user_metadata.full_name || "",
        }))
      }

      const fetchRSVP = async () => {
        const { data } = await supabase.from("rsvps").select("*").eq("user_id", user.id).single()
        if (data) {
          setFormData({
            guestNames: data.plus_one_name || "",
            events: data.events || [],
            dietaryRestrictions: data.dietary_restrictions || "",
            message: data.message || "",
          })
          setIsSubmitted(true)
        }
      }
      fetchRSVP()
    }
  }, [user, supabase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      setShowAuthModal(true)
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("rsvps").upsert(
        {
          user_id: user.id,
          attending: "yes",
          events: formData.events,
          plus_one_name: formData.guestNames,
          dietary_restrictions: formData.dietaryRestrictions,
          message: formData.message,
        },
        { onConflict: "user_id" },
      )
      if (error) throw error
      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting RSVP:", error)
      alert("There was an error submitting your RSVP. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleEvent = (eventName: string) => {
    setFormData((prev) => ({
      ...prev,
      events: prev.events.includes(eventName)
        ? prev.events.filter((e) => e !== eventName)
        : [...prev.events, eventName],
    }))
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 border-2 border-foreground rounded-full flex items-center justify-center mx-auto mb-10">
            <Check className="w-10 h-10" />
          </div>
          <h1 className="font-script text-6xl md:text-7xl mb-6">Thank You</h1>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-foreground/30" />
            <div className="w-2 h-2 rotate-45 border border-foreground/30" />
            <div className="w-12 h-px bg-foreground/30" />
          </div>
          <p className="font-serif text-muted-foreground mb-10 italic">
            We can't wait to celebrate with you in Montana.
          </p>
          <div className="space-y-4">
            <p className="font-serif text-sm text-muted-foreground">June 25-28, 2026 · Big Sky, Montana</p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="font-serif text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Update RSVP
            </button>
          </div>
        </motion.div>
      </div>
    )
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
            Join Our Celebration
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-script text-7xl md:text-9xl text-foreground mb-8"
          >
            RSVP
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
            Please let us know which events you'll be attending
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-xl mx-auto">
          {!user ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-border p-12 md:p-16 text-center bg-card"
            >
              <Lock className="w-10 h-10 mx-auto mb-8 text-muted-foreground" />
              <h2 className="font-script text-3xl mb-4">Please Sign In</h2>
              <p className="font-serif text-muted-foreground text-sm mb-10 italic">
                Sign in to RSVP and manage your details.
              </p>
              <button
                onClick={() => setShowAuthModal(true)}
                className="border border-foreground px-10 py-4 font-serif text-sm tracking-[0.1em] uppercase hover:bg-foreground hover:text-background transition-colors"
              >
                Sign In
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-10"
            >
              {/* Guest Names */}
              <div>
                <label className="font-serif text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                  Guest Name(s) *
                </label>
                <Input
                  required
                  value={formData.guestNames}
                  onChange={(e) => setFormData({ ...formData, guestNames: e.target.value })}
                  className="border-border rounded-none h-14 font-serif focus:ring-0 focus:border-foreground bg-transparent"
                  placeholder="Your name(s)"
                />
              </div>

              {/* Events */}
              <div>
                <label className="font-serif text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                  Events Attending
                </label>
                <div className="space-y-3">
                  {events.map((event) => (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => toggleEvent(event.name)}
                      className={`w-full p-5 text-left font-serif text-sm border transition-colors ${
                        formData.events.includes(event.name)
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground bg-transparent"
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        {event.name}
                        {formData.events.includes(event.name) && <Check className="w-4 h-4" />}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div>
                <label className="font-serif text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                  Dietary Restrictions
                </label>
                <Textarea
                  value={formData.dietaryRestrictions}
                  onChange={(e) => setFormData({ ...formData, dietaryRestrictions: e.target.value })}
                  className="border-border rounded-none min-h-[120px] font-serif focus:ring-0 focus:border-foreground resize-none bg-transparent"
                  placeholder="Any allergies or dietary requirements"
                />
              </div>

              {/* Message */}
              <div>
                <label className="font-serif text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                  Message (Optional)
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-border rounded-none min-h-[140px] font-serif focus:ring-0 focus:border-foreground resize-none bg-transparent"
                  placeholder="Leave us a note"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-16 bg-foreground text-background rounded-none font-serif text-sm tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Submit RSVP"}
              </Button>
            </motion.form>
          )}
        </div>
      </section>

      {/* Bottom Decoration */}
      <div className="pb-16 flex justify-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="w-16">
          <Image
            src="/images/save-the-date-strip.png"
            alt=""
            width={64}
            height={192}
            className="w-full h-auto opacity-50"
          />
        </motion.div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  )
}
