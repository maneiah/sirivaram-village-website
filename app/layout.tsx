import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sirivaram Village - Community & Heritage | Official Website",
  description:
    "Welcome to Sirivaram Village official website. Discover our rich heritage, community events, and local services. Join our growing community today.",
  keywords: "Sirivaram village, community, heritage, local services, village website",
  generator: "v0.app",
  viewport: "width=device-width, initial-scale=1.0",
  robots: "index, follow",
  authors: [{ name: "Sirivaram Village" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sirivaram.village",
    siteName: "Sirivaram Village",
    title: "Sirivaram Village - Community & Heritage",
    description: "Welcome to Sirivaram Village official website. Discover our rich heritage and community.",
    images: [
      {
        url: "/hero-village-landscape.jpg",
        width: 1200,
        height: 630,
        alt: "Sirivaram Village",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sirivaram Village - Community & Heritage",
    description: "Welcome to Sirivaram Village official website",
    images: ["/hero-village-landscape.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#5c3391" />
        <link rel="canonical" href="https://sirivaram.village" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
