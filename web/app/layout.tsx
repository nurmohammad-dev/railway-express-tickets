import type { Metadata, Viewport } from "next"
import { Anek_Bangla } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const anekBangla = Anek_Bangla({
  subsets: ["bengali", "latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "রেলপথ — Bangladesh train tickets",
  description:
    "Search intercity trains across Bangladesh, pay in BDT, and get your booking reference by email.",
}

export const viewport: Viewport = {
  themeColor: "#0b4a3a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="bn"
      className={cn("antialiased font-sans", anekBangla.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
