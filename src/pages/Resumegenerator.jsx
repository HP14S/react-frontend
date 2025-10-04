import React from 'react'
import { FaFileAlt } from "react-icons/fa";
import { MdCloudDownload } from "react-icons/md";
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';



const Resumegenerator = () => {
  return (
   <div>
      <div className='row my-5 d-flex justify-content-evenly'>
        <h3 className='text-center my-3'>Create a job-winning Resume in minute</h3>
        <div className='col-4 border shadow p-5 text-center'>
         <FaFileAlt className='fs-1 my-3 text-primary'/>
          <h4>Add your Information</h4>
          <p>Add pre-written examples to each section</p>
          <h5>Step 1</h5>
        </div>
          <div className='col-4 border shadow p-5 text-center'>
           <MdCloudDownload className='fs-1 my-3 text-danger'/>
          <h4>Download your Cv</h4>
          <p>download and start applying</p>
          <h5>Step 2</h5>
        </div>
       <div className='d-flex justify-content-center mb-5'> <Link to={'/form'}><Button sx={{backgroundColor:"rgb(60,12,106)"}} variant='contained'>Let's Start</Button></Link></div>
      </div>
      <div className='d-flex justify-conten-center mb-5'>

      </div>
   </div>
  )
}

export default Resumegenerator