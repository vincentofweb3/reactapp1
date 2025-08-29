import React from 'react'
import '../components/Navbar.css'

function Navbar() {
  return (
    <div className='Nav'>
        <div className='header'>
            <img className='NavLogo'  src='logo192.png' /> <h3 className='heading'>React App( )</h3>
        </div> 
        <div className='Navlinks'>
            <a href='#' >Home </a>
            <a href='#' >About Us</a>
            <a href='#' >Our services</a>
            <a href='#' >Contact Us</a>
            <input className='NavInput' type="text" placeholder="Enter your search" />
            <button onclick="search()">Search</button>
            {/* <button className='NavButton'>LTE</button> */}
        </div>        
    </div>
  )
}

export default Navbar;