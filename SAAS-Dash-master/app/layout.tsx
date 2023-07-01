'use client'
import { Toaster } from 'react-hot-toast'
import { Inter } from 'next/font/google'
import NextRouter from 'next/router'
import './globals.css'
import AdminContext from '../context/admin'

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
        <AdminContext.Provider value={{}}>
          {children}
        </AdminContext.Provider>
      </body>
    </html>
  )
}
