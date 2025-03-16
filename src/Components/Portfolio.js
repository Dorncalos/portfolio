import React from 'react'
import county from '../Images/county.jpeg'
import {FaGithub, FaYoutube} from 'react-icons/fa'

const Portfolio = () => {
  return (
    <div className="container-fluid portfolio">
      <div className="main-title">
        <h2>My<span className="me"> PORTFOLIO</span><span className="bg-text">MY PORTFOLIO</span></h2>
        <p className="heading">Here are some of projects I've done in various programming languages</p>
      </div>
      <div className="portfolio-con">
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
        <div className="project">
          <div className="thumbnail">
            <img src={county} alt=""/>
          </div>
          <div className="source">
            <p>Project Source</p>
            <div className="sites">
              <div className="git"><FaGithub /></div>
              <div className="youtube"><FaYoutube /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
