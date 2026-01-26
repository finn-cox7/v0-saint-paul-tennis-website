/**
 * Environment variable validation and access
 * Provides type-safe access to required environment variables
 * Uses lazy evaluation to avoid errors at module initialization time
 */

function getEnvVar(name: string): string {
  const value = process.env[name]
  if (!value) {
    // In development, provide a helpful error message
    if (process.env.NODE_ENV === 'development') {
      console.error(
        `Missing environment variable: ${name}\n` +
        `Please create a .env.local file with the required variables.\n` +
        `See .env.local.example for reference.`
      )
    }
    // Return empty string to prevent build failures, but operations will fail at runtime
    return ''
  }
  return value
}

export const env = {
  supabase: {
    get url(): string {
      return getEnvVar('NEXT_PUBLIC_SUPABASE_URL')
    },
    get anonKey(): string {
      return getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY')
    },
  },
}
