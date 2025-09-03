import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
            Handcraft
          </Link>
          <h1 className="text-3xl font-bold mt-4 mb-2 font-[family-name:var(--font-space-grotesk)]">
            Join Our Community
          </h1>
          <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
            Create your account to start your handcraft journey
          </p>
        </div>
        <RegisterForm />
        <p className="text-center mt-6 text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  )
}
