import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ClientAuthProvider } from '@/components/ClientAuthProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'Ghumo | Your Smart Travel Companion',
  description: 'Plan less, explore more with Ghumo – AI that builds personalized day-by-day travel itineraries, smart budgets, and contextual tips.',
  keywords: ['ghumo', 'travel', 'itinerary', 'AI', 'planner', 'vacation', 'trip planning'],
  authors: [{ name: 'Ghumo Team' }],
  openGraph: {
    title: 'Ghumo – AI Travel Planner',
    description: 'Ghumo creates intelligent, personalized itineraries so you can explore more.',
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ghumo – AI Travel Planner',
    description: 'Ghumo creates intelligent, personalized itineraries so you can explore more.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <ErrorBoundary>
          <ClientAuthProvider>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </ClientAuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
