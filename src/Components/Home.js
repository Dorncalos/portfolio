import React from 'react'
import picture from '../Images/Don.jpg'
import {FaDownload} from 'react-icons/fa'
import Courses from './Courses'
import {NavLink} from 'react-router-dom'
import Inquiry from './Inquiry'

const Home = () => {
  return (  
    <div className="home">
      <div className="heading">
        <div className="left-home">
          <h2>The Javada Web Development Company</h2>  
        </div>
        <div className="right-home">
          <p>Be part of the development process.</p>
        </div>
      </div>
      <div className="cards">
        <div className="welcome">
          <h4>< FaDownload /> Ready to Start?</h4>
          <p>smxnvkej ejjkfgoew fkkoekowklp xcjdvjjd dfdf dfjef efnwejuffueue fkdf d  dfoff efkei wqiiwwwe dfo lksp ofsd,s</p>
          <button>Get Started</button>
        </div>
        <div className="welcome">
          <h4>< FaDownload /> Ready to Start?</h4>
          <p>smxnvkej ejjkfgoew fkkoekowklp xcjdvjjd dfdf dfjef efnwejuffueue fkdf d  dfoff efkei wqiiwwwe dfo lksp ofsd,s</p>
          <button>Get Started</button>
        </div>
        <div className="welcome">
          <h4>< FaDownload /> Ready to Start?</h4>
          <p>smxnvkej ejjkfgoew fkkoekowklp xcjdvjjd dfdf dfjef efnwejuffueue fkdf d  dfoff efkei wqiiwwwe dfo lksp ofsd,s</p>
          <button>Get Started</button>
        </div>
      </div>
      
     
      

      
      
      <Courses />
      <Inquiry />
      
      
    </div>
    
  )
}

export default Home
