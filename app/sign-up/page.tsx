import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth-form'
import { RecaptchaProvider } from '@/components/recaptcha-provider'

export default async function SignUpPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/')
  return (
    <RecaptchaProvider>
      <AuthForm mode="sign-up" />
    </RecaptchaProvider>
  )
}
