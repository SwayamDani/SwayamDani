'use client'

import { usePathname } from 'next/navigation'

const LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#map', section: '/projects' },
  { label: 'Blog', href: '/blog', section: '/blog' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Resume', href: '/resume', section: '/resume' },
]

/**
 * Header for every page except home, which has its own.
 * Plain links on purpose: home drives its own hash history, which client-side routing would break.
 */
export default function Navbar() {
  const pathname = usePathname()
  return (
    <header className="z-40 bg-paper lg:sticky lg:top-0">
      <div className="flex flex-wrap items-center justify-between gap-x-10 px-[clamp(1rem,3vw,2.5rem)] py-2">
        <a href="/" className="py-2 font-semibold transition-colors hover:text-accent">
          Swayam Dani
        </a>
        <nav aria-label="Main" className="w-full md:w-auto">
          <ul className="flex justify-between font-medium md:gap-7">
            {LINKS.map(({ label, href, section }) => {
              const active = section && pathname?.startsWith(section)
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`block border-b-2 py-2 transition-colors hover:text-accent ${
                      active ? 'border-accent text-accent' : 'border-transparent'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
