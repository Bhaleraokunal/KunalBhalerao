import React from "react";
import { motion } from "framer-motion";
import { FaHackerrank, FaGithub, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const PROFILES = [
  {
    name: "LeetCode",
    username: "itachi242",
    url: "https://leetcode.com/u/itachi242/",
    icon: <SiLeetcode className="text-yellow-400 text-3xl" />,
    progress: 60,
  },
  {
    name: "HackerRank",
    username: "KUNALBHALERAO201",
    url: "https://www.hackerrank.com/profile/KUNALBHALERAO201",
    icon: <FaHackerrank className="text-green-400 text-3xl" />,
    progress: 75,
  },
  {
    name: "GitHub",
    username: "bhaleraokunal",
    url: "https://github.com/Bhaleraokunal",
    icon: <FaGithub className="text-gray-200 text-3xl" />,
    progress: 80,
  },
];

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="mt-14">
      <h2 className="text-3xl font-extrabold text-center text-white mb-10 tracking-wide">
        Competitive Coding & Profiles
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {PROFILES.map((p) => (
          <motion.div
            key={p.name}
            whileHover={{ scale: 1.05, rotateY: 8 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-indigo-700/80 to-purple-800/80 
                       shadow-lg shadow-indigo-900/40 flex flex-col justify-between 
                       backdrop-blur-md border border-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {p.icon}
                <div>
                  <h4 className="text-xl font-semibold text-white">{p.name}</h4>
                  <p className="text-sm text-white/70">@{p.username}</p>
                </div>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-indigo-300 hover:text-indigo-400 underline"
              >
                View
              </a>
            </div>

            <div className="mt-5">
              <p className="text-sm text-white/70 mb-2">Progress</p>
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p.progress}%` }}
                  transition={{ duration: 1 }}
                  style={{
                    background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                  }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
