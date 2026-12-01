"use client"

import { useId, useState, type FormEvent } from "react"
import { ArrowLeftRight } from "lucide-react"

import { cn } from "@/lib/utils"

const POPULAR_JOURNEYS = [
  ["Dhaka", "Chattogram"],
  ["Dhaka", "Sylhet"],
  ["Dhaka", "Rajshahi"],
] as const

type FieldErrors = {
  origin?: string
  destination?: string
  departureDate?: string
}

const inputClasses =
  "mt-2 h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 text-[17px] font-medium text-ink placeholder:text-steel/55 transition-colors focus:border-board focus:outline-none focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-board"

export function TicketSearch() {
  const ids = useId()
  const [origin, setOrigin] = useState("")
  const [destination, setDestination] = useState("")
  const [departureDate, setDepartureDate] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})

  function swapStations() {
    setOrigin(destination)
    setDestination(origin)
    setErrors((current) => ({
      ...current,
      origin: undefined,
      destination: undefined,
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const nextErrors: FieldErrors = {}

    if (!origin.trim()) nextErrors.origin = "Enter an origin station."
    if (!destination.trim())
      nextErrors.destination = "Enter a destination station."
    if (!departureDate) nextErrors.departureDate = "Choose a journey date."

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault()
    }
  }

  return (
    <form
      id="ticket-search"
      action="/trains"
      method="get"
      onSubmit={handleSubmit}
      noValidate
      tabIndex={-1}
      aria-label="Train search"
      className="relative scroll-mt-28 border border-board/15 bg-ticket p-5 sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-[1fr_auto_1fr] sm:items-end sm:gap-3">
        <div>
          <label
            htmlFor={`${ids}-origin`}
            className="flex flex-col gap-0.5"
          >
            <span
              lang="bn"
              className="text-[13px] font-semibold tracking-tight text-board"
            >
              কোথা থেকে
            </span>
            <span lang="en" className="text-[11px] leading-none text-steel">
              From
            </span>
          </label>
          <input
            id={`${ids}-origin`}
            name="origin"
            type="text"
            autoComplete="off"
            placeholder="Dhaka"
            value={origin}
            onChange={(event) => {
              setOrigin(event.target.value)
              setErrors((current) => ({ ...current, origin: undefined }))
            }}
            aria-invalid={Boolean(errors.origin)}
            aria-describedby={errors.origin ? `${ids}-origin-error` : undefined}
            className={cn(
              inputClasses,
              errors.origin && "border-signal focus:border-signal"
            )}
          />
          {errors.origin && (
            <p
              id={`${ids}-origin-error`}
              role="alert"
              className="mt-2 text-xs font-medium text-signal"
            >
              {errors.origin}
            </p>
          )}
        </div>

        <div className="flex items-center gap-0 sm:pb-3">
          <span aria-hidden="true" className="hidden h-px w-2 bg-board/25 sm:block" />
          <button
            type="button"
            onClick={swapStations}
            aria-label="Swap origin and destination"
            className="inline-flex size-10 items-center justify-center rounded-full border border-board/25 bg-ticket text-board transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-board"
          >
            <ArrowLeftRight className="size-4" />
          </button>
          <span aria-hidden="true" className="hidden h-px w-2 bg-board/25 sm:block" />
          <span aria-hidden="true" className="h-px flex-1 bg-board/20 sm:hidden" />
        </div>

        <div>
          <label
            htmlFor={`${ids}-destination`}
            className="flex flex-col gap-0.5"
          >
            <span
              lang="bn"
              className="text-[13px] font-semibold tracking-tight text-board"
            >
              কোথায় যাবেন
            </span>
            <span lang="en" className="text-[11px] leading-none text-steel">
              To
            </span>
          </label>
          <input
            id={`${ids}-destination`}
            name="destination"
            type="text"
            autoComplete="off"
            placeholder="Chattogram"
            value={destination}
            onChange={(event) => {
              setDestination(event.target.value)
              setErrors((current) => ({ ...current, destination: undefined }))
            }}
            aria-invalid={Boolean(errors.destination)}
            aria-describedby={
              errors.destination ? `${ids}-destination-error` : undefined
            }
            className={cn(
              inputClasses,
              errors.destination && "border-signal focus:border-signal"
            )}
          />
          {errors.destination && (
            <p
              id={`${ids}-destination-error`}
              role="alert"
              className="mt-2 text-xs font-medium text-signal"
            >
              {errors.destination}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 sm:grid sm:grid-cols-[minmax(0,240px)_1fr] sm:items-end sm:gap-3">
        <div>
          <label
            htmlFor={`${ids}-date`}
            className="flex flex-col gap-0.5"
          >
            <span
              lang="bn"
              className="text-[13px] font-semibold tracking-tight text-board"
            >
              যাত্রার তারিখ
            </span>
            <span lang="en" className="text-[11px] leading-none text-steel">
              Journey date
            </span>
          </label>
          <input
            id={`${ids}-date`}
            name="departureDate"
            type="date"
            value={departureDate}
            onChange={(event) => {
              setDepartureDate(event.target.value)
              setErrors((current) => ({ ...current, departureDate: undefined }))
            }}
            aria-invalid={Boolean(errors.departureDate)}
            aria-describedby={
              errors.departureDate
                ? `${ids}-date-error`
                : `${ids}-date-hint`
            }
            className={cn(
              inputClasses,
              "[color-scheme:light]",
              errors.departureDate && "border-signal focus:border-signal"
            )}
          />
          {errors.departureDate ? (
            <p
              id={`${ids}-date-error`}
              role="alert"
              className="mt-2 text-xs font-medium text-signal"
            >
              {errors.departureDate}
            </p>
          ) : (
            <p id={`${ids}-date-hint`} className="mt-2 text-xs text-steel">
              Bangladesh time
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-4 inline-flex h-14 w-full flex-col items-center justify-center rounded-[2px] bg-board px-6 text-cream transition-colors hover:bg-[#0d5a47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platform sm:mt-0"
        >
          <span lang="bn" className="text-[15px] font-semibold leading-none">
            ট্রেন খুঁজুন
          </span>
          <span
            lang="en"
            className="mt-1 text-[11px] font-medium leading-none text-cream/70"
          >
            Search trains
          </span>
        </button>
      </div>

      <p className="mt-3 text-xs text-steel">Search without an account.</p>

      <div className="mt-5 border-t border-hairline pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-[11px] font-medium text-steel xl:mr-1 xl:w-auto">
            Popular journeys
          </span>
          {POPULAR_JOURNEYS.map(([from, to]) => (
            <button
              key={`${from}-${to}`}
              type="button"
              onClick={() => {
                setOrigin(from)
                setDestination(to)
                setErrors({})
              }}
              className="rounded-[2px] border border-hairline px-2.5 py-1.5 text-[12px] font-medium text-board transition-colors hover:border-board/40 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-board"
            >
              {from} to {to}
            </button>
          ))}
        </div>
      </div>
    </form>
  )
}
