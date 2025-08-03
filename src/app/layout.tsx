import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Yash Pannu - Django Backend Developer',
  description: 'Personal portfolio of Yash Pannu - Django Developer, Backend Engineer, and Problem Solver',
  keywords: 'Django, Python, Backend Developer, Full Stack, PostgreSQL, React',
  authors: [{ name: 'Yash Pannu' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-dark-navy text-light-gray antialiased`}>
        {children}
      </body>
    </html>
  )
}
