"use client"

import { useId, useRef, useState, type FormEvent } from "react"
import Link from "next/link"

import {
  AuthField,
  AuthSubmitButton,
  PasswordToggle,
} from "@/components/auth/auth-field"
import { authClient } from "@/lib/auth-client"

type FieldName = "name" | "email" | "password"
type FieldErrors = Partial<Record<FieldName, string>>

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()

  if (!name) errors.name = "Enter your full name."
  else if (name.length < 2) errors.name = "Enter at least 2 characters."

  if (!email) errors.email = "Enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address."

  if (!values.password) errors.password = "Choose a password."
  else if (values.password.length < 8)
    errors.password = "Use at least 8 characters."

  return errors
}

function messageForError(error: { code?: string; message?: string }): string {
  const code = (error.code ?? "").toUpperCase()
  const text = (error.message ?? "").toLowerCase()

  if (code.includes("USER_ALREADY_EXISTS") || text.includes("already exists"))
    return "An account with this email already exists. Sign in instead."
  if (code.includes("INVALID_EMAIL") || text.includes("invalid email"))
    return "Enter a valid email address."
  if (code.includes("PASSWORD") || text.includes("password"))
    return "Use a password of at least 8 characters."

  return "We couldn't create your account. Try again in a moment."
}

export function SignupForm() {
  const ids = useId()
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [createdEmail, setCreatedEmail] = useState<string | null>(null)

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
      const firstInvalid = (["name", "email", "password"] as const).find(
        (field) => nextErrors[field]
      )
      if (firstInvalid) {
        document.getElementById(`${ids}-${firstInvalid}`)?.focus()
      }
      return
    }

    setPending(true)

    try {
      const { error } = await authClient.signUp.email({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        // `role` is intentionally never sent: it is server-owned and defaults
        // to PASSENGER inside the Better Auth configuration.
      })

      if (error) {
        setFormError(
          messageForError(error as { code?: string; message?: string })
        )
        return
      }

      setCreatedEmail(values.email.trim())
      requestAnimationFrame(() => successHeadingRef.current?.focus())
    } catch {
      setFormError(
        "We couldn't reach the server. Check your connection and try again."
      )
    } finally {
      setPending(false)
    }
  }

  if (createdEmail) {
    return (
      <div>
        <h1
          ref={successHeadingRef}
          tabIndex={-1}
          lang="bn"
          className="text-[1.75rem] font-bold leading-[1.3] text-board outline-none sm:text-[2rem]"
        >
          অ্যাকাউন্ট তৈরি হয়েছে
        </h1>
        <p
          lang="en"
          className="mt-3 break-words text-[15px] leading-[1.75] text-steel"
        >
          Your account is ready. You are signed in as{" "}
          <span className="font-semibold text-ink">{createdEmail}</span>.
        </p>
        <p lang="en" className="mt-2 text-[13px] leading-[1.7] text-steel">
          Use this email and your password to sign in next time.
        </p>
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
      </div>
    )
  }

  return (
    <div>
      <h1
        lang="bn"
        className="text-[1.75rem] font-bold leading-[1.3] tracking-[-0.01em] text-board sm:text-[2rem]"
      >
        অ্যাকাউন্ট তৈরি করুন
      </h1>
      <p lang="en" className="mt-2 text-[14px] leading-[1.7] text-steel">
        Create a passenger account to book tickets and keep every booking
        reference.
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
          id={`${ids}-name`}
          name="name"
          type="text"
          labelBn="পূর্ণ নাম"
          labelEn="Full name"
          autoComplete="name"
          placeholder="Nusrat Jahan"
          value={values.name}
          onChange={(value) => update("name", value)}
          error={errors.name}
        />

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
          className="mt-5"
        />

        <AuthField
          id={`${ids}-password`}
          name="password"
          type={showPassword ? "text" : "password"}
          labelBn="পাসওয়ার্ড"
          labelEn="Password"
          autoComplete="new-password"
          value={values.password}
          onChange={(value) => update("password", value)}
          error={errors.password}
          hint="At least 8 characters."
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
          labelBn="অ্যাকাউন্ট খুলুন"
          labelEn="Create account"
          pendingLabelBn="অ্যাকাউন্ট তৈরি হচ্ছে…"
          pendingLabelEn="Creating account…"
        />
      </form>

      <p
        lang="en"
        className="mt-4 border-t border-hairline pt-4 text-[12px] leading-[1.65] text-steel"
      >
        Everyone starts as a passenger. Operator and admin accounts are created
        by an admin.
      </p>

      <p lang="en" className="mt-4 text-[13px] text-steel">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-board underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}
