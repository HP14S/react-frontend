import React from 'react';
import { FaEnvelope } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
   
      <div className='bg text-center text-light p-5'>
        <h4>Contact Us</h4>
        <h6 className='mt-4'><FaEnvelope className='fs-4 me-2' /> rbuilder@gmail.com</h6>
        <h6><FaPhone className='fs-4 me-3' /> 987654321</h6>
        <br />
        <h5>Connect with Us</h5>
        <div className='d-flex justify-content-center align-items-center'>
          <IoLogoWhatsapp />
          <FaInstagram />
          <FaLinkedin />
        </div>
        <p>Designed and build with Using React</p>
      </div>
   
  );
};

export default Footer
