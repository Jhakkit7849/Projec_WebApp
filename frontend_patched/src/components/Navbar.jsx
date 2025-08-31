import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { setToken } from '../services/api'
export default function Navbar(){
  const navigate = useNavigate()
  const logout = ()=>{ setToken(null); navigate('/login') }
  return (<div className="navbar"><div className="nav-inner container">
      <div className="brand"><span className="dot"></span> C Learning <span className="badge">WebApp</span></div>
      <div className="nav-links">
        <NavLink to="/lessons">Lessons</NavLink>
        <NavLink to="/quiz">Quiz</NavLink>
        <NavLink to="/challenges">Challenges</NavLink>
        <NavLink to="/community">Community</NavLink>
        <NavLink to="/ranking">Ranking</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/admin/dashboard">Admin</NavLink>
        <button className="btn ghost" onClick={logout}>Logout</button>
      </div></div></div>)
}