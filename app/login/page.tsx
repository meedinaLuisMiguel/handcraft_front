import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
            Handcraft
          </Link>
          <h1 className="text-3xl font-bold mt-4 mb-2 font-[family-name:var(--font-space-grotesk)]">Welcome Back</h1>
          <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
            Sign in to your account to continue
          </p>
        </div>
        <LoginForm />
        <p className="text-center mt-6 text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  )
}
