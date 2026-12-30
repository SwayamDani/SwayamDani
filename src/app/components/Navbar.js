'use client'

import { usePathname } from 'next/navigation'
import SiteNav from './SiteNav'

/** Header for every page except home, which has its own. */
export default function Navbar() {
  const section = usePathname()?.split('/')[1]
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-paper px-[clamp(1rem,3vw,2.5rem)] py-1 md:py-3">
      <a href="/" className="flex min-h-11 items-center font-semibold transition-colors hover:text-accent">
        Swayam Dani
      </a>
      <SiteNav current={section} />
    </header>
  )
}
