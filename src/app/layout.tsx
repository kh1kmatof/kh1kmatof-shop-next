import type { Metadata } from 'next'
import '@/assets/styles/variables/color.css'
import '@/assets/styles/font.css'
import '@/assets/styles/main.css'

export const metadata: Metadata = {
  title: 'kh1kmatof-shop',
  description: 'Internet-do‘kon',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  )
}