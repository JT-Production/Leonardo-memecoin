import type React from "react"
import type { Metadata } from "next"
import { Fredoka as Fredoka_One, Fredoka } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const fredokaOne = Fredoka_One({ weight: "400", subsets: ["latin"] })
const fredoka = Fredoka({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Flaming Leonardo - $LEONARDO Memecoin on Solana",
  description: "The OG Flaming Leonardo meme on Solana - from the 2014 4chan classic. Join the revolution.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${fredoka.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
