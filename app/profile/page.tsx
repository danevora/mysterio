"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import type { User } from "@supabase/supabase-js"
import { AuthCheck } from "@/components/AuthCheck"

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        setUser(session.user)
      }
    }

    getUser()
  }, [])

  if (!user) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">Loading...</div>
      </AuthCheck>
    )
  }

  return (
    <AuthCheck>
      <div className="container mx-auto py-12">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        <div className="bg-card p-6 rounded-lg shadow">
          <p className="mb-4">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
        </div>
      </div>
    </AuthCheck>
  )
}
