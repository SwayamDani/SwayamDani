'use client'

import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'projects', label: 'Projects', hash: '#map' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
  { id: 'resume', label: 'Resume', href: '/resume' },
]

/**
 * Main menu: a row of links, or a Menu button on narrow screens.
 * Plain links on purpose: home drives its own hash history, which client-side routing would break.
 */
export default function SiteNav({ current, onHome = false }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (!navRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const onKeyDown = (e) => {
    if (e.key !== 'Escape' || !open) return
    // Close only the menu, not the case study behind it.
    e.stopPropagation()
    setOpen(false)
    buttonRef.current.focus()
  }

  return (
    <nav ref={navRef} aria-label="Main" className="pointer-events-auto font-medium" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="-mr-3 min-h-11 px-3 md:hidden"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul
        id="site-menu"
        className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-rule bg-paper px-[clamp(1rem,3vw,2.5rem)] pb-4 md:static md:flex md:gap-7 md:border-0 md:bg-transparent md:p-0`}
      >
        {LINKS.map(({ id, label, hash, href }) => (
          <li key={id} className="border-t border-rule md:border-0">
            <a
              href={href || (onHome ? hash : `/${hash}`)}
              aria-current={id === current ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={`flex min-h-13 items-center border-accent text-xl transition-colors hover:text-accent md:min-h-11 md:border-b-2 md:text-base ${
                id === current ? 'text-accent' : 'md:border-transparent'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
