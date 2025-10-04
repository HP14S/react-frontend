import React, { useState } from 'react'

import { RiFileEditFill } from "react-icons/ri";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';
import Modal from '@mui/material/Modal'; 
import Stack from '@mui/material/Stack';
import { getAResumeHistoryAPI, updateResumeHistoryAPI } from '../services/allAPI';
import { useEffect } from 'react';
import Swal from 'sweetalert2'





const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  maxHeight:'80vh',
  overflow:'auto',

  width: 700,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Edit = ({resumeId,onUpdate}) => {

  console.log(resumeId);
  
const [resumeDetails,setResumeDetails]=useState(
     
 {
   id:"",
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
 }

)


 const [inputSkill,setInputSkill]=React.useState("")

   const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

useEffect(()=>{
  getAResume()
},[resumeId])

const getAResume=async()=>{
  const result=await getAResumeHistoryAPI(resumeId)

  setResumeDetails(result.data)
   
}
  console.log(resumeDetails);

  const updateResume=async()=>{
   try
   {
     const result=await updateResumeHistoryAPI(resumeId,resumeDetails)
     if(result.status==200)
     {
       Swal.fire({
        title: 'Success',
        text: 'Resume updated Successfully',
        icon: 'success',
        confirmButtonText: 'Back'
      });
      handleClose()
      onUpdate(result.data)

     }else
     {
           Swal.fire({
          title: 'Error!',
          text: 'error...',
          icon: 'error',
          confirmButtonText: 'Back'
        });
     }
   }
   catch(err){
console.log("error");

   }
    
  }

   const addSkill=(skill)=>{
// console.log(skill);
if(resumeDetails.skills.includes(skill))
{
  alert("skill already Exits")

}else{
  setResumeDetails(data=>({...data,skills:[...data.skills,skill]}))
}

  }

 const handleRemoveSkill = (item)=>
{
  setResumeDetails({...resumeDetails,skills:resumeDetails?.skills.filter((data) => data!==item)})
}
  

  return (
    <div><Button onClick={handleOpen} ><RiFileEditFill className='fs-3' />

</Button>
   <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
           Edit details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
             <div>
                        <h3>
                          Personal Details </h3>
                          <div className='d-flex row p-3'>
                             <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,name:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.name} label="Full Name" variant="standard" />
                              <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,jobTitle:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.jobTitle} label="Job Title" variant="standard" />
                               <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,location:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.location} label="Location" variant="standard" />
            
                          </div>
                       
                      </div>

               <div>
            <h3>
             Contact Details    </h3>
              <div className='d-flex row p-3'>
                 <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,email:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.email} label="Email" variant="standard" />
                  <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,phonenumber:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.phonenumber} label="Phone Number" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,github:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.github} label="Github Profile Link" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,linkedin:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.linkedin} label="Linkedin Profile Link" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,portFolio:e.target.value}})} id="standard-basic" value={resumeDetails?.personalData?.portFolio} label=" Portfolio Link" variant="standard" />

              </div>
        
          </div>

           <div>
            <h3>
              Educational Details     </h3>
              <div className='d-flex row p-3'>
                 <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.education,course:e.target.value}})} id="standard-basic" value={resumeDetails?.education?.course} label="Corse Name" variant="standard" />
                  <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.education,college:e.target.value}})} id="standard-basic" value={resumeDetails?.education?.college} label="College Name" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.education,university:e.target.value}})} id="standard-basic" value={resumeDetails?.education?.university} label="University" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.education,year:e.target.value}})} id="standard-basic" value={resumeDetails?.education?.year} label="Year of Passout" variant="standard" />

              </div>
       
          </div>

           <div>
            <h3>
             Professional Details  </h3>
              <div className='d-flex row p-3'>
                 <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.experience,jobTitle:e.target.value}})} id="standard-basic" value={resumeDetails?.experience?.jobTitle} label="Job or Intership" variant="standard" />
                  <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.experience,company:e.target.value}})} id="standard-basic" value={resumeDetails?.experience?.company} label="Company Name" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.experience,location:e.target.value}})} id="standard-basic" value={resumeDetails?.experience?.location} label="Location" variant="standard" />
                   <TextField onChange={(e)=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.experience,duration:e.target.value}})} id="standard-basic" value={resumeDetails?.experience?.duration} label="Duration" variant="standard" />

              </div>
          
          </div>

            <div>
                  <h3>Professional Summary</h3>
                  <div className='d-flex row p-3'>
                    <TextField onChange={(e)=>setResumeDetails({...resumeDetails,summary:e.target.value})}  value={resumeDetails?.summary}
                      id="standard-multiline-static"
                      label="Write a short story about yourself"
                      multiline
                      rows={4}
                      defaultValue="eg:Iam a Passianate full stack developer"
                      variant="standard"
                    />
                  </div>
                </div>

          <div>
            <h3>
              Skills  </h3>
             <Box sx={{width:"100%"}}>
               <Stack spacing={2}>
       <TextField onChange={(e)=>setInputSkill(e.target.value)} id="standard-basic" label="Job or Internship" variant="standard" />
       <Button onClick={()=>addSkill(inputSkill) } variant='text'sx={{maxWidth:'40px'}}>
        Add
       </Button>
      </Stack>
     <div> 
        <h5>selected:</h5>
       {resumeDetails?.skills?.length>0 ? resumeDetails?.skills?.map((item,index)=>( 
          <span className="btn btn-primary me-2 mt-2">
        {item}
     
     <button onClick={() => handleRemoveSkill(item)} className="btn btn-danger">X</button>
 </span> 
        // <Button variant='outlined' size='small'>{item}</Button>
        )):""}
     </div>
             </Box>
          
          </div>
          </Typography>
          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
</div>
  )
}

export default Edit