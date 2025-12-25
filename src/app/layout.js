'use client'

import './globals.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function RootLayout({ children }) {
  const pathname = usePathname()
  
  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(path)
  }
  
  return (
    <html lang="id">
      <head>
        <title>Blog Next.js Saya</title>
        <meta name="description" content="Belajar Next.js App Router" />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <nav className="p-4 bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg flex gap-2">
          <Link 
            href="/" 
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              isActive('/') 
                ? 'bg-white text-blue-600 font-bold shadow-md' 
                : 'text-white hover:bg-blue-700'
            }`}
          >
            Home
          </Link>
          
          <Link 
            href="/blog" 
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              isActive('/blog')
                ? 'bg-white text-blue-600 font-bold shadow-md'
                : 'text-white hover:bg-blue-700'
            }`}
          >
            Blog
          </Link>
          
          <Link 
            href="/about" 
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              isActive('/about')
                ? 'bg-white text-blue-600 font-bold shadow-md'
                : 'text-white hover:bg-blue-700'
            }`}
          >
            About
          </Link>
        </nav>
        
        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  )
}