import React from 'react'
import { Link } from 'react-router-dom'
import "../../assets/css/Navbar.css"

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">Ecommerce</Link>
            </div>
            <div className="navbar-links">
                <Link to="/cat" className="nav-link">Categories</Link>
                <Link to="/pro" className="nav-link">Products</Link>
            </div>
        </nav>
    )
}

export default Navbar