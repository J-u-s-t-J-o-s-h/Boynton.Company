import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Boynton Holdings | Command Network',
  description: 'Precision. Power. Purpose. The Boynton Holdings Network.',
  keywords: ['Boynton Holdings', 'Boynton Dynamics', 'AeroScout Services', 'RegsGPT'],
  authors: [{ name: 'Boynton Holdings' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-tactical-black text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}

