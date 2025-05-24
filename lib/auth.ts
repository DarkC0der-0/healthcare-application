"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import type { User } from "@/types"
import { logAuditEvent, AuditEventType } from "./audit-logger"

// Auth context
interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  register: (userData: Partial<User>, password: string) => Promise<void>
  resetPassword: (email: string) => Promise<void>
  updateProfile: (userData: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const mockUser: User = {
  id: "user1",
  email: "john.doe@example.com",
  firstName: "John",
  lastName: "Doe",
  role: "patient",
  phone: "+1 (555) 123-4567",
  address: "123 Main St",
  city: "New York",
  state: "NY",
  zipCode: "10001",
  profileImage: "/placeholder.svg?height=200&width=200&text=John+Doe",
  dateOfBirth: "1985-05-15",
  gender: "male",
  createdAt: "2023-01-01T00:00:00Z",
  updatedAt: "2023-05-10T00:00:00Z",
}

// Auth provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // In a real app, this would check with the server
        // For now, we'll simulate a logged-in user
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
          setUser(JSON.parse(storedUser))
        }
      } catch (err) {
        console.error("Auth error:", err)
        setError("Failed to authenticate")
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Login function
  const login = async (email: string, password: string) => {
    setLoading(true)
    setError(null)

    try {
      // In a real app, this would call an API
      // For now, we'll simulate a successful login
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (email === "john.doe@example.com" && password === "password") {
        setUser(mockUser)
        localStorage.setItem("user", JSON.stringify(mockUser))

        // Log audit event
        await logAuditEvent({
          userId: mockUser.id,
          userRole: mockUser.role,
          eventType: AuditEventType.LOGIN,
          resourceType: "Auth",
          resourceId: mockUser.id,
          action: "Login",
          ipAddress: "127.0.0.1",
          userAgent: navigator.userAgent,
          status: "SUCCESS",
        })
      } else {
        throw new Error("Invalid email or password")
      }
    } catch (err) {
      console.error("Login error:", err)
      setError(err.message || "Failed to login")

      // Log audit event for failed login
      await logAuditEvent({
        userId: "unknown",
        userRole: "unknown",
        eventType: AuditEventType.FAILED_LOGIN,
        resourceType: "Auth",
        resourceId: "unknown",
        action: "Login",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "FAILURE",
        reason: "Invalid credentials",
      })
    } finally {
      setLoading(false)
    }
  }

  // Logout function
  const logout = async () => {
    setLoading(true)
    setError(null)

    try {
      // In a real app, this would call an API
      // For now, we'll simulate a successful logout
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Log audit event before clearing user
      if (user) {
        await logAuditEvent({
          userId: user.id,
          userRole: user.role,
          eventType: AuditEventType.LOGOUT,
          resourceType: "Auth",
          resourceId: user.id,
          action: "Logout",
          ipAddress: "127.0.0.1",
          userAgent: navigator.userAgent,
          status: "SUCCESS",
        })
      }

      setUser(null)
      localStorage.removeItem("user")
    } catch (err) {
      console.error("Logout error:", err)
      setError("Failed to logout")
    } finally {
      setLoading(false)
    }
  }

  // Register function
  const register = async (userData: Partial<User>, password: string) => {
    setLoading(true)
    setError(null)

    try {
      // In a real app, this would call an API
      // For now, we'll simulate a successful registration
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const newUser: User = {
        id: `user${Date.now()}`,
        email: userData.email || "",
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        role: "patient",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...userData,
      }

      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))

      // Log audit event
      await logAuditEvent({
        userId: newUser.id,
        userRole: newUser.role,
        eventType: AuditEventType.CREATE_RECORD,
        resourceType: "User",
        resourceId: newUser.id,
        action: "Register",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    } catch (err) {
      console.error("Registration error:", err)
      setError(err.message || "Failed to register")
    } finally {
      setLoading(false)
    }
  }

  // Reset password function
  const resetPassword = async (email: string) => {
    setLoading(true)
    setError(null)

    try {
      // In a real app, this would call an API
      // For now, we'll simulate a successful password reset
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Log audit event
      await logAuditEvent({
        userId: "unknown",
        userRole: "unknown",
        eventType: AuditEventType.PASSWORD_CHANGE,
        resourceType: "Auth",
        resourceId: email,
        action: "Reset Password",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    } catch (err) {
      console.error("Password reset error:", err)
      setError(err.message || "Failed to reset password")
    } finally {
      setLoading(false)
    }
  }

  // Update profile function
  const updateProfile = async (userData: Partial<User>) => {
    setLoading(true)
    setError(null)

    try {
      // In a real app, this would call an API
      // For now, we'll simulate a successful profile update
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (!user) {
        throw new Error("Not authenticated")
      }

      const updatedUser: User = {
        ...user,
        ...userData,
        updatedAt: new Date().toISOString(),
      }

      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))

      // Log audit event
      await logAuditEvent({
        userId: updatedUser.id,
        userRole: updatedUser.role,
        eventType: AuditEventType.UPDATE_RECORD,
        resourceType: "User",
        resourceId: updatedUser.id,
        action: "Update Profile",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    } catch (err) {
      console.error("Profile update error:", err)
      setError(err.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    register,
    resetPassword,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
