import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Search results — রেলপথ",
}

type SearchParams = Promise<{
  origin?: string
  destination?: string
  departureDate?: string
}>

export default async function TrainsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { origin, destination, departureDate } = await searchParams

  return (
    <>
      <SiteHeader />
      <main id="main" className="min-h-svh bg-cream">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:px-8 md:py-16">
          <p className="text-[13px] font-medium text-steel">Search results</p>
          <h1 className="mt-2 text-[2rem] font-bold leading-tight text-board">
            {origin || "Origin"} to {destination || "Destination"}
          </h1>
          {departureDate && (
            <p className="mt-1 text-[15px] text-steel">{departureDate}</p>
          )}

          <p className="mt-8 max-w-[60ch] text-[15px] leading-[1.75] text-steel">
            The train results screen (SCR-002) is not built yet. This page only
            confirms that the search criteria were submitted.
          </p>

          <Link
            href="/#ticket-search"
            className="mt-8 inline-flex rounded-[2px] bg-board px-5 py-3 text-[14px] font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platform"
          >
            Back to search
          </Link>
        </div>
      </main>
    </>
  )
}
