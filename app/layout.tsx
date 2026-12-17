import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JPX Solutions — Software Engineering & Digital Products',
  description: 'JPX Solutions is a software engineering team based in Davao City, Philippines, building modern web applications, business systems, and digital products.',
  metadataBase: new URL('https://jpxsolution.tech'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'JPX Solutions — Software Engineering & Digital Products',
    description: 'Modern web applications, business systems, and digital products built by the JPX Solutions engineering team.',
    type: 'website',
    locale: 'en_PH',
    url: 'https://jpxsolution.tech',
    siteName: 'JPX Solutions',
  },
  icons: {
    icon: '/Bold Geometric Logo for JPX Solution-2/image.png',
    shortcut: '/Bold Geometric Logo for JPX Solution-2/image.png',
    apple: '/Bold Geometric Logo for JPX Solution-2/image.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`,
          }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
