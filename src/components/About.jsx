import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <section id="about" className="mt-14">
      <motion.h2 initial={{ y:10, opacity:0 }} whileInView={{ y:0, opacity:1 }} className="text-2xl font-bold text-white">About</motion.h2>
      <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} transition={{ delay:0.1 }} className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 panel tilt-card">
          <p className="text-white/80">Detail-oriented and motivated BCA Computer Science student (2025) with strong analytical and technical skills in SQL, backend development, debugging, and manual testing. Experienced in MySQL, PHP, and problem-solving. Aspiring to join Deloitte as an L1 Learning Support Analyst.</p>
        </div>
        <div className="panel tilt-card flex flex-col items-center justify-center">
          <img src="/profile.jpg" alt="profile" className="w-40 h-40 rounded-xl object-cover border border-white/8"/>
          <p className="mt-3 text-sm text-white/70">Pune, India</p>
        </div>
      </motion.div>
    </section>
  )
}
