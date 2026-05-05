import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Receipt Email Designer — Custom Branded Receipts',
  description: 'Visual editor to customize Stripe receipt emails with branding, logos, and custom messaging without coding.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b0875b5d-5828-45b6-899e-ca86e6b1d323"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
