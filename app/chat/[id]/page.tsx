"use client"

import type React from "react"
import axios from "axios"
import { useState, useEffect, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Send, ImageIcon, Copy, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { useChatStore } from "@/store/chatStore"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { MessageSkeleton } from "@/components/common/message-skeleton"
import { TypingIndicator } from "@/components/common/typing-indicator"
import { cn } from "@/utils"

export default function ChatPage() {
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [loadingOlderMessages, setLoadingOlderMessages] = useState(false)
  const [page, setPage] = useState(1)

  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const chatId = params.id as string
  const { currentChatroom, loadChatroom, sendMessage, loadOlderMessages, isLoadingMessages } = useChatStore()

  useEffect(() => {
    if (chatId) {
      loadChatroom(chatId)
    }
  }, [chatId, loadChatroom])

  useEffect(() => {
    scrollToBottom()
  }, [currentChatroom?.messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = async () => {
    if (!message.trim() || !currentChatroom) return

    const messageContent = message.trim()
    setMessage("")

    await sendMessage(currentChatroom.id, messageContent, "user")

    setIsTyping(true)


    const systemPrompt = `You are a helpful assistant. Based on user data, add some relevant data and make it redable and friendly response. User Prompt: ${message}`
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: `${systemPrompt}\n\nUser: ${message}`
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    const result = response.data.candidates[0].content.parts[0].text
    console.log(result)

    await sendMessage(currentChatroom.id, result, "ai")
    setIsTyping(false)

    toast({
      title: "Message sent",
      description: "Gemini has responded to your message.",
    })
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && currentChatroom) {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const imageUrl = e.target?.result as string
        await sendMessage(currentChatroom.id, "Shared an image", "user", imageUrl)

        // Simulate AI response to image
        setIsTyping(true)
        setTimeout(async () => {
          await sendMessage(currentChatroom.id, "I can see the image you've shared. That's quite interesting!", "ai")
          setIsTyping(false)
        }, 3000)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
    toast({
      title: "Copied",
      description: "Message copied to clipboard.",
    })
  }

  const handleLoadOlderMessages = async () => {
    if (!currentChatroom || loadingOlderMessages) return

    setLoadingOlderMessages(true)
    await loadOlderMessages(currentChatroom.id, page + 1)
    setPage(page + 1)
    setLoadingOlderMessages(false)
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop } = e.currentTarget
    if (scrollTop === 0 && !loadingOlderMessages) {
      handleLoadOlderMessages()
    }
  }

  if (!currentChatroom) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Chatroom not found</h2>
          <Button onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">{currentChatroom.title}</h1>
              <p className="text-sm text-muted-foreground">{currentChatroom.messages.length} messages</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4" onScroll={handleScroll}>
        {loadingOlderMessages && (
          <div className="flex justify-center py-4">
            <MessageSkeleton />
          </div>
        )}

        {isLoadingMessages ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <MessageSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {currentChatroom.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn("flex gap-3 group", msg.sender === "user" ? "justify-end" : "justify-start")}
              >
                {msg.sender === "ai" && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-500 text-white text-xs">AI</AvatarFallback>
                  </Avatar>
                )}

                <div className={cn("max-w-[70%] space-y-1", msg.sender === "user" ? "items-end" : "items-start")}>
                  <Card
                    className={cn(
                      "p-3 relative",
                      msg.sender === "user" ? "bg-blue-500 text-white" : "bg-white dark:bg-gray-800",
                    )}
                  >
                    {msg.imageUrl && (
                      <img
                        src={msg.imageUrl || "/placeholder.svg"}
                        alt="Shared image"
                        className="max-w-full h-auto rounded mb-2"
                      />
                    )}
                    <p className="text-sm">{msg.content}</p>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                      onClick={() => handleCopyMessage(msg.content)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </Card>

                  <p className="text-xs text-muted-foreground px-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                </div>

                {msg.sender === "user" && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-green-500 text-white text-xs">U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className="border-t bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-4">
        <div className="container mx-auto">
          <div className="flex gap-2">
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />

            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              <ImageIcon className="h-4 w-4" />
            </Button>

            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
              className="flex-1"
            />

            <Button onClick={handleSendMessage} disabled={!message.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
