import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import { DoubtsProvider } from '@/lib/doubts-context'
import { Header } from '@/components/header'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  title: 'SmartQuery - Doubt Management System',
  description: 'A structured academic doubt management platform for students to submit, browse, and resolve questions.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_inter.variable} ${_jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <DoubtsProvider>
            <div className="flex min-h-screen flex-col bg-background">
              <Header />
              <main className="flex-1">
                {children}
              </main>
            </div>
          </DoubtsProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
