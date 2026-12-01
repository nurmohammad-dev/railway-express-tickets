"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#ticket-search", label: "Find tickets" },
]

function RailMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="size-8 shrink-0"
      fill="none"
    >
      <rect width="32" height="32" rx="3" fill="#f4efe4" />
      <path
        d="M8.5 23.5h6l5-11h6"
        stroke="#0b4a3a"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="23.5" r="2.2" fill="#0b4a3a" />
      <circle
        cx="25.5"
        cy="12.5"
        r="2.2"
        fill="#f4efe4"
        stroke="#0b4a3a"
        strokeWidth="2"
      />
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    firstLinkRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-board text-cream">
      <a
        href="#ticket-search"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[2px] focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-board"
      >
        Skip to search
      </a>

      <div
        className={cn(
          "mx-auto flex h-[60px] max-w-[1200px] items-center gap-4 px-4 transition-[height] duration-200 motion-reduce:transition-none sm:px-6 md:gap-8 md:px-8",
          compact ? "md:h-[60px]" : "md:h-[72px]"
        )}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-[2px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-platform"
        >
          <RailMark />
          <span className="flex flex-col leading-none">
            <span lang="bn" className="text-[19px] font-semibold tracking-tight">
              রেলপথ
            </span>
            <span
              lang="en"
              className="mt-1 text-[10px] font-medium tracking-[0.09em] text-cream/75"
            >
              Railpath
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-[2px] px-3 py-2 text-[15px] font-medium outline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-platform",
                  active ? "text-cream" : "text-cream/75"
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-platform"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link
            href="/sign-in"
            className="rounded-[2px] px-3 py-2 text-[15px] font-medium text-cream/85 outline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-platform"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-[2px] bg-cream px-4 py-2.5 text-[14px] font-semibold text-board outline-offset-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-platform"
          >
            Create account
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="ml-auto inline-flex size-11 items-center justify-center rounded-[2px] text-cream outline-offset-2 hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-platform md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-cream/15 bg-board px-4 pb-5 pt-1 md:hidden"
      >
        <nav aria-label="Main" className="flex flex-col">
          {NAV_ITEMS.map((item, index) => (
            <Link
              key={item.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={
                item.href === "/" && pathname === "/" ? "page" : undefined
              }
              className="border-b border-cream/10 py-3.5 text-[16px] font-medium text-cream outline-offset-2 focus-visible:outline-2 focus-visible:outline-platform aria-[current=page]:text-white aria-[current=page]:font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-5 flex flex-col gap-2">
          <Link
            href="/register"
            className="rounded-[2px] bg-cream px-4 py-3 text-center text-[15px] font-semibold text-board outline-offset-2 focus-visible:outline-2 focus-visible:outline-platform"
          >
            Create account
          </Link>
          <Link
            href="/sign-in"
            className="rounded-[2px] border border-cream/30 px-4 py-3 text-center text-[15px] font-semibold text-cream outline-offset-2 focus-visible:outline-2 focus-visible:outline-platform"
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  )
}
