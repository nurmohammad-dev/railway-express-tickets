import { SiteHeader } from "@/components/site-header"
import { TicketSearch } from "@/components/ticket-search"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="min-h-svh bg-cream">
        <section aria-labelledby="hero-heading">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="lg:col-span-6 lg:pt-1">
              <h1
                id="hero-heading"
                lang="bn"
                className="text-[2rem] font-extrabold leading-[1.28] tracking-[-0.01em] text-board sm:text-[2.4rem] lg:text-[2.5rem] xl:text-[3rem]"
              >
                টিকিটের জন্য আর
                <br />
                লাইনে দাঁড়াতে হবে না
              </h1>
              <p
                lang="en"
                className="mt-5 max-w-[44ch] text-[15px] leading-[1.75] text-steel sm:text-base"
              >
                Search intercity trains across Bangladesh. Pay in BDT and get
                your booking reference by email.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto w-full max-w-[680px] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 bg-board sm:translate-x-3 sm:translate-y-3"
                />
                <TicketSearch />
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="h-[6px] bg-platform" />
        </section>
      </main>
    </>
  )
}
