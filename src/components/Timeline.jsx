import React from "react";
import { motion } from "framer-motion";

const EVENTS = [
  {
    year: "2022–2025",
    title: "BCA — KCE Society's Moolji Jaitha College",
    meta: "CGPA 8.47 / 10",
    icon: "🎓",
  },
  {
    year: "Jan–Mar 2025",
    title: "Academic Project Support Intern",
    meta: "Internship — Project Assistance & Testing",
    icon: "💼",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="mt-20">
      <h2 className="text-3xl font-extrabold text-center text-white mb-10 tracking-wide">
        Education & Experience
      </h2>

      <div className="relative max-w-3xl mx-auto">
        {/* vertical glowing line */}
        <div className="absolute left-6 top-0 h-full w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-700 rounded-full blur-sm"></div>

        <div className="space-y-12 relative">
          {EVENTS.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative flex items-start gap-6 pl-12"
            >
              {/* glowing icon bubble */}
              <motion.div
                whileHover={{ scale: 1.1, rotateY: 10 }}
                className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center 
                           bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg shadow-indigo-800/50"
              >
                <span className="text-2xl">{e.icon}</span>
              </motion.div>

              {/* content box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-700/70 to-purple-800/70 
                              shadow-xl shadow-indigo-900/40 backdrop-blur-md border border-white/10
                              hover:shadow-indigo-700/50 transition-transform transform hover:translate-x-1">
                <div className="text-sm text-indigo-300 mb-1">{e.year}</div>
                <h3 className="text-xl font-semibold text-white">{e.title}</h3>
                <p className="text-sm text-white/80 mt-2">{e.meta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
