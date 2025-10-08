import React from 'react'

export default function Navbar(){
  return (
    <nav className="fixed w-full top-4 z-40">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-white text-xl font-bold">Kunal | Portfolio</a>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden md:inline-flex bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md">Contact</a>
        </div>
      </div>
    </nav>
  )
}
