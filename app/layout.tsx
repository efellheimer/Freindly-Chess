import type { Metadata, Viewport } from 'next'
import Header from '@/components/Header'
import { basePath } from '@/lib/paths'
import './globals.css'

export const metadata: Metadata = {
  title: 'Friendly Chess',
  description: 'Short chess lessons, easy puzzles, and a game against the computer. No account.',
  icons: { icon: `${basePath}/favicon.svg` },
}

export const viewport: Viewport = {
  themeColor: '#f3eadb',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="wrap">{children}</main>
        <footer className="foot">No account. Your progress stays on this device.</footer>
      </body>
    </html>
  )
}
