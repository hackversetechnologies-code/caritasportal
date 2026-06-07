'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { STUDENT, ADMIN } from './mockData'

type AuthUser = {
  type: 'student' | 'admin'
  data: typeof STUDENT | typeof ADMIN
}

type AuthContextType = {
  user: AuthUser | null
  loginStudent: (matric: string, password: string) => Promise<boolean>
  loginAdmin: (staffId: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const loginStudent = async (matric: string, password: string) => {
    // Mock auth — in production this hits Supabase
    await new Promise(r => setTimeout(r, 800))
    if (matric && password) {
      setUser({ type: 'student', data: STUDENT })
      return true
    }
    return false
  }

  const loginAdmin = async (staffId: string, password: string) => {
    await new Promise(r => setTimeout(r, 800))
    if (staffId && password) {
      setUser({ type: 'admin', data: ADMIN })
      return true
    }
    return false
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, loginStudent, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
