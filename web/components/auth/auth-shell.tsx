import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-cream">
      <header className="bg-cream">
        <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-[2px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-board"
          >
            <BrandMark tone="dark" />
            <span className="flex flex-col leading-none">
              <span
                lang="bn"
                className="text-[18px] font-semibold tracking-tight text-board"
              >
                রেলপথ
              </span>
              <span
                lang="en"
                className="mt-1 text-[10px] font-medium tracking-[0.09em] text-steel"
              >
                Railpath
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-[2px] px-2 py-2 text-[14px] font-medium text-board outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-board"
          >
            Back to home
          </Link>
        </div>
      </header>

      <div aria-hidden="true" className="h-[6px] bg-platform" />

      <main
        id="main"
        className="flex flex-1 items-start justify-center px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="w-full max-w-[460px]">{children}</div>
      </main>
    </div>
  )
}
