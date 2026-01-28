/**
 * Environment variable validation and access
 * Provides type-safe access to required environment variables
 *
 * IMPORTANT: Next.js requires NEXT_PUBLIC_* variables to be accessed
 * with static string literals for proper client-side inlining.
 */

export const env = {
  supabase: {
    get url(): string {
      const value = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!value && process.env.NODE_ENV === 'development') {
        console.error(
          'Missing environment variable: NEXT_PUBLIC_SUPABASE_URL\n' +
          'Please create a .env.local file with the required variables.\n' +
          'See .env.local.example for reference.'
        )
      }
      return value || ''
    },
    get anonKey(): string {
      const value = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      if (!value && process.env.NODE_ENV === 'development') {
        console.error(
          'Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY\n' +
          'Please create a .env.local file with the required variables.\n' +
          'See .env.local.example for reference.'
        )
      }
      return value || ''
    },
  },
}
