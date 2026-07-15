import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Bikroy | Buy & Sell Anything - Your Local Marketplace',
  description: 'Discover Bikroy - the leading marketplace for buying and selling anything locally. Browse thousands of items including electronics, furniture, vehicles, fashion and more. Safe, secure peer-to-peer transactions.',
  keywords: 'bikroy, buy and sell, marketplace, classified ads, local marketplace, used items, electronics, furniture, vehicles',
  authors: [{ name: 'Bikroy' }],
  creator: 'Bikroy',
  publisher: 'Bikroy',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bikroy.com',
    title: 'Bikroy | Buy & Sell Anything',
    description: 'Your local marketplace for buying and selling anything. Join thousands of users trading safely on Bikroy.',
    siteName: 'Bikroy',
    images: [
      {
        url: 'https://bikroy.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bikroy - Your Local Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bikroy | Buy & Sell Anything',
    description: 'Your local marketplace for buying and selling anything.',
    images: ['https://bikroy.com/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  alternates: {
    canonical: 'https://bikroy.com',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fbfd' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1419' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
