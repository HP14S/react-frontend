import React, { useEffect } from 'react';
import { Typography, Stack, Paper, Box, Button } from '@mui/material';
import Divider from '@mui/material/Divider';
import { MdDelete } from "react-icons/md";
import { getHistoryAPI } from '../services/allAPI';
import { useState } from 'react';

const History = () => {

  const [history, setHistory] = useState([]);


  const getHistory=async()=>{
    const result= await getHistoryAPI()
    setHistory(result.data)
  }

  console.log(history);

const   deleteHistory = async (id)=>{
  try{
    const result=await deleteHistoryAPI(id)
     console.log(result);
     getHistory()
     
  }catch(err)
  {
console.log("error");

  }

}
  

  useEffect(()=>{
    getHistory()
  },[])
  return (
    <div>
      <Typography variant='h3' align='center' my={3}>
        Resume Downloaded History
      </Typography>

      <Stack direction={'row'}>
        { history?.length >0 ? history.map((item,index)=>(<Paper key={index} elevation={7} sx={{ width: 400, p: 5, m: 3 }}>
          <Button onClick={()=>deleteHistory(item?.id)} sx={{ float: 'right', color: 'red', fontSize: '26px' }}>
            <MdDelete />
          </Button>
          <Typography variant="h4" align='center'>
            {item.personalData.name}
          </Typography>
          <Typography variant="subtitle1" align='center' color='#2962ff'>
            {item.personalData.jobTitle}
          </Typography>

          <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" align='center' color='#2962ff'>
            {item.personalData.course}
          </Typography>
          <Typography mb={3} variant='body2' align='center'>
           {item.education.college} | {item.education.university}  | {item.education.year} 
          </Typography>
        </Paper>)):
        <h3>No histroy yet</h3>
        }
      </Stack>
    </div>
  );
};

export default History;
