import { createClient } from '@supabase/supabase-js'

// Supabase client configuration
// Make sure to add your credentials to .env.local

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Create Supabase client (only if credentials are provided)
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Type for access request submissions
export interface AccessRequest {
  id?: string
  name: string
  affiliation: string
  reason: string
  created_at?: string
  status?: 'pending' | 'approved' | 'denied'
}

// Function to submit access request
export async function submitAccessRequest(data: Omit<AccessRequest, 'id' | 'created_at'>) {
  // If Supabase is not configured, simulate success
  if (!supabase) {
    console.log('Supabase not configured. Form data:', data)
    return { 
      success: true, 
      data: [{ ...data, id: 'demo-' + Date.now() }],
      message: 'Demo mode: Supabase not configured'
    }
  }

  try {
    const { data: result, error } = await supabase
      .from('access_requests')
      .insert([
        {
          name: data.name,
          affiliation: data.affiliation,
          reason: data.reason,
          status: 'pending',
        },
      ])
      .select()

    if (error) throw error

    return { success: true, data: result }
  } catch (error) {
    console.error('Error submitting access request:', error)
    return { success: false, error }
  }
}

// Function to get system status (for command bar)
export async function getSystemStatus() {
  // If Supabase is not configured, return demo status
  if (!supabase) {
    return {
      online: true,
      activeNodes: 4, // Boynton Holdings + 3 subsidiaries
      pendingRequests: 0,
    }
  }

  try {
    const { count, error } = await supabase
      .from('access_requests')
      .select('*', { count: 'exact', head: true })

    if (error) throw error

    return {
      online: true,
      activeNodes: 4, // Boynton Holdings + 3 subsidiaries
      pendingRequests: count || 0,
    }
  } catch (error) {
    console.error('Error fetching system status:', error)
    return {
      online: false,
      activeNodes: 4,
      pendingRequests: 0,
    }
  }
}

