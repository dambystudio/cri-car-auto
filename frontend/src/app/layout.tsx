import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Cri-Car Auto - Concessionaria Auto Usate e Nuove',
    template: '%s | Cri-Car Auto'
  },
  description: 'La tua concessionaria di fiducia per auto usate e nuove. Qualità, trasparenza e professionalità al servizio dei nostri clienti.',
  keywords: ['auto usate', 'auto nuove', 'concessionaria', 'finanziamenti', 'assicurazioni', 'Milano'],
  authors: [{ name: 'Cri-Car Auto' }],
  creator: 'Cri-Car Auto',
  publisher: 'Cri-Car Auto',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://cri-car-auto.it'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: 'https://cri-car-auto.it',
    title: 'Cri-Car Auto - Concessionaria Auto Usate e Nuove',
    description: 'La tua concessionaria di fiducia per auto usate e nuove. Qualità, trasparenza e professionalità al servizio dei nostri clienti.',
    siteName: 'Cri-Car Auto',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cri-Car Auto - Concessionaria Auto Usate e Nuove',
    description: 'La tua concessionaria di fiducia per auto usate e nuove. Qualità, trasparenza e professionalità al servizio dei nostri clienti.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
