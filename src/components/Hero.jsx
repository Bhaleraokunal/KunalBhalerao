import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="hero" className="pt-24">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ x:-60, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.8 }} className="space-y-6">
          <h1 className="hero-title">Kunal</h1>
          <h2 className="text-xl text-white/80">Aspiring Software Engineer • Java • SQL • Agile</h2>
          <p className="text-white/70">Pune • +91-8669868395 • kunalbhalerao2004@gmail.com</p>
          <div className="flex gap-4 mt-6">
            <motion.a href="/resume.pdf" whileHover={{ y:-6 }} className="px-5 py-3 rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold">Download Resume</motion.a>
            <motion.a href="#contact" whileHover={{ y:-6 }} className="px-5 py-3 rounded-md bg-white/5 text-white">Contact Me</motion.a>
          </div>
        </motion.div>

        <motion.div initial={{ x:60, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.8 }} className="flex items-center justify-center">
          <div className="panel tilt-card flex items-center gap-4">
            <img src="/profile.jpg" alt="profile" className="w-28 h-28 rounded-xl object-cover border border-white/8"/>
            <div>
              <h3 className="text-xl font-semibold">Kunal Bhalerao</h3>
              <p className="text-white/80">BCA Computer Science (2025)</p>
              <p className="text-sm text-white/70 mt-2">Aspiring to join Deloitte as an L1 Learning Support Analyst.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
