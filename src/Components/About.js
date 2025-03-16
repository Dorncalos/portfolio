import React from 'react'
import {FaDownload, FaBriefcase} from 'react-icons/fa'

const About = () => {
  return (
    <div className="container-fluid about">
      <div className="main-title">
        <h2>About <span className="me">Me</span><span className="bg-text">My Stats</span></h2>
      </div>
      <div className="about-con">
        <div className="left-about"> 
          <h4>Information About Me</h4>
          <p>
            Don Carlos H is an experienced web doveloper and software.
            enginer I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and software.
            H is an experienced web doveloper and software.
            enginer I am a web District having 10 churches.  Hollo is located
            between
          </p> 
           <div className="btn-con">
              <a href="#" className="main-btn">
                <span ClassName="btn-text">Download CV</span>
                <span className="btn-icon"><FaDownload /></span>
              </a>
            </div>
        </div>
        <div className="right-about">
          <div className="about-item">
            <div className="about-text">
              <p className="count">500+</p>
              <p className="work">Projects<br/>Completed</p>
            </div>
          </div>
          <div className="about-item">
            <div className="about-text">
              <p className="count">500+</p>
              <p className="work">Projects<br/>Completed</p>
            </div>
          </div>
          <div className="about-item">
            <div className="about-text">
              <p className="count">500+</p>
              <p className="work">Projects<br/>Completed</p>
            </div>
          </div>
          <div className="about-item">
            <div className="about-text">
              <p className="count">500+</p>
              <p className="work">Projects<br/>Completed</p>
            </div>
          </div>
        </div>
      </div>




      <div className="skills-con">
        <p>My Skills</p>
        <div className="stats">
          <div className="stat">
            <div className="skill">
              <span className="title">HTML</span>
              <span className="range">95%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="95" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'95%'}}></div>
            </div>
               
          </div>
          <div className="stat">
            <div className="skill">
              <span className="title">CSS</span>
              <span className="range">90%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="90" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'90%'}}></div>
            </div>
               
          </div>
          <div className="stat">
            <div className="skill">
              <span className="title">JAVASCRIPT</span>
              <span className="range">86%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="86" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'86%'}}></div>
            </div>
               
          </div>
          <div className="stat">
            <div className="skill">
              <span className="title">REACTJS</span>
              <span className="range">87%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="87" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'87%'}}></div>
            </div>
               
          </div>
          <div className="stat">
            <div className="skill">
              <span className="title">PYTHON</span>
              <span className="range">81%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="81" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'81%'}}></div>
            </div>
               
          </div>
          <div className="stat">
            <div className="skill">
              <span className="title">SQL</span>
              <span className="range">85%</span>
            </div>
            <div className="progress" 
              role="progressbar" 
              arial-label="Success example" 
              aria-valuenow="85" 
              aria-valuemin="0"
              aria-valuemax="100"
              >
              <div className="progress-bar bg-success" style={{width:'85%'}}></div>
            </div>
               
          </div>
        </div> 
      </div>




      <div className="timeline-con">
        <h2 className="timeline-title">My Timeline</h2>
        <div className="main-timeline">
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2020 - PRESENT</p>
              <p className="title">WEB DEVELOPER <span className="institution">- JUMIA</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2020 - 2024</p>
              <p className="title">SOFTWARE ENGINEER <span className="institution">- SAFARICOM</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2021 - 2022</p>
              <p className="title">DATA ANALYST <span className="institution">- INFOTRAK</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2022 - PRESENT</p>
              <p className="title">SYSTEM ADMINISTRATOR <span className="institution">- SONY</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2024 APR- DEC</p>
              <p className="title">DATA SCIENTIST <span className="institution">- MIGORI COUNTY</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>
          <div className="timeline">
            <div className="icon">
              <FaBriefcase />
            </div>
            <div className="content">
              <p className="duration">2019 - PRESENT</p>
              <p className="title">WEB DESIGNER <span className="institution">- NAIROBI</span></p>
              <p className="text">is an experienced web doveloper and software.
              enginer I am a web District having 10 churches.
              </p>
            </div>
          </div>

        </div>
        

      </div>



    </div>
  )
}

export default About
