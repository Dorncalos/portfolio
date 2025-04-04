import React from 'react'
import man from '../Images/man.jpeg'
import { NavLink } from 'react-router-dom'
import { FaDownload } from 'react-icons/fa'
import Inquiry from './Inquiry'

const Blog = () => {
  return (
    <div className="container-fluid blogs">
      <div className="main-title">
        <h2>MY<span className="me"> BLOGS</span></h2>
      </div>
      <div className="blogs-con">
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
        <div className="blog">
          <div className="thumbnail">
            <img src={man} alt="" />
          </div>
          <div className="title"><h2>How To Become A Web Designer In 1 Month</h2></div>
          <div className="content"><p>I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper and software.
            enginer I am a web District having 10
            an experienced web doveloper 
            enginer I am a web District having 10 and</p>
          </div>
        </div>
      </div>
      <div className="btn-con">
              <a href="#" className="main-btn">
                <span ClassName="btn-text"><NavLink to="/Contact" className="nav-link">Contact Me</NavLink></span>
                <span className="btn-icon"><FaDownload /></span>
              </a>
            </div>

            <Inquiry />
    </div>
  )
}

export default Blog
