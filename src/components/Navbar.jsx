import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import '../index.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <div className="logo-container">
            <div className='img'></div>
          <h1 className="logo-text">UniSphere</h1>
        </div>

        {/* Links */}
        <div className="nav-links">
          <NavLink to="/" className="nav-item">Home</NavLink>
          <NavLink to="/marketplace" className="nav-item">Marketplace</NavLink>
          <NavLink to="/skills" className="nav-item">Skills</NavLink>
          <NavLink to="/collaboration" className="nav-item">Collaboration</NavLink>
          <NavLink to="/about" className="nav-item">About Us</NavLink>
        </div>

        {/* Signup Button */}
         <Link to="/signup">
          <button className="signup-btn">Sign Up 🚀</button>
         </Link>

      </div>
    </nav>
  )
}

export default Navbar