import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Script from 'next/script'
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
})
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-plex-mono' })

export const metadata = {
  title: 'Swayam Dani',
  description:
    'Computer science student at UC San Diego. I build backends for AI systems.',
  openGraph: {
    title: 'Swayam Dani',
    description:
      'Projects, case studies and resume. Computer science at UC San Diego.',
    url: 'https://swayamdani.com',
    siteName: 'Swayam Dani',
    type: 'website',
    images: [
      {
        url: 'https://swayamdani.com/assets/images/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Swayam Dani',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swayam Dani',
    description: 'Projects, case studies and resume.',
    images: ['https://swayamdani.com/assets/images/profile.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Script
          id="cloudflare-analytics"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "c8307c0beb59419a8aac8f45eb964228"}'
        />
      </body>
    </html>
  )
}
