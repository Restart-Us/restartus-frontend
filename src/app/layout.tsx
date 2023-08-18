import './globals.css'
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', })
const plusjakartasans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta-sans', })

export const metadata: Metadata = {
  title: 'RestartUs: The One-Stop Solution Portal &#8211; RestartUs Portugal: entre e comece a evoluir',
  description: 'The One-Stop Solution Portal &#8211; RestartUs Portugal: entre e comece a evoluir',
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${plusjakartasans.className}`}>{children}</body>
    </html>
  )
}
