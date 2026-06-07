'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'

export default function Home() {
  const { user } = useAuth()
  const router = useRouter()
  useEffect(() => {
    if (user?.type === 'student') router.replace('/student')
    else if (user?.type === 'admin') router.replace('/admin')
    else router.replace('/login')
  }, [user, router])
  return null
}
