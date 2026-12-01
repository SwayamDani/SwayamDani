'use client'
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal, easeOut } from './motion/Reveal'

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="section-pad border-t border-black/8 dark:border-white/8 scroll-mt-20">
      <div className="hub-shell grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="kicker mb-4">About</p>
          <h2 className="subhead mb-6">Background</h2>
          <div className="body-lg space-y-4">
            <p>
              I&apos;m a CS student at UC San Diego (3.65 GPA) with coursework in
              algorithms, systems programming, cybersecurity, databases, and ethics in technology.
            </p>
            <p>
              At HandsInTech I built a proprietary political strategy generator end to end —
              LoRA-adapted LLaMA 3.1-8B, a RAG pipeline, and a production API — from data
              collection through delivery.
            </p>
            <p>
              I care about making model capability useful in real systems: reliable backends,
              clear interfaces, and security that doesn&apos;t get bolted on later.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-black/10 pt-8 dark:border-white/10">
            {[
              { value: '3.65', label: 'GPA' },
              { value: '3+', label: 'Years coding' },
              { value: '15+', label: 'Projects shipped' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-medium tracking-tight">{value}</div>
                <div className="mt-1 text-xs text-[#5c5c5c] dark:text-[#a3a3a3]">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-solid">Contact</a>
            <Link href="/resume" className="btn btn-ghost">Resume</Link>
          </div>
        </Reveal>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          initial={reduce ? false : { opacity: 0, y: 36, clipPath: 'inset(12% 12% 12% 12% round 1.25rem)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 1.25rem)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: easeOut }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#eceae4] dark:bg-[#1a1a1c]">
            <Image
              src="/assets/images/profile.jpg"
              alt="Swayam Dani"
              fill
              sizes="(max-width: 768px) 80vw, 400px"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
