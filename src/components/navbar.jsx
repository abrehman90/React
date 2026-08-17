import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
        <nav>
            <NavLink className={(e)=>{return e.isActive ? "bg_red": ""}} to='/'><li>Home</li></NavLink>
            <NavLink className={(e)=>{return e.isActive ? "bg_red": ""}} to='/about'><li>About</li></NavLink>
            <NavLink className={(e)=>{return e.isActive ? "bg_red": ""}} to='/contact'><li>Contact</li></NavLink>
        </nav>
    </div>
  )
}

export default Navbar