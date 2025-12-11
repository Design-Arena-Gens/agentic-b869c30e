import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'द सीक्रेट - पुस्तक सारांश',
  description: 'रोंडा बर्न द्वारा लिखित "द सीक्रेट" का संपूर्ण सारांश हिंदी में',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
