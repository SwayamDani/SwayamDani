'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FiCalendar, FiMapPin, FiChevronDown } from 'react-icons/fi'
import { Reveal, RevealWords, easeOut } from './motion/Reveal'

const experiences = [
  {
    id: 1,
    role: 'AI/ML Intern',
    company: 'HandsInTech',
    location: 'Mumbai, India',
    duration: 'June 2025 – Sep 2025',
    description:
      'Developing proprietary AI-powered political strategy generator using advanced LLM techniques and RAG architecture.',
    responsibilities: [
      'Solely built a proprietary political strategy generator using LoRA-adapted LLaMA 3.1-8B and RAG architecture',
      'Fine-tuned domain-specific models with real-time crawled data from Maharashtra Vidhan Sabha ground research',
      'Engineered a FastAPI backend with async LLM serving, SQLite analytics, and session-aware multi-source intelligence correlation',
      'Implemented advanced prompt engineering and retrieval-augmented generation for accurate policy recommendations',
    ],
    skills: ['Python', 'LLaMA', 'RAG', 'FastAPI', 'SQLite', 'LoRA', 'LLM Fine-tuning'],
  },
  {
    id: 2,
    role: 'Marketing Operations Intern',
    company: 'BCOE, UC Riverside',
    location: 'Riverside, CA',
    duration: 'Jul 2025 – Sep 2025',
    description: 'Audited and redesigned Monday.com workflows to streamline project management.',
    responsibilities: [
      'Audited and redesigned Monday.com workflows to streamline project management',
      'Created dashboards, templates, and training resources to boost team efficiency',
    ],
    skills: ['Monday.com', 'Project Management', 'Process Optimization', 'Documentation'],
  },
  {
    id: 3,
    role: 'Engineering Ambassador',
    company: 'BCOE, UC Riverside',
    location: 'Riverside, CA',
    duration: 'April 2024 – June 2025',
    description: 'Represented the College of Engineering at outreach events and on official social media platforms.',
    responsibilities: [
      'Represented the College of Engineering at outreach and recruitment events',
      'Assisted in planning and executing campus events',
      'Appeared as a student face on official social media platforms',
    ],
    skills: ['Presentation', 'Technical Communication', 'Leadership', 'Event Planning'],
  },
]

export default function Experience() {
  const [activeId, setActiveId] = useState(null)
  const reduce = useReducedMotion()

  return (
    <div className="section-pad border-t border-black/8 dark:border-white/8">
      <div className="hub-shell max-w-3xl">
        <Reveal>
          <p className="kicker mb-4">Experience</p>
        </Reveal>
        <RevealWords
          as="h2"
          className="subhead mb-4"
          delay={0.05}
          inView
          text="Where I've worked"
        />
        <Reveal delay={0.15} className="body-lg mb-12 max-w-xl">
          Roles focused on shipping systems, not slide decks.
        </Reveal>

        <div className="relative">
          <motion.div
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-[#1d4ed8]/35 dark:bg-[#93b4ff]/35"
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: easeOut }}
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="relative pl-12"
                initial={reduce ? false : { opacity: 0, x: -36, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: easeOut }}
                viewport={{ once: true, margin: '-8% 0px' }}
              >
                <motion.div
                  className={`absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    activeId === exp.id
                      ? 'border-[#1d4ed8] bg-[#1d4ed8]/10'
                      : 'border-black/15 bg-[#f8f7f4] dark:border-white/15 dark:bg-[#0c0c0d]'
                  }`}
                  animate={
                    activeId === exp.id && !reduce
                      ? { scale: [1, 1.12, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.45 }}
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activeId === exp.id ? 'bg-[#1d4ed8]' : 'bg-black/25 dark:bg-white/25'
                    }`}
                  />
                </motion.div>

                <motion.div
                  layout
                  className={`panel cursor-pointer p-5 ${
                    activeId === exp.id ? 'border-[#1d4ed8]/40' : ''
                  }`}
                  whileHover={reduce ? undefined : { y: -3, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={() => setActiveId(activeId === exp.id ? null : exp.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-0.5 text-base font-medium tracking-tight">{exp.role}</h3>
                      <h4 className="mb-3 text-sm text-[#1d4ed8] dark:text-[#93b4ff]">{exp.company}</h4>
                      <div className="flex flex-wrap gap-4 font-mono text-xs text-[#5c5c5c]">
                        <span className="flex items-center gap-1.5">
                          <FiCalendar size={12} /> {exp.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiMapPin size={12} /> {exp.location}
                        </span>
                      </div>
                    </div>
                    <motion.span
                      animate={{ rotate: activeId === exp.id ? 180 : 0 }}
                      transition={{ duration: 0.35 }}
                      className={activeId === exp.id ? 'text-[#1d4ed8]' : 'text-[#5c5c5c]'}
                    >
                      <FiChevronDown size={18} />
                    </motion.span>
                  </div>

                  <AnimatePresence initial={false}>
                    {activeId === exp.id && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: easeOut }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 border-t border-black/10 pt-4 text-sm leading-relaxed text-[#5c5c5c] dark:border-white/10 dark:text-[#a3a3a3]">
                          {exp.description}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {exp.responsibilities.map((r, ri) => (
                            <motion.li
                              key={ri}
                              className="flex items-start gap-2 text-sm text-[#5c5c5c] dark:text-[#a3a3a3]"
                              initial={reduce ? false : { opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.08 + ri * 0.05 }}
                            >
                              <span className="mt-1 text-[#1d4ed8] dark:text-[#93b4ff]">–</span>
                              {r}
                            </motion.li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.skills.map((s, si) => (
                            <motion.span
                              key={s}
                              className="rounded bg-black/[0.04] px-2.5 py-1 font-mono text-xs text-[#5c5c5c] dark:bg-white/[0.06] dark:text-[#a3a3a3]"
                              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.15 + si * 0.04, type: 'spring', stiffness: 300, damping: 18 }}
                            >
                              {s}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
