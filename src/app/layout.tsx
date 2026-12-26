import type { Metadata } from 'next'
import '@/assets/styles/variables/color.css'
import '@/assets/styles/font.css'
import '@/assets/styles/main.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BottomNav from '@/components/BottomNav'

export const metadata: Metadata = {
  title: 'kh1kmatof next',
  description: 'Next.js internet-do‘kon',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}
