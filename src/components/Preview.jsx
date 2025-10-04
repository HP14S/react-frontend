import React from 'react'
import Stack from '@mui/material/Stack';
import { FaDownload } from "react-icons/fa6";
import { Button, Link } from '@mui/material';
import { RiFileEditFill } from "react-icons/ri";
import { RiHistoryLine } from "react-icons/ri";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Edit from './Edit'
import History from '../pages/History';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { addHistoryAPI } from '../services/allAPI';
import { useState } from 'react';
import { data } from 'react-router-dom';
import { Update } from '@mui/icons-material';



const Preview = ({ formData, setFormData }) => {

  const [resumeId, setResumeId] = useState("")
  const [downloadStatus, setDownloadStatus] = useState("")
  const [updateData, setUpdateData] = useState(false);



  const { personalData, education, experience, skills, summary } = formData
  const downloadPDF = async () => {
    const input = document.getElementById("result")
    const canvas = await html2canvas(input, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF("p", 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth / canvas.width)


    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    try {
      const result = await addHistoryAPI(formData)
      console.log(result);
      setResumeId(result.data.id)
      setDownloadStatus(true)
    } catch (err) {
      console.log("error" + err);


    }
  }

  const handleUpdate=(data)=>{
setUpdateData(data)
  }

  return (
    <div>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "center",
          alignItems: "flex-end"
        }}>
        {downloadStatus ? (
          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-end",
            }}>

            <Button onClick={downloadPDF} ><FaDownload className='fs-3' />
            </Button>
            <Edit resumeId={resumeId}  onUpdate={handleUpdate} />
            <Link href={'/history'}>
              <Button><RiHistoryLine className='fs-3' />
              </Button>
            </Link>
          </Stack>) : (<Button onClick={downloadPDF} ><FaDownload className='fs-3' />
          </Button>
        )}

        </Stack>
      

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            '& > :not(style)': {
              m: 1,
              width: 700,
              mt: 5,

              p: 5,
              borderRadius: 2

            },
          }}
        >
          <Paper elevation={7} id="result" >

           {updateData? <Typography variant="h3" align='center'>
              {updateData.personalData.name}
            </Typography>: <Typography variant="h3" align='center'>
              {formData.personalData.name}
            </Typography>

           }
           {updateData?
            <Typography variant="subtitle1" align='center' color='#2962ff'>
              {updateData.personalData.jobTitle}
            </Typography>: <Typography variant="subtitle1" align='center' color='#2962ff'>
              {formData.personalData.jobTitle}
            </Typography>}


            {updateData?<Typography mb={3} variant='body2' align='center'>
              {updateData.personalData.email} | {updateData.personalData.phonenumber}|  {updateData.personalData.location}
            </Typography>:<Typography mb={3} variant='body2' align='center'>
              {formData.personalData.email} | {formData.personalData.phonenumber}|  {formData.personalData.location}
            </Typography>}


          {updateData?  <Typography mb={3} variant='body2' align='center'>
              <Link href={updateData.personalData.github}> Github</Link> | <Link href={updateData.personalData.linkedin}>Linkedin</Link>  |  <Link href={updateData.personalData.portFolio}>Profile</Link>
            </Typography>:  <Typography mb={3} variant='body2' align='center'>
              <Link href={formData.personalData.github}> Github</Link> | <Link href={formData.personalData.linkedin}>Linkedin</Link>  |  <Link href={formData.personalData.portFolio}>Profile</Link>
            </Typography>}


            <Divider>Summary</Divider>
           {updateData? <Typography mb={3} align='center' >
              {updateData.summary}
            </Typography>: <Typography mb={3} align='center' >
              {formData.summary}
            </Typography>}

            
            <Divider>Education</Divider>


            {updateData?<Typography mb={3} variant='h6' align='center'>
              {updateData.education.course}
            </Typography>:<Typography mb={3} variant='h6' align='center'>
              {formData.education.course}
            </Typography>}

          {updateData?  <Typography mb={3} variant='body2' align='center'>
              {updateData.education.college}  |  {updateData.education.university}  |  {updateData.education.year}
            </Typography>:  <Typography mb={3} variant='body2' align='center'>
              {formData.education.college}  |  {formData.education.university}  |  {formData.education.year}
            </Typography>}

            <Divider>Professional Experience</Divider>
          {updateData?  <Typography mb={3} variant='h6' align='center'>
              {updateData.experience.jobTitle}
            </Typography>:  <Typography mb={3} variant='h6' align='center'>
              {formData.experience.jobTitle}
            </Typography>}
           {updateData? <Typography mb={3} variant='body2' align='center' >
              {updateData.experience.company}   |  {updateData.experience.location}  |  {updateData.experience.duration}
            </Typography>: <Typography mb={3} variant='body2' align='center' >
              {formData.experience.company}   |  {formData.experience.location}  |  {formData.experience.duration}
            </Typography>}

            <Divider>Skills</Divider>

           {updateData? <Stack direction={'row'} justifyContent={'space-evenly'} mt={3} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
              {updateData?.skills.map((item) => (<div><Button className='mt-2' variant='contained'>{item}</Button></div>))}




            </Stack>
: <Stack direction={'row'} justifyContent={'space-evenly'} mt={3} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
              {skills.map((item) => (<div><Button className='mt-2' variant='contained'>{item}</Button></div>))}




            </Stack>
}
          </Paper>
        </Box>
    </div>
  )
}

export default Preview