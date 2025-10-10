import { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase, onAuthStateChange, getCurrentUser } from '../lib/supabase'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        // Check for demo user first
        const demoUser = localStorage.getItem('demo-user');
        if (demoUser) {
          setUser(JSON.parse(demoUser));
          setLoading(false);
          return;
        }
        
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user ?? null)
      } catch (error) {
        console.log('Auth check failed, using demo mode');
        setUser(null);
      }
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const subscription = onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      if (subscription && subscription.data && subscription.data.subscription) {
        subscription.data.subscription.unsubscribe()
      }
    }
  }, [])

  return {
    user,
    loading,
    isAuthenticated: !!user
  }
}