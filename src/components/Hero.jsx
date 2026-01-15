import React from 'react'
import profileImg from '../assets/portfolio img.png' 

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 pb-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE - TEXT */}
        <div className="z-10 order-2 md:order-1">
          <p className="text-white text-lg mb-4 font-semibold">Hello, I’m</p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-text mb-6">
            Raian Tasnim <br />
            <span className="text-primary">Saoda</span>
          </h1>

          <p className="max-w-xl text-muted text-lg leading-relaxed mb-8">
            Aspiring Front-End Developer crafting clean, responsive,
            and user-focused web experiences using modern technologies.
          </p>

          <div className="flex gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 hover:bg-red-500 transition-all transform hover:-translate-y-1"
            >
              View Work
            </a>

            {/* BUTTON: Download Resume */}
            <a
              href="https://drive.google.com/file/d/1XSaeUwoKeH-eK6kZn4RWWWqi1aoSKpKA/view?usp=sharing"
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3 border border-white/20 rounded-full hover:border-primary hover:text-primary transition-all font-semibold text-text"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="relative order-1 md:order-2 flex justify-center">
          
          <div className="absolute w-80 h-80 bg-primary/20 rounded-full blur-3xl -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          
          {/* The Image */}
          <img 
            src={profileImg} 
            alt="Raian Tasnim Saoda" 
            className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full border-4 border-surface shadow-2xl shadow-primary/20"
          />
        </div>

      </div>
    </section>
  )
}