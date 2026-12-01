import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Create account — রেলপথ",
  description:
    "Create a passenger account to book intercity train tickets and keep your booking references.",
}

export default function RegisterPage() {
  return (
    <AuthShell>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-board"
        />
        <div className="relative border border-board/15 bg-ticket p-6 sm:p-8">
          <SignupForm />
        </div>
      </div>
    </AuthShell>
  )
}
