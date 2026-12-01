import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = {
  title: "Sign in — রেলপথ",
  description:
    "Sign in to your passenger account to book intercity train tickets.",
}

export default function SignInPage() {
  return (
    <AuthShell>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-board"
        />
        <div className="relative border border-board/15 bg-ticket p-6 sm:p-8">
          <SignInForm />
        </div>
      </div>
    </AuthShell>
  )
}
