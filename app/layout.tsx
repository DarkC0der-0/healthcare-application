import React from "react"
import type { Metadata } from "next"
import { Inter, Roboto, Work_Sans } from "next/font/google"
import "./globals.css"

// Work Sans - Apple-style display font alternative
const workSans = Work_Sans({ 
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

// Roboto - Samsung-style font
const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
  weight: ["300", "400", "500", "700"],
})

// Inter as a clean, neutral option
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Healthcare Appointment App",
  description: "A modern healthcare appointment booking and management application",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${workSans.variable} ${roboto.variable} ${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
