import React from 'react'
import Button from '@mui/material/Button';
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <div>
      <div className='bg-primary py-5 px-3'>
          <div className="row">
            <div className="col-4">
              <h1 className='text-light'><span style={{color:"orange",fontWeight:"600",fontSize:"40px"}}>RB</span>uilder</h1>
              <p style={{textAlign:"justify"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur beatae sunt omnis deleniti excepturi quaerat saepe quo nostrum nobis iste a doloremque accusamus quam modi, voluptatem dolorum vero ut voluptatum.</p>
            </div>
            <div className="col-4">
              <h1 className='text-light'><span style={{color:"orange",fontSize:"40px",fontWeight:"600"}}>Q</span>uick <span style={{color:"orange",fontWeight:"600",fontSize:"40px"}}>L</span>inks</h1>
              <ul>
                <li><a href="" className='text-dark text-decoration-none'>Home</a></li>
                <li><a href="" className='text-dark text-decoration-none'>Resume Creator</a></li>
                <li><a href="" className='text-dark text-decoration-none'>History</a></li>
              </ul>
            </div>
            <div className="col-4">
            <h1 className='text-light'><span style={{color:"orange",fontSize:"40px",fontWeight:"600"}}>C</span>ontact <span style={{color:"orange",fontWeight:"600",fontSize:"40px"}}>U</span>s</h1>
              <form action="">
                <div className='d-flex justify-content-between align-items-center'>
                <input type="text"className='form-control me-3' placeholder='Enter Your Email' />
                <Button variant="outlined" color='warning'className='py-1 px-4 text-light'>Subscribe</Button>
                </div>
              </form>
              <div className="d-flex justify-content-between align-items-center mt-5">
              <FaFacebookSquare className='fs-2 text-warning' />
              <FaInstagramSquare className='fs-2 text-warning' />
              <FaLinkedin className='fs-2 text-warning'/>
              <FaTwitter className='fs-2 text-warning' />
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}

export default Footer
