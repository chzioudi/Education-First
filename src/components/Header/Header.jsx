import React, { useState } from 'react'
import { MdOutlineCastForEducation } from "react-icons/md";
import { FaLongArrowAltRight } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

import './Header.css'
const Header = () => {
  
    const [open, setOpen]=useState(false)

    const handleOpen= () =>{
       open ? setOpen(false) : setOpen(true)
    }

  return (
    <header id='header' className='header'>
        
        <a href="#" className='logo'>
            <MdOutlineCastForEducation className='logo-icon'/>
            <h3>Education-First</h3>
        </a>
    <nav className={`navbar ${open?'active':''}`}>
        <ul>
            <li><a href="">home</a></li>
            <li><a href="#">Prodotti</a></li>
            <li><a href="#">prezzo</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
        <div className="account">
            <a href="#" className='login'>login</a>
            <a href="#" className='btn-join'>Join us <FaLongArrowAltRight />
         </a>
        </div>
      </nav>
      <GiHamburgerMenu className='ham' onClick={handleOpen} />

    </header >
  )
}

export default Header
