import { useState } from 'react'
import heroImg from './assets/avatar-jessica.jpeg'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-img">
            <img src={heroImg} alt="Profile" />
          </div>
          <div>
            <h1 className="hero-name">Jessica Randall</h1>
            <p className="hero-location">London, United Kingdom</p>
          </div>
          <div>
            <p className="hero-bio">"Front-end developer and avid reader."</p>
          </div>
          <div className="hero-links">
            <a href="" target="_blank" rel="noopener noreferrer" className="Link-1">GitHub</a>
            <a href="" target="_blank" rel="noopener noreferrer" className="Link-2">Frontend Mentor</a>
            <a href="" target="_blank" rel="noopener noreferrer" className="Link-3">LinkedIn</a>
            <a href="" target="_blank" rel="noopener noreferrer" className="Link-4">Twitter</a>
            <a href="" target="_blank" rel="noopener noreferrer" className="Link-5">Instagram</a>
          </div>
        </div>
      </section>
      <footer className="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>.
        Coded by <a href="#">Eluaka Augustine Nonso</a>.
      </footer>
    </>
  )
}

export default App
