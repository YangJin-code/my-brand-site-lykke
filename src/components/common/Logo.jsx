import React from 'react'
import './Logo.css'

// const Logo = () => {
//   return (
//     <a href='#' className='logo'>
//         <span className='mark' aria-hidden="true">
//             <span/>
//             <span/>

//         </span>
//         HANGYEOL
//     </a>
//   )
// }

const Logo = ({ isScrolled }) => {
    return (
        <a href='#' className='logo'>
            <span className='mark' aria-hidden="true">
                {/* <span/>
                <span/> */}
                <img
                    src={isScrolled ? "/images/alogob.png" : "/images/alogow.png"}
                    alt="LYKKE"
                    className="logo-img"
                />
            </span>
            {/* HANGYEOL */}
        </a>
    )
}

export default Logo