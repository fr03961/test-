import React from "react";
import { NavLink } from "react-router-dom"; 
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark  p-4 fw-bold">
      <div className="container">
        
        <NavLink className="navbar-brand text-white fs-1" to="/">
          Start Framework
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav fs-5 gap-3">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link text-white ${isActive ? " rounded px-3" : ""}`
                } 
                style={({ isActive }) => 
                  isActive ? { backgroundColor: "#1ABC9C" } : {}
                }
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link text-white ${isActive ? " rounded px-3" : ""}`
                }
                  style={({ isActive }) => 
                  isActive ? { backgroundColor: "#1ABC9C" } : {}
                }
                 
                to="/portfolio"
              >
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link text-white ${isActive ? " rounded px-3" : ""}`
                } 

                  style={({ isActive }) => 
                  isActive ? { backgroundColor: "#1ABC9C" } : {}
                }
                to="/contact"
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}