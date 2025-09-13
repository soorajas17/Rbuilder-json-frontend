
import { commonApi } from "./commonApi";
import { serverURL } from "./serverURL";
// 1. add resume detailes to the server - POST - reqBody

export const addResumeAPI = async (reqBody) => {
  return await commonApi("post", `${serverURL}/resumes`, reqBody)
}
// get all resumes
export const getAllResumeAPI = async () => {
  return await commonApi("GET", `${serverURL}/resumes`, "")
}
// delete
export const deleteResumeAPI = async (id) => {
  return await commonApi("DELETE", `${serverURL}/resumes/${id}`, "")
}
// get a resume api
export const getAResumeAPI = async (id) => {
  return await commonApi("GET", `${serverURL}/resumes/${id}`, "")
}
// update resume data
export const updateAResumeAPI = async (id,reqBody) => {
  return await commonApi("PUT", `${serverURL}/resumes/${id}`, reqBody)
}
