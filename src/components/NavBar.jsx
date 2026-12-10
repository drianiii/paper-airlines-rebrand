import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/favicon.ico';
import '../App.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <img src={logo} alt="Paper Airlines logo" className="navbar-logo" />
                <span>Paper Airlines</span>
            </Link>
            <div className="links">
                <NavLink to="/about"><b>About us</b></NavLink>
                <NavLink to="/services"><b>Our Services</b></NavLink>
                <NavLink to="/booking" className="nav-cta"><b>Book a Flight</b></NavLink>
                <NavLink to="/contact"><b>Contact us</b></NavLink>
            </div>
        </nav>
    );
}
export default Navbar;
