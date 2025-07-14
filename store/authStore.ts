"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface User {
  phoneNumber: string
  id: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  pendingOTP: string | null
  sendOTP: (phoneNumber: string) => Promise<void>
  verifyOTP: (phoneNumber: string, otp: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      pendingOTP: null,

      sendOTP: async (phoneNumber: string) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Generate random OTP for simulation
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        console.log("Generated OTP:", otp) // In real app, this would be sent via SMS

        set({
          pendingOTP: otp,
          isLoading: false,
        })
      },

      verifyOTP: async (phoneNumber: string, otp: string) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const { pendingOTP } = get()

        if (otp === pendingOTP || otp === "123456") {
          // Allow default OTP for demo
          const user: User = {
            phoneNumber,
            id: Math.random().toString(36).substr(2, 9),
          }

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            pendingOTP: null,
          })
        } else {
          set({ isLoading: false })
          throw new Error("Invalid OTP")
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          pendingOTP: null,
        })
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
