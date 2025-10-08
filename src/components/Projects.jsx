import React from 'react'
import { motion } from 'framer-motion'

const PROJECTS = [
  {
    title: 'Bike Rental Management System',
    stack: 'PHP, MySQL, HTML, CSS, JavaScript',
    github: 'https://github.com/bhaleraokunal/bike-rental',
    live: '#',
    desc: 'A full-stack PHP & MySQL application for managing bike rentals, bookings, inventory and customers.'
  },
  {
    title: 'Goon Fight (Manual Testing)',
    stack: 'Manual Testing',
    github: '#',
    live: '#',
    desc: 'Manual testing for the Goon Fight game project including test-cases, bug reports and exploratory testing.'
  }
]

export default function Projects(){
  return (
    <section id="projects" className="mt-14">
      <h2 className="text-2xl font-bold text-white">Projects</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {PROJECTS.map(p=> (
          <motion.article key={p.title} whileHover={{ y:-12, rotateX:2 }} className="panel p-6 tilt-card">
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="text-sm text-white/70 mt-1">{p.stack}</p>
            <p className="mt-3 text-white/70">{p.desc}</p>
            <div className="mt-4 flex gap-3">
              <a href={p.github} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md bg-indigo-600 text-white">GitHub</a>
              <a href={p.live} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md bg-white/6 text-white">Live</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
