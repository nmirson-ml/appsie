import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Appsie - AI Mobile App Generator',
  description: 'Generate native mobile apps with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}