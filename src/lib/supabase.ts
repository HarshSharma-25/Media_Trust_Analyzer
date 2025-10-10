import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  }
})

// Auth helper functions
export const signInWithEmail = async (email: string, password: string) => {
  try {
    // For demo purposes, simulate successful login
    if (email && password) {
      const mockUser = {
        id: 'demo-user-id',
        email: email,
        user_metadata: {
          full_name: email.split('@')[0]
        }
      };
      
      // Store in localStorage for demo
      localStorage.setItem('demo-user', JSON.stringify(mockUser));
      
      return { 
        data: { user: mockUser, session: { user: mockUser } }, 
        error: null 
      };
    }
    
    return { data: null, error: { message: 'Please enter email and password' } };
  } catch (error) {
  const { data, error: supabaseError } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error: supabaseError }
  }
}

export const signUpWithEmail = async (email: string, password: string, name: string) => {
  try {
    // For demo purposes, simulate successful signup
    if (email && password && name) {
      const mockUser = {
        id: 'demo-user-id',
        email: email,
        user_metadata: {
          full_name: name
        }
      };
      
      // Store in localStorage for demo
      localStorage.setItem('demo-user', JSON.stringify(mockUser));
      
      return { 
        data: { user: mockUser, session: { user: mockUser } }, 
        error: null 
      };
    }
    
    return { data: null, error: { message: 'Please fill all fields' } };
  } catch (error) {
  const { data, error: supabaseError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
      }
    }
  })
  return { data, error: supabaseError }
  }
}

export const signInWithGoogle = async () => {
  try {
    // For demo purposes, simulate Google login
    const mockUser = {
      id: 'google-demo-user',
      email: 'demo@gmail.com',
      user_metadata: {
        full_name: 'Demo User',
        avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100'
      }
    };
    
    // Store in localStorage for demo
    localStorage.setItem('demo-user', JSON.stringify(mockUser));
    
    return { 
      data: { user: mockUser, session: { user: mockUser } }, 
      error: null 
    };
  } catch (error) {
  const { data, error: supabaseError } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    }
  })
  return { data, error: supabaseError }
  }
}

export const signOut = async () => {
  // Clear demo user from localStorage
  localStorage.removeItem('demo-user');
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = () => {
  // Check for demo user first
  const demoUser = localStorage.getItem('demo-user');
  if (demoUser) {
    return Promise.resolve({ data: { user: JSON.parse(demoUser) }, error: null });
  }
  return supabase.auth.getUser()
}

export const onAuthStateChange = (callback: (event: string, session: any) => void) => {
  // Check for demo user on load
  const demoUser = localStorage.getItem('demo-user');
  if (demoUser) {
    setTimeout(() => {
      callback('SIGNED_IN', { user: JSON.parse(demoUser) });
    }, 100);
  }
  
  return supabase.auth.onAuthStateChange(callback)
}