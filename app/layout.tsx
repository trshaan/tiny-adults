import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import "./globals.css"

const nunito = Nunito({ 
  subsets: ["latin"],
  weight: ["400", "700", "900"]
})

export const metadata: Metadata = {
  title: "Tiny Adults",
  description: "Personalised gifts for little ones",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={nunito.className}>{children}</body>
    </html>
  )
}