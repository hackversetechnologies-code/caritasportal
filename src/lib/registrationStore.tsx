'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { COURSES, MAX_UNITS, ALL_STUDENTS } from './mockData'

type RegStatus = 'draft' | 'pending' | 'approved' | 'rejected'

type RegistrationContextType = {
  selectedCourses: string[]
  regStatus: RegStatus
  totalUnits: number
  addCourse: (code: string) => { success: boolean; message: string }
  removeCourse: (code: string) => void
  clearAll: () => void
  submitRegistration: () => Promise<void>
  adminStudents: typeof ALL_STUDENTS
  approveStudent: (id: string) => void
  rejectStudent: (id: string) => void
}

const RegContext = createContext<RegistrationContextType | null>(null)

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([])
  const [regStatus, setRegStatus] = useState<RegStatus>('draft')
  const [adminStudents, setAdminStudents] = useState(ALL_STUDENTS)

  const totalUnits = selectedCourses.reduce((sum, code) => {
    const c = COURSES.find(x => x.code === code)
    return sum + (c?.units || 0)
  }, 0)

  const addCourse = (code: string): { success: boolean; message: string } => {
    if (selectedCourses.includes(code)) return { success: false, message: 'Already added' }
    const course = COURSES.find(c => c.code === code)
    if (!course) return { success: false, message: 'Course not found' }
    if (totalUnits + course.units > MAX_UNITS) {
      return { success: false, message: `Adding ${course.code} would exceed the ${MAX_UNITS}-unit maximum. Remove a course first.` }
    }
    setSelectedCourses(prev => [...prev, code])
    return { success: true, message: `${course.title} added successfully` }
  }

  const removeCourse = (code: string) => {
    setSelectedCourses(prev => prev.filter(c => c !== code))
  }

  const clearAll = () => setSelectedCourses([])

  const submitRegistration = async () => {
    await new Promise(r => setTimeout(r, 1200))
    setRegStatus('pending')
    setAdminStudents(prev => prev.map(s =>
      s.id === 's1' ? { ...s, courses: [...selectedCourses], units: totalUnits, status: 'pending' } : s
    ))
  }

  const approveStudent = (id: string) => {
    setAdminStudents(prev => prev.map(s => s.id === id ? { ...s, status: 'approved' } : s))
    if (id === 's1') setRegStatus('approved')
  }

  const rejectStudent = (id: string) => {
    setAdminStudents(prev => prev.map(s => s.id === id ? { ...s, status: 'rejected' } : s))
    if (id === 's1') setRegStatus('rejected')
  }

  return (
    <RegContext.Provider value={{
      selectedCourses, regStatus, totalUnits,
      addCourse, removeCourse, clearAll, submitRegistration,
      adminStudents, approveStudent, rejectStudent
    }}>
      {children}
    </RegContext.Provider>
  )
}

export function useRegistration() {
  const ctx = useContext(RegContext)
  if (!ctx) throw new Error('useRegistration must be used within RegistrationProvider')
  return ctx
}
