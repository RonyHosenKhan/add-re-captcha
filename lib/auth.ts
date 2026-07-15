import { betterAuth } from 'better-auth'
import { pool } from '@/lib/db'
import { verifyRecaptcha } from '@/lib/verify-recaptcha'

export const auth = betterAuth({
  database: pool,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    hooks: {
      before: {
        signUp: async (data) => {
          // Verify reCAPTCHA if token is provided
          if (data.recaptchaToken && typeof data.recaptchaToken === 'string') {
            const isValid = await verifyRecaptcha(data.recaptchaToken)
            if (!isValid) {
              throw new Error('reCAPTCHA verification failed')
            }
          }
          return data
        },
      },
    },
  },
  trustedOrigins: [
    // Development localhost
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
      : []),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  ...(process.env.NODE_ENV === 'development'
    ? {
        advanced: {
          // In dev (v0 preview iframe), force cross-site cookies so the
          // session cookie is stored by the browser.
          defaultCookieAttributes: {
            sameSite: 'none' as const,
            secure: true,
          },
        },
      }
    : {}),
})
