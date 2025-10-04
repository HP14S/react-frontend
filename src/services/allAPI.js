import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// add resume to the server-post
export const addResumeAPI= async(reqBody)=>{
 return  await commonAPI("POST",`${serverURL}/resumes`,reqBody)
}

export const addHistoryAPI= async(reqBody)=>{
 return  await commonAPI("POST",`${serverURL}/history`,reqBody)
}


export const getHistoryAPI= async()=>{
 return  await commonAPI("GET",`${serverURL}/history`,"")
}

export const deleteHistoryAPI= async(id)=>{
 return  await commonAPI("DELETE",`${serverURL}/history/${id}`,"")
}

export const getAResumeHistoryAPI= async(id)=>{
 return  await commonAPI("GET",`${serverURL}/history/${id}`,"")
}


export const updateResumeHistoryAPI= async(id,reqBody)=>{
 return  await commonAPI("PUT",`${serverURL}/history/${id}`,"reqBody")
}