"use client"
import { useState, useRef, useEffect } from "react"
import type React from "react"

import { MessageCircle, X, Send, ChevronDown, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

function formatMessage(text: string) {
  // Split by double newlines for paragraphs
  const paragraphs = text.split(/\n\n+/)

  return paragraphs.map((paragraph, pIndex) => {
    // Check if it's a bullet list
    if (paragraph.includes("\n•") || paragraph.startsWith("•")) {
      const items = paragraph.split("\n").filter((item) => item.trim())
      return (
        <ul key={pIndex} className="list-none space-y-1.5 my-2">
          {items.map((item, iIndex) => (
            <li key={iIndex} className="flex gap-2">
              {item.trim().startsWith("•") ? (
                <>
                  <span className="text-[#B22222] flex-shrink-0">•</span>
                  <span>{formatInlineText(item.replace("•", "").trim())}</span>
                </>
              ) : (
                <span>{formatInlineText(item)}</span>
              )}
            </li>
          ))}
        </ul>
      )
    }

    // Check if it's a numbered list
    if (/^\d+\.\s/.test(paragraph) || paragraph.includes("\n1.")) {
      const items = paragraph.split("\n").filter((item) => item.trim())
      return (
        <ol key={pIndex} className="list-none space-y-1.5 my-2">
          {items.map((item, iIndex) => {
            const match = item.match(/^(\d+)\.\s*(.*)/)
            if (match) {
              return (
                <li key={iIndex} className="flex gap-2">
                  <span className="text-[#B22222] font-medium flex-shrink-0">{match[1]}.</span>
                  <span>{formatInlineText(match[2])}</span>
                </li>
              )
            }
            return <li key={iIndex}>{formatInlineText(item)}</li>
          })}
        </ol>
      )
    }

    // Regular paragraph
    return (
      <p key={pIndex} className="my-2 first:mt-0 last:mb-0">
        {formatInlineText(paragraph)}
      </p>
    )
  })
}

// Format inline text (bold, etc.)
function formatInlineText(text: string) {
  // Handle **bold** text
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

const welcomeMessageContent =
  "Hello! How can I assist you today? Whether you have questions about the wedding details or need help planning your trip, I'm here to help!"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export function WeddingAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: welcomeMessageContent,
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      if (!response.ok) throw new Error("Failed to send message")

      const reader = response.body?.getReader()
      if (!reader) throw new Error("No reader available")

      const decoder = new TextDecoder()
      let assistantContent = ""

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
      }

      setMessages((prev) => [...prev, assistantMessage])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        assistantContent += chunk

        setMessages((prev) => prev.map((m) => (m.id === assistantMessage.id ? { ...m, content: assistantContent } : m)))
      }
    } catch (error) {
      console.error("Chat error:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I apologize, but I encountered an error. Please try again.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: welcomeMessageContent,
      },
    ])
    setInputValue("")
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Mobile fullscreen chat experience
  if (isMobile && isOpen) {
    return (
      <motion.div
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed inset-0 z-50 bg-background flex flex-col"
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/80 backdrop-blur-xl">
          <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="text-[#B22222] font-medium">
            <ChevronDown className="w-5 h-5 mr-1" />
            Close
          </Button>
          <div className="text-center">
            <h3 className="font-semibold text-foreground text-sm">The Wedding Wonderline</h3>
            <p className="text-xs text-muted-foreground">Ask me anything about the wedding</p>
          </div>
          <Button variant="ghost" size="sm" onClick={clearChat} className="text-muted-foreground hover:text-[#B22222]">
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${
                  message.role === "user"
                    ? "bg-[#B22222] text-white rounded-br-md"
                    : "bg-muted text-foreground rounded-bl-md"
                }`}
              >
                <div className="text-[15px] leading-relaxed">
                  {message.role === "assistant" ? formatMessage(message.content) : message.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <div
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Mobile Input */}
        <form
          onSubmit={handleSubmit}
          className="px-4 py-3 border-t border-border bg-background/80 backdrop-blur-xl safe-area-bottom"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Message"
              className="flex-1 bg-muted rounded-full px-4 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#B22222]/30"
              disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              size="icon"
              className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-10 h-10 flex-shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </motion.div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="fab"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="relative group"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-14 h-14 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 md:w-16 md:h-16"
            >
              <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
            </Button>

            {/* Tooltip - desktop only */}
            <div className="hidden md:block absolute bottom-full right-0 mb-3 bg-foreground text-background text-sm px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
              Ask The Wedding Wonderline
              <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-background rounded-2xl shadow-2xl w-[440px] h-[600px] flex flex-col border border-border overflow-hidden"
          >
            {/* Desktop Header */}
            <div className="bg-[#B22222] text-white p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-full p-3">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-script text-2xl" style={{ color: "#ffffff" }}>
                      The Wedding Wonderline
                    </h3>
                    <p className="text-sm text-white/90 mt-0.5">Ask me anything about the wedding. I know it all.</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    onClick={clearChat}
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                    title="Clear chat"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Desktop Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl ${
                      message.role === "user"
                        ? "bg-[#B22222] text-white rounded-br-sm"
                        : "bg-background text-foreground rounded-bl-sm border border-border shadow-sm"
                    }`}
                  >
                    <div className="text-sm leading-relaxed">
                      {message.role === "assistant" ? formatMessage(message.content) : message.content}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-background p-4 rounded-2xl rounded-bl-sm border border-border shadow-sm">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce"
                        style={{ animationDelay: "0.15s" }}
                      />
                      <div
                        className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce"
                        style={{ animationDelay: "0.3s" }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Desktop Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-background">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder="Ask about the wedding..."
                  className="flex-1 bg-muted rounded-full px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#B22222]/30 border border-border"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  size="icon"
                  className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-11 h-11 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
