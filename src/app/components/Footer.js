'use client'
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail, FiArrowUpRight } from 'react-icons/fi'
import { ECOSYSTEM_NODES, SITES } from '@/lib/sites'
import { Reveal, Stagger, StaggerItem, easeOut } from './motion/Reveal'

const quickLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Resume', href: '/resume' },
]

export default function Footer() {
  const reduce = useReducedMotion()

  return (
    <footer className="border-t border-black/8 dark:border-white/8">
      <div className="hub-shell py-14">
        <Stagger className="mb-12 grid gap-10 md:grid-cols-3" stagger={0.1}>
          <StaggerItem>
            <p className="mb-2 text-[15px] font-semibold tracking-tight">Swayam Dani</p>
            <p className="max-w-xs text-sm leading-relaxed text-[#5c5c5c] dark:text-[#a3a3a3]">
              Portfolio and case studies at {SITES.portfolio.host}.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-4 text-[12px] uppercase tracking-[0.08em] text-[#5c5c5c]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              On this site
            </p>
            <div className="flex flex-col gap-2">
              {quickLinks.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  className="link-quiet w-fit text-sm"
                  whileHover={reduce ? undefined : { x: 4 }}
                  transition={{ delay: 0 }}
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-4 text-[12px] uppercase tracking-[0.08em] text-[#5c5c5c]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              Sites
            </p>
            <div className="flex flex-col gap-2">
              {ECOSYSTEM_NODES.map((node) => (
                <motion.a
                  key={node.id}
                  href={node.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet inline-flex w-fit items-center gap-1 text-sm"
                  whileHover={reduce ? undefined : { x: 4 }}
                >
                  {node.label}
                  <FiArrowUpRight size={12} />
                  {node.comingSoon && <span className="text-[11px] opacity-60">soon</span>}
                </motion.a>
              ))}
            </div>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.1}>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center dark:border-white/10">
            <p className="text-xs text-[#5c5c5c] dark:text-[#a3a3a3]">
              © {new Date().getFullYear()} Swayam Dani
            </p>
            <div className="flex items-center gap-4">
              {[
                { href: 'https://www.linkedin.com/in/swayam-dani-554091299', label: 'LinkedIn', Icon: FiLinkedin },
                { href: 'https://github.com/SwayamDani', label: 'GitHub', Icon: FiGithub },
                { href: 'mailto:sdani@ucsd.edu', label: 'Email', Icon: FiMail },
              ].map(({ href, label, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className="link-quiet"
                  whileHover={reduce ? undefined : { y: -3, scale: 1.12 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
