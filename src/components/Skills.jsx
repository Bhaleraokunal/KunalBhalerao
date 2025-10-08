import React from 'react'
import { motion } from 'framer-motion'
import { FaJava, FaPhp, FaHtml5, FaCss3Alt, FaJsSquare, FaDatabase, FaGithub } from 'react-icons/fa'

const TECH = [
  { name: 'Java', value: 88, icon: <FaJava /> },
  { name: 'PHP', value: 80, icon: <FaPhp /> },
  { name: 'HTML', value: 90, icon: <FaHtml5 /> },
  { name: 'CSS', value: 85, icon: <FaCss3Alt /> },
  { name: 'JavaScript', value: 78, icon: <FaJsSquare /> },
  { name: 'SQL', value: 92, icon: <FaDatabase /> },
  { name: 'MySQL', value: 90, icon: <FaDatabase /> },
  { name: 'Git/GitHub', value: 82, icon: <FaGithub /> },
  { name: 'Postman', value: 75, icon: <FaJsSquare /> },
  { name: 'API Testing', value: 70, icon: <FaJsSquare /> }
]

const SOFT = [
  { name: 'Analytical problem-solving', icon: '🧩' },
  { name: 'Communication', icon: '💬' },
  { name: 'Teamwork', icon: '🤝' },
  { name: 'Time management', icon: '⏰' }
]

export default function Skills() {
  return (
    <section id="skills" className="mt-14">
      <h2 className="text-2xl font-bold text-white">Skills</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        
        {/* Technical Skills */}
        <div className="space-y-3">
          {TECH.map(s => (
            <motion.div key={s.name} whileHover={{ y: -10 }} className="panel p-4 flex items-center justify-between tilt-card">
              <div className="flex items-center gap-4">
                <div className="text-2xl text-indigo-300">{s.icon}</div>
                <div>
                  <div className="font-semibold text-white">{s.name}</div>
                  <div className="text-sm text-white/70">Technical</div>
                </div>
              </div>
              <div className="w-40">
                <div className="w-full bg-white/6 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    transition={{ duration: 1 }}
                    style={{ background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="grid gap-3">
          {SOFT.map(s => (
            <motion.div
              key={s.name}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              className="p-5 bg-gradient-to-br from-indigo-700 to-purple-800 rounded-xl shadow-lg text-center text-white font-semibold flex flex-col items-center justify-center gap-2"
            >
              <span className="text-3xl">{s.icon}</span>
              <span>{s.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
