import React from 'react'
import { FaSquareInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";

import './Footer.css'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="container">
        <div className="social">
          <FaSquareInstagram />
          <FaYoutube />
          <FaFacebook />
          <FaLinkedin />
          <FaWhatsappSquare/>
        </div>
        <p>
          &copy; All right riserved. <span>
            Created by chafik zioudi
          </span>
        </p>
      </div>
    </div>
  )
}

export default Footer