"use client"

import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export const authInputClasses =
  "mt-2 h-11 w-full rounded-[2px] border border-ink/25 bg-ticket px-3 text-[15px] text-ink outline-none transition-colors placeholder:text-steel/50 focus:border-board focus:ring-2 focus:ring-board/15"

type AuthFieldProps = {
  id: string
  name: string
  type: "text" | "email" | "password"
  labelBn: string
  labelEn: string
  value: string
  onChange: (value: string) => void
  className?: string
  error?: string
  hint?: string
  autoComplete?: string
  placeholder?: string
  inputMode?: "text" | "email"
  spellCheck?: boolean
  /** Extra control aligned with the label row, e.g. a show/hide toggle. */
  labelAction?: ReactNode
}

export function AuthField({
  id,
  name,
  type,
  labelBn,
  labelEn,
  value,
  onChange,
  className,
  error,
  hint,
  autoComplete,
  placeholder,
  inputMode,
  spellCheck,
  labelAction,
}: AuthFieldProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined

  return (
    <div className={className}>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="flex flex-col gap-0.5">
          <span lang="bn" className="text-[13px] font-semibold text-board">
            {labelBn}
          </span>
          <span lang="en" className="text-[11px] leading-none text-steel">
            {labelEn}
          </span>
        </label>
        {labelAction}
      </div>

      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        spellCheck={spellCheck}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          authInputClasses,
          error && "border-signal focus:border-signal focus:ring-signal/20"
        )}
      />

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-[12px] font-medium text-signal"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12px] text-steel">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function PasswordToggle({
  targetId,
  shown,
  onToggle,
}: {
  targetId: string
  shown: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={shown}
      aria-controls={targetId}
      onClick={onToggle}
      className="mb-0.5 rounded-[2px] text-[11px] font-semibold text-board outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-board"
    >
      {shown ? "Hide" : "Show"}
    </button>
  )
}

export function AuthSubmitButton({
  pending,
  labelBn,
  labelEn,
  pendingLabelBn,
  pendingLabelEn,
}: {
  pending: boolean
  labelBn: string
  labelEn: string
  pendingLabelBn: string
  pendingLabelEn: string
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="mt-6 inline-flex h-14 w-full flex-col items-center justify-center rounded-[2px] bg-board px-6 text-cream transition-colors hover:bg-[#0d5a47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-board disabled:cursor-not-allowed disabled:opacity-70"
    >
      <span lang="bn" className="text-[15px] font-semibold leading-none">
        {pending ? pendingLabelBn : labelBn}
      </span>
      <span
        lang="en"
        className="mt-1 text-[11px] font-medium leading-none text-cream/75"
      >
        {pending ? pendingLabelEn : labelEn}
      </span>
    </button>
  )
}
