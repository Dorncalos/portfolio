import React from 'react'
import {FaLocationDot, FaXTwitter} from 'react-icons/fa6'
import {FaUserGraduate, FaPhoneAlt, FaSignLanguage, FaFacebookF, FaGithub, FaYoutube} from 'react-icons/fa'
import {MdEmail} from 'react-icons/md'

const Contact = () => {
  return (
    <div className="container-fluid contacts-con">
      <div className="main-title">
        <h2>CONTACT<span className="me">ME</span><span className="bg-text">MY CONTACTS</span></h2>
      </div>
      <div className="my-contacts">
        <div className="left-contacts">
          <h2 className="heading">CONTACT ME HERE</h2>
          <p className="note">
            Don Carlos H is an experienced web doveloper and software.
            enginer I am a web District having 10 churches.  Hollo is located
            between Hollo is  an experienced web doveloper
          </p>
          <div className="my-info">
            <div className="contact">
              <div className="info">
                <FaLocationDot /> <span>Location</span>
              </div>
              <div className="detail">
                <p>: Nairobi, Kenya</p>
              </div>
            </div>
            <div className="contact">
              <div className="info">
                <MdEmail /> <span>Email</span>
              </div>
              <div className="detail">
                <p>: okothcarlos24@gmail.com</p>
              </div>
            </div>
            <div className="contact">
              <div className="info">
                <FaUserGraduate /> <span>Education</span>
              </div>
              <div className="detail">
                <p>: Jaramogi Oginga Odinga University, Kenya</p>
              </div>
            </div>
            <div className="contact">
              <div className="info">
                <FaPhoneAlt /> <span>Mobile Number</span>
              </div>
              <div className="detail">
                <p>: +254 758 308 172</p>
              </div>
            </div>
            <div className="contact">
              <div className="info">
                <FaSignLanguage /> <span>Language</span>
              </div>
              <div className="detail">
                <p>: English, Swahili</p>
              </div>
            </div>
          </div>
          <div className="sites">
            <div className="facebook"><FaFacebookF /></div>
            <div className="twitter"><FaXTwitter /></div>
            <div className="github"><FaGithub /></div>
            <div className="youtube"><FaYoutube /></div>
          </div>
        </div>
        <div className="right-contacts">
          <div className="sender">
            <input type="text" placeholder='YOUR NAME'/>
            <input type="email" placeholder='YOUR EMAIL'/>
          </div>
          <div className="message">
            <input type="text" placeholder='SUBJECT' className="subject"/>
            <textarea name="" id="" placeholder='ENTER MESSAGE'></textarea>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
