"use client"

import { useId, useRef, useState, type FormEvent } from "react"
import Link from "next/link"

import {
  AuthField,
  AuthSubmitButton,
  PasswordToggle,
} from "@/components/auth/auth-field"
import { authClient } from "@/lib/auth-client"

type FieldName = "email" | "password"
type FieldErrors = Partial<Record<FieldName, string>>

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {}
  const email = values.email.trim()

  if (!email) errors.email = "Enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address."

  if (!values.password) errors.password = "Enter your password."

  return errors
}

function messageForError(error: { code?: string; message?: string }): string {
  const code = (error.code ?? "").toUpperCase()

  if (code.includes("INVALID_EMAIL_OR_PASSWORD") || code.includes("INVALID_PASSWORD"))
    return "Email or password is incorrect."

  return "We couldn't sign you in. Try again in a moment."
}

export function SignInForm() {
  const ids = useId()
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  const [values, setValues] = useState<Record<FieldName, string>>({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [signedIn, setSignedIn] = useState<{
    email: string
    role: string
  } | null>(null)

  function update(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFormError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setFormError(null)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = (["email", "password"] as const).find(
        (field) => nextErrors[field]
      )
      if (firstInvalid) {
        document.getElementById(`${ids}-${firstInvalid}`)?.focus()
      }
      return
    }

    setPending(true)

    try {
      const { data, error } = await authClient.signIn.email({
        email: values.email.trim(),
        password: values.password,
      })

      if (error) {
        setFormError(
          messageForError(error as { code?: string; message?: string })
        )
        return
      }

      setSignedIn({
        email: data?.user?.email ?? values.email.trim(),
        role: (data?.user as { role?: string } | undefined)?.role ?? "PASSENGER",
      })
      requestAnimationFrame(() => successHeadingRef.current?.focus())
    } catch {
      setFormError(
        "We couldn't reach the server. Check your connection and try again."
      )
    } finally {
      setPending(false)
    }
  }

  if (signedIn) {
    const isStaff = signedIn.role !== "PASSENGER"

    return (
      <div>
        <h1
          ref={successHeadingRef}
          tabIndex={-1}
          lang="bn"
          className="text-[1.75rem] font-bold leading-[1.3] text-board outline-none sm:text-[2rem]"
        >
          সাইন ইন সম্পন্ন
        </h1>
        <p
          lang="en"
          className="mt-3 break-words text-[15px] leading-[1.75] text-steel"
        >
          You are signed in as{" "}
          <span className="font-semibold text-ink">{signedIn.email}</span>.
        </p>

        {isStaff ? (
          <p
            lang="en"
            className="mt-4 border border-hairline bg-cream px-3 py-2.5 text-[12px] leading-[1.65] text-steel"
          >
            This account has the {signedIn.role} role. The staff console is not
            part of this build yet.
          </p>
        ) : (
          <Link
            href="/#ticket-search"
            className="mt-7 inline-flex h-14 w-full flex-col items-center justify-center rounded-[2px] bg-board px-6 text-cream transition-colors hover:bg-[#0d5a47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-board"
          >
            <span lang="bn" className="text-[15px] font-semibold leading-none">
              ট্রেন খুঁজুন
            </span>
            <span
              lang="en"
              className="mt-1 text-[11px] font-medium leading-none text-cream/75"
            >
              Search trains
            </span>
          </Link>
        )}
      </div>
    )
  }

  return (
    <div>
      <h1
        lang="bn"
        className="text-[1.75rem] font-bold leading-[1.3] tracking-[-0.01em] text-board sm:text-[2rem]"
      >
        সাইন ইন করুন
      </h1>
      <p lang="en" className="mt-2 text-[14px] leading-[1.7] text-steel">
        Sign in with the email and password you registered with.
      </p>

      {formError && (
        <div
          role="alert"
          className="mt-5 border border-signal/30 bg-signal/5 px-3 py-2.5 text-[13px] leading-[1.6] text-signal"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <AuthField
          id={`${ids}-email`}
          name="email"
          type="email"
          labelBn="ইমেইল"
          labelEn="Email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          placeholder="you@example.com"
          value={values.email}
          onChange={(value) => update("email", value)}
          error={errors.email}
        />

        <AuthField
          id={`${ids}-password`}
          name="password"
          type={showPassword ? "text" : "password"}
          labelBn="পাসওয়ার্ড"
          labelEn="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={(value) => update("password", value)}
          error={errors.password}
          className="mt-5"
          labelAction={
            <PasswordToggle
              targetId={`${ids}-password`}
              shown={showPassword}
              onToggle={() => setShowPassword((visible) => !visible)}
            />
          }
        />

        <AuthSubmitButton
          pending={pending}
          labelBn="সাইন ইন"
          labelEn="Sign in"
          pendingLabelBn="সাইন ইন হচ্ছে…"
          pendingLabelEn="Signing in…"
        />
      </form>

      <p lang="en" className="mt-4 border-t border-hairline pt-4 text-[13px] text-steel">
        New here?{" "}
        <Link
          href="/register"
          className="font-semibold text-board underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}
