import React from 'react'
import './Collaboration.css'

const Collaboration = () => {

  const collaborations = [
   {
    id: 1,
    title: "AI Resume Builder 🚀",
    desc: "Looking for React developer & UI designer",
    skills: ["React", "Figma"],
    team: "3/5",
    type: "Startup"
  },
  {
    id: 2,
    title: "Hackathon Team Needed 💻",
    desc: "Need ML + Backend dev",
    skills: ["Python", "Node.js"],
    team: "2/4",
    type: "Hackathon"
  },
  {
    id: 3,
    title: "College Fest Website 🎉",
    desc: "Looking for frontend developers",
    skills: ["HTML", "CSS", "JavaScript"],
    team: "4/6",
    type: "Event"
  },
  {
    id: 4,
    title: "Food Delivery Startup 🍔",
    desc: "Need Flutter developer & backend engineer",
    skills: ["Flutter", "Firebase"],
    team: "2/5",
    type: "Startup"
  },
  {
    id: 5,
    title: "Photography Team for Fest 📷",
    desc: "Looking for photographers and editors",
    skills: ["Photography", "Editing"],
    team: "3/6",
    type: "Event"
  },
  {
    id: 6,
    title: "UI/UX Redesign Project 🎨",
    desc: "Redesigning an existing web application",
    skills: ["Figma", "UI Design"],
    team: "1/3",
    type: "Project"
  },
  {
    id: 7,
    title: "Tech Society Recruitment 👥",
    desc: "Looking for developers and designers",
    skills: ["React", "UI/UX"],
    team: "5/10",
    type: "Society"
  },
  {
    id: 8,
    title: "Blockchain Hackathon ⛓️",
    desc: "Need Solidity dev and frontend developer",
    skills: ["Solidity", "React"],
    team: "2/4",
    type: "Hackathon"
  },
  {
    id: 9,
    title: "Content Team for Startup ✍️",
    desc: "Looking for content writers and marketers",
    skills: ["Writing", "SEO"],
    team: "3/5",
    type: "Startup"
  },
  {
    id: 10,
    title: "Gaming App Development 🎮",
    desc: "Need Unity developer for game project",
    skills: ["Unity", "C#"],
    team: "1/3",
    type: "Project"
  },
  {
    id: 11,
    title: "NGO Volunteering Event 🌱",
    desc: "Looking for volunteers for social work",
    skills: ["Management", "Communication"],
    team: "8/15",
    type: "Event"
  },
  {
    id: 12,
    title: "AI Chatbot Project 🤖",
    desc: "Need Python + NLP developer",
    skills: ["Python", "NLP"],
    team: "2/4",
    type: "Project"
  }
  ]

  return (
    <div className="collab-page">

      {/* 🔝 Header */}
      <div className="collab-header">
        <h1>Collaboration Hub 🤝</h1>
        <button className="post-btn">+ Post Opportunity</button>
      </div>

      {/* 🔍 Search */}
      <input 
        type="text" 
        placeholder="Search projects..." 
        className="collab-search"
      />

      {/* 💻 Cards */}
      <div className="collab-grid">
        {collaborations.map((item) => (
          <div className="collab-card" key={item.id}>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            {/* 🧩 Skills */}
            <div className="skills">
              {item.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            {/* 🏷️ Type */}
            <p className="type">{item.type}</p>

            {/* 👥 Team */}
            <p className="team">Team: {item.team}</p>

            <button className="join-btn">Join</button>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Collaboration