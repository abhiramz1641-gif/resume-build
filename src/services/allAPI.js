
import { commonApi } from "./commonAPI";
import { serverURL } from "./serverURL";

//Adding resume
export const addResumeAPI=async(reqBody)=>{
    return await commonApi("post",`${serverURL}/resumes`,reqBody)
}

//add history
export const addResumeHistoryAPI=async(reqBody)=>{
    return await commonApi("post",`${serverURL}/history`,reqBody)
}

//get history
export const getHistoryAPI=async()=>{
    return await commonApi("get",`${serverURL}/history`,"")
}

//delete history
export const deleteHistoryAPI=async(id)=>{
    return await commonApi("delete",`${serverURL}/history/${id}`,"")
}

//get a resume from history
export const getAResumeAPI=async(id)=>{
    return await commonApi("get",`${serverURL}/history/${id}`,"")
}

//update a resume from history
export const updateAResumeAPI=async(id,reqBody)=>{
    return await commonApi("put",`${serverURL}/history/${id}`,reqBody)
}