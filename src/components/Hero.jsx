import React from 'react'
import '../index.css'

const Hero = () => {
  return (
    <div className="hero">
      
      <div className="hero-content">
        <h1>
          Your Campus, <span>One Platform 🚀</span>
        </h1>

        <p>
          Learn, Trade & Collaborate with verified students in a safe and trusted environment.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Explore</button>
        </div>
      </div>

      {/*  Background Glow */}
      <div className="hero-bg"></div>

      

    </div>
  )
}

export default Hero