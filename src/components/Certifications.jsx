import React from "react";
import { motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

const CERTS = [
  "Agile Scrum in Practice.pdf",
  "Data Structures and Algorithms using Java.pdf",
  "Database Management System Part - 2.pdf",
  "Email Writing Skills.pdf",
  "High Impact Presentations.pdf",
  "Introduction to NoSQL databases.pdf",
  "Java Foundation Certification.pdf",
  "Programming using Java.pdf",
  "Software Engineering and Agile software development.pdf",
  "Time Management.pdf"
];

export default function Certifications() {
  return (
    <section id="certifications" className="mt-14">
      <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
        Certifications
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {CERTS.map((c) => {
          const cleanName = c.replace(/\.pdf$/i, "");

          return (
            <motion.div
              key={c}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-indigo-700/80 to-purple-800/80 
                         shadow-lg shadow-purple-900/40 text-center flex flex-col items-center 
                         justify-center gap-4 backdrop-blur-sm hover:shadow-indigo-500/50 border border-white/10"
            >
              <FaFilePdf className="text-4xl text-pink-400 drop-shadow-lg" />
              <h4 className="font-semibold text-lg text-white leading-snug">{cleanName}</h4>
              <p className="text-sm text-white/70">Click to preview or download</p>

              <div className="flex justify-center gap-4 mt-2 text-sm font-medium">
                <a
                  href={`/certs/${encodeURIComponent(c)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-300 hover:text-indigo-400 underline"
                >
                  View
                </a>
                <a
                  href={`/certs/${encodeURIComponent(c)}`}
                  download
                  className="text-purple-300 hover:text-purple-400 underline"
                >
                  Download
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
