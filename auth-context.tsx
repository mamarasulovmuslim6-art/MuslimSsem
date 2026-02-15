"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "./types"
import { users, ADMIN_CREDENTIALS } from "./mock-data"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (data: { fullName: string; email: string; phone: string; role: "student" | "teacher" }) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("muslim-ssem-user")
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem("muslim-ssem-user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Admin login with real password validation
    if (email === ADMIN_CREDENTIALS.email) {
      if (password !== ADMIN_CREDENTIALS.password) {
        return false
      }
      const adminUser = users.find((u) => u.email === ADMIN_CREDENTIALS.email)
      if (adminUser) {
        setUser(adminUser)
        localStorage.setItem("muslim-ssem-user", JSON.stringify(adminUser))
        return true
      }
      return false
    }

    // Other users (test/demo accounts) - any password works
    const found = users.find((u) => u.email === email)
    if (found) {
      setUser(found)
      localStorage.setItem("muslim-ssem-user", JSON.stringify(found))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("muslim-ssem-user")
  }

  const register = async (data: {
    fullName: string
    email: string
    phone: string
    role: "student" | "teacher"
  }): Promise<boolean> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      role: data.role,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setUser(newUser)
    localStorage.setItem("muslim-ssem-user", JSON.stringify(newUser))
    return true
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
