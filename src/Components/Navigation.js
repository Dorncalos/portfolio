import React from 'react'
import {NavLink, Link} from 'react-router-dom'
import "../App.css";
import {IoMdContact} from 'react-icons/io'
import {FaBlog, FaHome, FaBriefcase, FaRegNewspaper, FaEnvelope} from 'react-icons/fa'
import {IoMdStats} from 'react-icons/io'
import {FcBusinessContact} from 'react-icons/fc'

const Navigation = () => {
  return (
    
    <div className="navigate">
      <div className="nav-item">
        <NavLink activeClassName="active" to="/" className="nav-link"><FaHome className="icon" /></NavLink>
      </div>
      <div className="nav-item">
        <NavLink activeClassName="active" to="/About" className="nav-link"><IoMdContact className="icon" /></NavLink>
      </div>
      <div className="nav-item">
        <NavLink to="/Portfolio" className="nav-link"><FaBriefcase className="icon" /></NavLink>
      </div>
      <div className="nav-item">
        <NavLink to="/Blog" className="nav-link"><FaRegNewspaper className="icon" /></NavLink>
      </div>
      <div className="nav-item">
        <NavLink to="/Contact" className="nav-link"><FaEnvelope className="icon" /></NavLink>
      </div>
    </div>
  
    
  )
}

export default Navigation
