import React from 'react'
import './Logo.css'

const Logo = () => {
  return (
    <a href='#' className='logo'>
        <span className='mark' aria-hidden="true">
            {/* <span/>
            <span/> */}
        </span>
        {/* HANGYEOL */}<img src="/images/alogo.png" alt="LYKKE" className="logo-img" />
    </a>
  )
}

export default Logo