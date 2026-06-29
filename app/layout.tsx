import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import { GeistPixelGrid } from 'geist/font/pixel'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'ANKA — Bare-Metal GPU Compute for AI',
  description:
    'ANKA is the deterministic GPU cloud for training and inference. On-demand H100, A100, and L40S instances. Sub-millisecond interconnect, transparent pricing, and full operational control.',
  generator: 'v0.app',
  keywords: [
    'GPU cloud',
    'AI infrastructure',
    'H100 instances',
    'bare metal GPU',
    'inference compute',
    'model training',
  ],
  openGraph: {
    type: 'website',
    title: 'ANKA — Bare-Metal GPU Compute for AI',
    description:
      'The deterministic GPU cloud for training and inference. On-demand H100, A100, and L40S instances with transparent pricing.',
    siteName: 'ANKA',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f0f0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${GeistPixelGrid.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-mono antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
