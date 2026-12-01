'use client'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi'
import { SITES } from '@/lib/sites'
import { Magnetic, easeOut } from './motion/Reveal'
import { getLenis } from '@/lib/motionFrame'

const navItems = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const lenis = getLenis()
    if (lenis) {
      if (open) lenis.stop()
      else lenis.start()
      return () => lenis.start()
    }
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.nav
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: easeOut }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-black/8 bg-[#f8f7f4]/90 text-[#121212] backdrop-blur-md dark:border-white/8 dark:bg-[#0c0c0d]/90 dark:text-[#ececec]'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:px-12">
          <Magnetic strength={10}>
            <a href="/#top" className="text-[15px] font-semibold tracking-tight">
              Swayam Dani
            </a>
          </Magnetic>

          <div className="relative hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onMouseLeave={() => setHovered(null)}
                className={`relative rounded-md px-3 py-2 text-[13px] transition-colors ${
                  scrolled
                    ? 'text-[#5c5c5c] hover:text-[#121212] dark:text-[#a3a3a3] dark:hover:text-[#ececec]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {hovered === item.href && !reduce && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 rounded-md ${
                      scrolled ? 'bg-black/[0.05] dark:bg-white/[0.06]' : 'bg-white/10'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            ))}
            <a
              href={SITES.tutorials.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-1 inline-flex items-center gap-1 rounded-md px-3 py-2 text-[13px] ${
                scrolled
                  ? 'text-[#5c5c5c] hover:text-[#121212] dark:text-[#a3a3a3] dark:hover:text-[#ececec]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Tutorials
              <FiArrowUpRight size={12} />
            </a>
            <a
              href={SITES.blogs.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-[13px] ${
                scrolled
                  ? 'text-[#5c5c5c] hover:text-[#121212] dark:text-[#a3a3a3] dark:hover:text-[#ececec]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Blogs
              <FiArrowUpRight size={12} />
            </a>
            <Magnetic strength={12}>
              <motion.a
                href="/resume"
                className={`ml-3 inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium ${
                  scrolled
                    ? 'bg-[#121212] text-[#f8f7f4] dark:bg-[#ececec] dark:text-[#0c0c0d]'
                    : 'bg-white text-black'
                }`}
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
              >
                Resume
              </motion.a>
            </Magnetic>
          </div>

          <button
            type="button"
            className="p-2 md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-[#f8f7f4] px-6 pt-20 dark:bg-[#0c0c0d] md:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <div className="flex flex-col gap-1 pb-16">
              {[...navItems, { label: 'Tutorials', href: SITES.tutorials.url, external: true }, { label: 'Blogs', href: SITES.blogs.url, external: true }].map((item, i) => (
                <motion.a
                  key={item.href + item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className="border-b border-black/8 py-4 text-3xl tracking-tight dark:border-white/8"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: easeOut }}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="/resume"
                onClick={() => setOpen(false)}
                className="btn btn-solid mt-8 w-fit"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
