import React from 'react'
import {NavLink, Link} from 'react-router-dom'
import "../App.css";

const Navigation = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand" href="#">Hollo SDA </Link>
          <button className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarSupportedContent" 
            aria-controls="navbarSupportedContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation">

            <style jsx>
                { `
                    button[aria-expanded="false"] > .bi-x-lg{
                        display: none;
                    }

                    button[aria-expanded="true"] > .bi-list{
                        display: none;
                    }


                ` }

               
            
            </style>

            <i className="bi bi-list fw-bold text-light fs-1"></i>
            <i className="bi bi-x-lg fw-bold text-light fs-1"></i>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item fs-5">
                <NavLink activeClassName="active" to="/" className="nav-link">Home</NavLink>
              </li>
              <li className="nav-item fs-5">
                <NavLink to="/Report" className="nav-link">Report</NavLink>
              </li>
              <li className="nav-item fs-5">
                <NavLink to="/Admin" className="nav-link">Admin</NavLink>
              </li>
              <li className="nav-item fs-5">
                <NavLink to="/Gallery" className="nav-link">Gallery</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navigation
