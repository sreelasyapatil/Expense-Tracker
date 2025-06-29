import React from 'react'
import { MdLocationPin } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { IoIosMail } from "react-icons/io";
import { FaFacebookSquare } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";

function Footer() {

  return (
    <div className='p-5 bg-dark text-white d-flex' >
      <div className='mx-5' >
        {/* Location */}
        <div className="d-flex mx-5 my-2">
          <MdLocationPin size={47} />
          <div className='d-grid mx-1' >
            <p className="my-0">Subash Nagar</p>
            <p className="my-0 lead">Nizamabad</p>
          </div>
        </div>

        {/* Contact */}
        <div className="d-flex mx-5 my-4">
          <MdCall size={47} />
          <div className="mx-1 my-1">
            <p className="lead">+91 9121842620</p>
          </div>
        </div>

        {/* Mail */}
        <div className="d-flex mx-5">
          <IoIosMail size={47} />
          <div className="mx-2 my-1">
            <p className="lead">sharon.adepu@gmail.com</p>
          </div>
        </div>
      </div>

    {/* about the company */}
    <div className='ms-auto w-50 mx-5' >
      <p className="lead">Notes App</p>
      <p>
        A simple notes app to create and save your personalized notes.
      </p>

      <div>
        <a href="https://www.facebook.com/A.Prajwal2/" target='_blank' >
        <FaFacebookSquare size={30}/>
        </a>
        <a href="https://www.linkedin.com/in/adepu-prajwal-977a3a28b/" target='_blank' >
        <IoLogoLinkedin size={30} className='mx-2' />
        </a>
        <a href="https://www.instagram.com/prajwaladepu/" target='_blank' >
        <FaInstagram size={30} />
        </a>
      </div>

    </div>
    
    </div>
  )
}

export default Footer