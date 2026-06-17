import type { Metadata } from 'next'
import { Hanken_Grotesk, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const sourceSerif = Source_Serif_4({
  variable: '--font-headline',
  subsets: ['latin'],
  weight: ['500', '600']
})

const hankenGrotesk = Hanken_Grotesk({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600']
})

export const metadata: Metadata = {
  title: 'PCR | Professional Certification Reminder',
  description:
    'Manage and monitor your professional credentials with precision.'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${hankenGrotesk.variable}`}
    >
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
