import Image from "next/image"
import { Logo } from "@/components/logo"
import { LoginForm } from "./_components/login-form"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-xs flex flex-col gap-12">
          <Logo />
          <LoginForm />
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <Image
          src="/dentist-home.jpg"
          alt="Clínica Odontológica"
          fill
          className="object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}
