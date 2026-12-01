import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import SmoothScroll from './components/SmoothScroll'
import ProjectFlight from './components/ProjectFlight'
import Cursor from './components/Cursor'
import Script from 'next/script'

export const metadata = {
  title: 'Swayam Dani',
  description:
    'CS student at UC San Diego. Portfolio, case studies, and projects at swayamdani.com.',
  openGraph: {
    title: 'Swayam Dani',
    description:
      'Portfolio, case studies, and live projects — tutorials, tools, and systems work.',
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
    description: 'Portfolio, case studies, and live projects.',
    images: ['https://swayamdani.com/assets/images/profile.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&f[]=jetbrains-mono@400,500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(t===null&&d)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <Script
          id="cloudflare-analytics"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "c8307c0beb59419a8aac8f45eb964228"}'
        />
      </head>
      <body className="min-h-screen bg-[#f8f7f4] text-[#121212] dark:bg-[#0c0c0d] dark:text-[#ececec]">
        <SmoothScroll>
          <Cursor />
          <ThemeToggle />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ProjectFlight />
        </SmoothScroll>
      </body>
    </html>
  )
}
