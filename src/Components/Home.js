import React from 'react'
import picture from '../Images/Don.jpg'
import {FaDownload} from 'react-icons/fa'
import Courses from './Courses'
import {NavLink} from 'react-router-dom'
import Inquiry from './Inquiry'

const Home = () => {
  return (
    <div className="home">
      <div className="left-home">
         <h2>The Javada Web Development Company</h2>
      </div>
      <div className="right-home">
        <p>Be part of the development process.</p>
      </div>

      
      
      <Courses />
      <Inquiry />
      
      
    </div>
    
  )
}

export default Home
