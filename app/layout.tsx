import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Dancing_Script } from 'next/font/google'
import './globals.css'

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-welcome',
})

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
    icon: [{ url: '/favicon.png?v=2', type: 'image/png' }],
    shortcut: '/favicon.png?v=2',
    apple: '/apple-icon.png?v=2',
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
      <body className={`${dancingScript.variable} antialiased`}>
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
