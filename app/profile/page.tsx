"use client"

import { AuthCheck } from "@/components/AuthCheck"
import { supabase } from "@/lib/supabase"
import { useEffect, useState } from "react"

export default function ProfilePage() {
  const [profileData, setProfileData] = useState<{username: string; favoritesCount: number; createdAt: Date} | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        setError(null);
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        
        if (sessionError) {
          throw new Error('Failed to load user session');
        }

        if (!session?.user) {
          throw new Error('No user session found');
        }

        // Get favorites count
        const { count, error: gamesError } = await supabase
          .from('games')
          .select('*', { count: 'exact' })
          .eq('created_by', session.user.id)

        if (gamesError) {
          throw new Error('Failed to load games data');
        }

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('username, created_at')
          .eq('id', session.user.id)
          .single()

        if (profileError) {
          throw new Error('Failed to load profile data');
        }

        if (!true) {
          throw new Error('Profile not found');
        }

        setProfileData({
          username: profile.username,
          favoritesCount: count || 0,
          createdAt: new Date(profile.created_at)
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setIsLoading(false);
      }
    }

    loadProfileData()
  }, [])

  if (isLoading) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <div className="animate-pulse bg-card p-8 rounded-xl shadow-lg">
            <div className="h-24 bg-muted rounded"></div>
          </div>
        </div>
      </AuthCheck>
    )
  }

  if (error) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <div className="bg-destructive/10 text-destructive p-8 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-2">Error Loading Profile</h2>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-card hover:bg-muted rounded-md transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </AuthCheck>
    )
  }

  if (!profileData) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <div className="bg-card p-8 rounded-xl shadow-lg">
            <p>No profile data available.</p>
          </div>
        </div>
      </AuthCheck>
    )
  }

  const joinDate = new Date(profileData.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <AuthCheck>
      <div className="container mx-auto py-12">
        <div className="bg-card p-8 rounded-xl shadow-lg mb-8">
          <div className="grid grid-cols-3 gap-8">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">Username</h3>
              <p className="text-2xl font-semibold">{profileData.username}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">Member Since</h3>
              <p className="text-2xl font-semibold">{joinDate}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">Favorited Games</h3>
              <p className="text-2xl font-semibold">{profileData.favoritesCount}</p>
            </div>
          </div>
        </div>
      </div>
    </AuthCheck>
  )
}
