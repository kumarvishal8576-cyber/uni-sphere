import React from 'react'
import './Signup.css'

const Signup = () => {
  return (
    <div className="signup-page">

      <div className="signup-box">
        <h2>Create Account 🚀</h2>

        <form className="signup-form">

          <input type="text" placeholder="First Name" />
          <input type="text" placeholder="Last Name" />
          <input type="email" placeholder="University Email ID" />
          <input type="text" placeholder="Roll Number" />
          <input type="tel" placeholder="Phone Number" />
          <input type="text" placeholder="Year (1st, 2nd...)" />

          <button type="submit">Sign Up</button>

        </form>
      </div>

    </div>
  )
}

export default Signup