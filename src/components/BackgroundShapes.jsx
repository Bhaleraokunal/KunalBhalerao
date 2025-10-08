import React, { useEffect } from 'react'

export default function BackgroundShapes(){
  useEffect(()=>{
    const root = document.documentElement
    function onMove(e){
      const x = (e.clientX / window.innerWidth) - 0.5
      const y = (e.clientY / window.innerHeight) - 0.5
      root.style.setProperty('--mx', x.toString())
      root.style.setProperty('--my', y.toString())
    }
    window.addEventListener('pointermove', onMove)
    return ()=> window.removeEventListener('pointermove', onMove)
  },[])

  // Inline styles for positions and transforms driven by CSS variables
  const shapes = [
    { className:'cube', style:{ left:'8%', top:'12%', transform:'translateZ(-120px) rotateY(15deg) rotateX(10deg)' }},
    { className:'sphere', style:{ right:'10%', top:'18%', transform:'translateZ(-80px)'} },
    { className:'ring', style:{ left:'50%', top:'6%', marginLeft:'-110px', transform:'translateZ(-160px) rotateX(20deg)'} },
    { className:'small', style:{ left:'25%', top:'70%', transform:'translateZ(-40px)'} },
    { className:'cube', style:{ right:'20%', bottom:'12%', transform:'translateZ(-100px) rotateY(-20deg) rotateX(-8deg)'} }
  ]

  return (
    <div className="shapes-layer" aria-hidden>
      {shapes.map((s,i)=> (
        <div key={i} className={`shape ${s.className}`} style={s.style} />
      ))}
    </div>
  )
}
