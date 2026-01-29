import React from 'react'
import logo from '../../assets/img copy/nav-logo.svg'
import profileLogo from '../../assets/img copy/nav-profile.svg'
import './Navbar.css'
const Navbar = ({title}) => {
  return (
    <div className='navbar'>
     <div className='navbar-logo'>
      <img src={logo} alt="" />
     <h2>{title}</h2>
     </div>
    </div>
  )
}

export default Navbar