"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: number
  imageUrl?: string
}

export interface Chatroom {
  id: string
  title: string
  messages: Message[]
  createdAt: number
  updatedAt: number
}

interface ChatState {
  chatrooms: Chatroom[]
  currentChatroom: Chatroom | null
  isLoadingMessages: boolean
  loadChatrooms: () => void
  createChatroom: (title: string) => void
  deleteChatroom: (id: string) => void
  loadChatroom: (id: string) => void
  sendMessage: (chatroomId: string, content: string, sender: "user" | "ai", imageUrl?: string) => Promise<void>
  loadOlderMessages: (chatroomId: string, page: number) => Promise<void>
}

// Generate dummy messages for demonstration
const generateDummyMessages = (count: number): Message[] => {
  const messages: Message[] = []
  const sampleMessages = [
    "Hello! How can I help you today?",
    "That's a great question. Let me think about it.",
    "I understand what you're asking. Here's my response...",
    "Thanks for sharing that information with me.",
    "Is there anything else you'd like to know?",
  ]

  for (let i = 0; i < count; i++) {
    messages.push({
      id: Math.random().toString(36).substr(2, 9),
      content: sampleMessages[Math.floor(Math.random() * sampleMessages.length)],
      sender: Math.random() > 0.5 ? "user" : "ai",
      timestamp: Date.now() - (count - i) * 60000, // Messages from past hour
    })
  }

  return messages
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      chatrooms: [],
      currentChatroom: null,
      isLoadingMessages: false,

      loadChatrooms: () => {
        const { chatrooms } = get()
        if (chatrooms.length === 0) {
          // Create some sample chatrooms for demo
          const sampleChatrooms: Chatroom[] = [
            {
              id: "1",
              title: "General Chat",
              messages: generateDummyMessages(5),
              createdAt: Date.now() - 86400000,
              updatedAt: Date.now() - 3600000,
            },
            {
              id: "2",
              title: "Project Discussion",
              messages: generateDummyMessages(3),
              createdAt: Date.now() - 172800000,
              updatedAt: Date.now() - 7200000,
            },
          ]
          set({ chatrooms: sampleChatrooms })
        }
      },

      createChatroom: (title: string) => {
        const newChatroom: Chatroom = {
          id: Math.random().toString(36).substr(2, 9),
          title,
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }

        set((state) => ({
          chatrooms: [newChatroom, ...state.chatrooms],
        }))
      },

      deleteChatroom: (id: string) => {
        set((state) => ({
          chatrooms: state.chatrooms.filter((room) => room.id !== id),
          currentChatroom: state.currentChatroom?.id === id ? null : state.currentChatroom,
        }))
      },

      loadChatroom: (id: string) => {
        set({ isLoadingMessages: true })

        // Simulate loading delay
        setTimeout(() => {
          const { chatrooms } = get()
          const chatroom = chatrooms.find((room) => room.id === id)
          set({
            currentChatroom: chatroom || null,
            isLoadingMessages: false,
          })
        }, 500)
      },

      sendMessage: async (chatroomId: string, content: string, sender: "user" | "ai", imageUrl?: string) => {
        const newMessage: Message = {
          id: Math.random().toString(36).substr(2, 9),
          content,
          sender,
          timestamp: Date.now(),
          imageUrl,
        }

        set((state) => ({
          chatrooms: state.chatrooms.map((room) =>
            room.id === chatroomId
              ? {
                  ...room,
                  messages: [...room.messages, newMessage],
                  updatedAt: Date.now(),
                }
              : room,
          ),
          currentChatroom:
            state.currentChatroom?.id === chatroomId
              ? {
                  ...state.currentChatroom,
                  messages: [...state.currentChatroom.messages, newMessage],
                  updatedAt: Date.now(),
                }
              : state.currentChatroom,
        }))
      },

      loadOlderMessages: async (chatroomId: string, page: number) => {
        // Simulate loading older messages
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const olderMessages = generateDummyMessages(10)

        set((state) => ({
          chatrooms: state.chatrooms.map((room) =>
            room.id === chatroomId
              ? {
                  ...room,
                  messages: [...olderMessages, ...room.messages],
                }
              : room,
          ),
          currentChatroom:
            state.currentChatroom?.id === chatroomId
              ? {
                  ...state.currentChatroom,
                  messages: [...olderMessages, ...state.currentChatroom.messages],
                }
              : state.currentChatroom,
        }))
      },
    }),
    {
      name: "chat-storage",
    },
  ),
)
