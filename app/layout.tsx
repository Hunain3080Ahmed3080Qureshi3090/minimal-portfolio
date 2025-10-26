import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: "Hunain Ahmed - Front-End Developer Portfolio",
  description:
    "Portfolio of Hunain Ahmed, a Front-End Developer passionate about crafting responsive, user-focused web interfaces and modern UI experiences.",
  icons: {
    icon: "/url_logo.png", // Make sure the file is in the 'public' folder
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
