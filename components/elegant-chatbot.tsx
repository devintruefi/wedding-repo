"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, User, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "./auth-provider"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

export function ElegantChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content:
        "Hello! I'm your personal wedding concierge. I can help you with travel, accommodations, schedule, dress codes, and any questions about Poonam & Devin's Montana celebration. How may I assist you?",
      role: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        role: "assistant",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm having trouble responding right now. Please try again in a moment.",
        role: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  if (!user) {
    return (
      <div className="fixed bottom-8 right-8 z-50 sm:bottom-6 sm:right-6">
        <div className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-16 h-16 shadow-xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 mobile-fab touch-feedback sm:w-14 sm:h-14">
          <MessageCircle className="w-8 h-8 sm:w-7 sm:h-7" />
        </div>
        <div className="absolute -top-12 right-0 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity sm:text-xs">
          Sign in to chat!
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 sm:bottom-6 sm:right-6">
      {!isOpen && (
        <div className="relative group">
          <Button
            onClick={handleToggle}
            className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-16 h-16 shadow-xl hover:scale-105 transition-all duration-300 mobile-fab touch-ripple touch-feedback sm:w-14 sm:h-14"
          >
            <MessageCircle className="w-8 h-8 sm:w-7 sm:h-7" />
          </Button>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-3 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none slide-in-up sm:text-xs sm:px-3 sm:py-1">
            Ask Me Anything About the Wedding
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
          </div>
        </div>
      )}

      {isOpen && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-80 h-96 flex flex-col border-2 border-gray-200 dark:border-gray-700 overflow-hidden slide-in-up mobile-card sm:w-72 sm:h-80">
          {/* Header */}
          <div className="bg-[#B22222] text-white p-4 sm:p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 sm:gap-2">
                <div className="bg-white/20 rounded-full p-2 mobile-pulse sm:p-1">
                  <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4" />
                </div>
                <div>
                  <h3 className="font-script text-xl sm:text-lg">Wedding Assistant</h3>
                  <p className="text-sm opacity-90 sm:text-xs">Ask me anything!</p>
                </div>
              </div>
              <Button
                onClick={handleToggle}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 rounded-full mobile-button touch-ripple touch-feedback"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 sm:p-3 sm:space-y-3">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex gap-3 slide-in-${message.role === "user" ? "right" : "left"} stagger-${
                  index + 1
                } ${message.role === "user" ? "justify-end" : "justify-start"} sm:gap-2`}
              >
                {message.role === "assistant" && (
                  <div className="bg-[#B22222] text-white rounded-full p-2 w-8 h-8 flex items-center justify-center flex-shrink-0 sm:w-7 sm:h-7 sm:p-1">
                    <Bot className="w-4 h-4 sm:w-3 sm:h-3" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-2xl text-sm mobile-card ${
                    message.role === "user"
                      ? "bg-[#B22222] text-white rounded-br-md"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-md border border-gray-200 dark:border-gray-700"
                  } sm:p-2 sm:text-xs`}
                >
                  <p className="leading-relaxed">{message.content}</p>
                  <p className="text-xs opacity-70 mt-2 sm:text-xs sm:mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                {message.role === "user" && (
                  <div className="bg-gray-300 dark:bg-gray-600 rounded-full p-2 w-8 h-8 flex items-center justify-center flex-shrink-0 sm:w-7 sm:h-7 sm:p-1">
                    <User className="w-4 h-4 sm:w-3 sm:h-3" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start slide-in-left sm:gap-2">
                <div className="bg-[#B22222] text-white rounded-full p-2 w-8 h-8 flex items-center justify-center sm:w-7 sm:h-7 sm:p-1">
                  <Bot className="w-4 h-4 sm:w-3 sm:h-3" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl rounded-bl-md border border-gray-200 dark:border-gray-700 sm:p-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-[#B22222] rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t-2 border-gray-200 dark:border-gray-700 sm:p-3">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about the wedding..."
                className="flex-1 border-2 border-gray-300 dark:border-gray-600 focus:border-[#B22222] rounded-full mobile-input touch-feedback sm:text-sm"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-[#B22222] hover:bg-[#B22222]/90 text-white rounded-full w-10 h-10 p-0 mobile-button touch-ripple touch-feedback sm:w-9 sm:h-9"
              >
                <Send className="w-4 h-4 sm:w-3 sm:h-3" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
