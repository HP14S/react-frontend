import React from 'react'
import Steps from '../components/Steps'
import Preview from '../components/Preview'
import { useState } from 'react';


const Form = () => {

  const [formData,setFormData]=useState({
    personalData:{name:"",
      jobTitle:"",
      location:"",
      email:"",
      phonenumber:"",
      github:"",
      linkedin:"",
      portFolio:""
    },
    education:{
      course:"",
      college:"",
      university:"",
      year:""
    },
    experience:{
      jobTitle:"",
      company:"",
      location:"",
      duration:""
    },
    skills:[],
    summary:""
    
  })

  const [isFinished,setIsFinished]=useState(false)
  return (
    <div>
      
    <div className='row p-5'>
       { isFinished?
      <div className='row p-5'>
        <div className='col'></div>
         <div className="col-10">
            <Preview formData={formData} setFormData={setFormData}/>
          </div>
          <div className='col'></div>
      </div>
        :
        
       <div className='row p-5'>
          <div className="col-6">
            <Steps formData={formData} setFormData={setFormData} setIsFinished={setIsFinished}/>
          </div>
          <div className="col-6">
            <Preview formData={formData} setFormData={setFormData}/>
          </div>
       </div>}
    </div>
    </div>
  )
}

export default Form