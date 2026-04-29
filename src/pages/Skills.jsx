import React from 'react'
import './Skills.css'

const Skills = () => {

  const skills = [
    {
      id: 1,
      name: "Video Editing 🎬",
      image: "https://img.freepik.com/free-photo/professional-agency-setup-cinematic-footage-creation-video-editing_482257-118951.jpg"
    },
    {
      id: 2,
      name: "Web Developer 💻",
      image: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
    },
    {
      id: 3,
      name: "Photoshop 🎨",
      image: "https://cdn-icons-png.flaticon.com/512/888/888839.png"
    },
    {
      id: 4,
      name: "App Development 📱",
      image: "https://cdn-icons-png.flaticon.com/512/919/919827.png"
    },
    {
      id: 5,
      name: "Sketching ✏️",
      image: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
    },
    {
      id: 6,
      name: "Crafting 🧵",
      image: "https://cdn-icons-png.flaticon.com/512/1828/1828919.png"
    },
    {
      id: 7,
      name: "Content Writing ✍️",
      image: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
    },
    {
      id: 8,
      name: "UI/UX Design 🖌️",
      image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
    },
    {
      id: 9,
      name: "Photography 📷",
      image: "https://cdn-icons-png.flaticon.com/512/2920/2920329.png"
    }
  ]

  return (
    <div className="skills-page">

      {/* 🔝 Header */}
      <div className="skills-header">
        <h1>Skills Exchange 💡</h1>
        <button className="post-btn">+ Post Skill</button>
      </div>

      {/* 🔍 Search */}
      <input 
        type="text" 
        placeholder="Search skills..." 
        className="skills-search"
      />

      {/* 💻 Cards */}
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.id}>

            {/* 🖼️ Image */}
            <img 
              src={skill.image} 
              alt={skill.name} 
              className="skill-img"
            />

            {/* 🧠 Skill Name */}
            <h3>{skill.name}</h3>

            {/* 🔘 Buttons */}
            <div className="skill-buttons">
              <button className="hire-btn">Hire</button>
              <button className="post-btn small">Post</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Skills