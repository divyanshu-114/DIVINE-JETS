import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LenisProvider } from '@/components/LenisProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Divine Jets — Private Aviation',
  description: 'Your freedom to enjoy life. Private aviation with over 5,000 missions across 150+ countries.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}
