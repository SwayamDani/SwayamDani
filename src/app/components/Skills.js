'use client'
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  TbBrain,
  TbCode,
  TbShieldCheck,
  TbCloud,
  TbApi,
  TbChartLine,
  TbRobot,
  TbNetwork,
} from 'react-icons/tb'
import { Reveal, Stagger, StaggerItem, TiltCard, easeOut } from './motion/Reveal'

const specialties = [
  { name: 'AI/ML Engineering', Icon: TbBrain },
  { name: 'Full-Stack Development', Icon: TbCode },
  { name: 'Cybersecurity', Icon: TbShieldCheck },
  { name: 'Cloud Computing', Icon: TbCloud },
  { name: 'API Development', Icon: TbApi },
  { name: 'Data Analytics', Icon: TbChartLine },
  { name: 'LLM Fine-tuning', Icon: TbRobot },
  { name: 'RAG Architecture', Icon: TbNetwork },
]

const skillGroups = [
  {
    category: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'AI / ML',
    skills: ['NumPy', 'pandas', 'scikit-learn', 'TensorFlow', 'PyTorch', 'OpenCV', 'Hugging Face'],
  },
  {
    category: 'Frameworks',
    skills: ['FastAPI', 'React', 'Node.js', 'Next.js', 'Streamlit', 'Firebase', 'Redis', 'MongoDB'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['GCP', 'Heroku', 'Git', 'SQLite'],
  },
  {
    category: 'Security',
    skills: ['Argon2', 'JWT', 'API Encryption', 'k-Anonymity'],
  },
  {
    category: 'Tools',
    skills: ['Agile', 'Async Programming', 'Data Visualization', 'Figma'],
  },
]

const allSkills = skillGroups.flatMap((g) => g.skills)

export default function Skills() {
  const reduce = useReducedMotion()

  return (
    <div className="section-pad border-t border-black/8 dark:border-white/8">
      <div className="hub-shell mb-12">
        <Reveal>
          <p className="kicker mb-4">Skills</p>
          <h2 className="subhead mb-4">Technical toolkit</h2>
          <p className="body-lg max-w-xl">
            Languages, frameworks, and tools I use day to day.
          </p>
        </Reveal>
      </div>

      {!reduce && (
        <div className="mb-14 overflow-hidden border-y border-black/8 py-3 dark:border-white/8">
          <div className="marquee-track gap-8">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="inline-flex items-center gap-8 whitespace-nowrap text-sm text-[#5c5c5c] dark:text-[#a3a3a3]"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {skill}
                <span className="text-[#1d4ed8] dark:text-[#93b4ff]">·</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="hub-shell">
        <Stagger className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <TiltCard className="h-full">
                <motion.div
                  className="panel h-full p-5"
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <h3
                    className="mb-4 text-[11px] uppercase tracking-[0.1em] text-[#1d4ed8] dark:text-[#93b4ff]"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        className="rounded-full bg-black/[0.04] px-3 py-1 text-sm text-[#5c5c5c] dark:bg-white/[0.06] dark:text-[#a3a3a3]"
                        whileHover={reduce ? undefined : { scale: 1.08, backgroundColor: 'rgba(29,78,216,0.12)' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0 }}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        custom={si}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <h3 className="mb-8 text-center text-sm uppercase tracking-[0.16em] text-[#5c5c5c]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            Specialized areas
          </h3>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-4" stagger={0.06}>
          {specialties.map(({ name, Icon }) => (
            <StaggerItem key={name}>
              <motion.div
                className="panel flex flex-col items-center gap-3 p-5 text-center"
                whileHover={
                  reduce
                    ? undefined
                    : { y: -6, scale: 1.03, borderColor: 'rgba(29,78,216,0.35)' }
                }
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <motion.span
                  animate={reduce ? undefined : { y: [0, -3, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Icon size={22} className="text-[#1d4ed8] dark:text-[#93b4ff]" />
                </motion.span>
                <span className="text-sm leading-tight text-[#5c5c5c] dark:text-[#a3a3a3]">{name}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  )
}
