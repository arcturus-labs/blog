import Script from 'next/script'
import './globals.css'

export const metadata = {
  title: 'Property Search',
  description: 'Real estate property search application',
}

// Shared Arcturus Labs subscribe prompt. Override locally via .env.local, e.g.
// NEXT_PUBLIC_SUBSCRIBE_WIDGET_URL=http://localhost:8799/widget.js
const WIDGET_URL =
  process.env.NEXT_PUBLIC_SUBSCRIBE_WIDGET_URL || 'https://kit.arcturus-labs.com/widget.js'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src={WIDGET_URL} strategy="afterInteractive" />
      </body>
    </html>
  )
}
