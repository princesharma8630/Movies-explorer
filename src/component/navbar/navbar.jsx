import React from "react"
import "./navbar.css";
import { Link } from "react-router";
const Navbar = () => {
  return (
    <nav className="navbar">
    
      <div className="navbar-logo">🎬 Movie Explorer</div>

      
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="trending">Trending</Link></li>
        <li><Link to="new">New</Link></li>
      </ul>

     
      <div className="navbar-search">
        <input type="text" placeholder="Search movies..." />
        <button>🔍</button>
      </div>
    </nav>
  )
}

export default Navbar
