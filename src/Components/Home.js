import React from 'react'
import picture from '../Images/Don.jpg'
import {FaDownload} from 'react-icons/fa'

const Home = () => {
  return (
    <div className="home">
      <div className="left-home">
        <div className="h-shape"></div>
        <div className="image">
          <img src={picture} alt="" />
        </div>
      </div>
      <div className="right-home">
        <h1 >
          Hi I am <span className="name">Don Carlos O. </span>
          a Web Developer
        </h1>
        <p>
          I am a web District having 10 churches.
          Hollo is located between Hollo is located between 
          All District churches are within Central Sakwa Ward, Awendo
        </p>
        <div className="btn-con">
          <a href="#" className="main-btn">
            <span ClassName="btn-text">Download CV</span>
            <span className="btn-icon"><FaDownload /></span>
          </a>
        </div>
      </div>
      
    </div>
  )
}

export default Home
