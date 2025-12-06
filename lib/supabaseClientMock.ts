// Temporary mock used only inside v0 preview. Replace with real client on deploy.

export type User = {
  id: string
  email?: string
  user_metadata?: {
    full_name?: string
    [key: string]: any
  }
  [key: string]: any
}

export type Session = {
  user: User
  [key: string]: any
}

export const supabase = {
  auth: {
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: null }),
    signUp: async () => ({ data: { user: null, session: null }, error: null }),
    signOut: async () => ({ error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({
      data: {
        subscription: {
          unsubscribe: () => {},
        },
      },
    }),
  },
  from: () => ({
    insert: async () => ({ data: null, error: null }),
    upsert: async () => ({ data: null, error: null }),
    select: () => ({
      eq: () => ({
        single: async () => ({ data: null, error: null }),
      }),
    }),
  }),
}

export function createClient() {
  return supabase as any
}
