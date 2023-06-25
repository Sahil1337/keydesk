'use client'
import { Toaster } from 'react-hot-toast'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-gray-900 text-white"}>
        <Toaster position='top-right' />
        {children}
      </body>
    </html>
  )
}
