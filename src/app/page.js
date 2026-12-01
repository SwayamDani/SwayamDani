'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import FeaturedWork from './components/FeaturedWork'
import About from './components/About'
import Achievements from './components/Achievements'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 })

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#93b4ff]"
      style={{ scaleX }}
    />
  )
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <Marquee />
      <FeaturedWork />
      <div className="bg-[#f8f7f4] dark:bg-[#0c0c0d]">
        <About />
        <Achievements />
        <div id="experience" className="scroll-mt-20">
          <Experience />
        </div>
        <div id="skills" className="scroll-mt-20">
          <Skills />
        </div>
        <div id="contact" className="scroll-mt-20">
          <Contact />
        </div>
      </div>
      <BackToTop />
    </>
  )
}
