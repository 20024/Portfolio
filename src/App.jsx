import React, { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import About from './Component/About'
import Skills from './Component/Skills'
import Contact from './Component/Contact'
import Projects from './Component/Projects'
import Experience from './Component/Experience'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Navbar/>
    <Hero/>
    <About/>
    <Skills/>
    <Experience/>
    <Projects/>
    <Contact/>
   </div>
  )
}

export default App
