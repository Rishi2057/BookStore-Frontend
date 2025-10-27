import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

//register api
export const registerAPI = async (reqBody) => {
    return commonAPI("POST", `${serverURL}/register`, reqBody)
}

//login
export const loginAPI = async (reqBody) => {
    return commonAPI("POST", `${serverURL}/login`, reqBody)
}
//google login
export const googleLoginAPI = async (reqBody) => {
    return commonAPI("POST", `${serverURL}/google-auth`, reqBody)
}


// -------------------------user side ---------------------------------

// add book

export const addBookAPI = async (reqBody, reqHeader) => {
    return commonAPI("POST", `${serverURL}/add-book`, reqBody, reqHeader)
}


// api to get home books api

export const getHomeBooks = async () => {
    return commonAPI("get", `${serverURL}/home-books`)
}

// alpi for alluser books

export const getAllUserBooks = async (reqHeader, searchKey) => {
    return commonAPI("get", `${serverURL}/all-user-books?search=${searchKey}`, "", reqHeader)
}

// get a specific book

export const getASpecificBookAPI = async (id) => {
    return commonAPI("get", `${serverURL}/view-book/${id}`)
}

// get all user Added books

export const getAllUserAddedBookAPI = async (reqHeader) => {
    return commonAPI("get", `${serverURL}/all-user-added-books`, "", reqHeader)
}

// get all user brought book

export const getAllUserBroughtBookAPI = async (reqHeader) => {
    return commonAPI("get", `${serverURL}/all-user-brought-books`, "", reqHeader)
}

// delete a book

export const deleteABookAPI = async (id) => {
    return commonAPI("delete", `${serverURL}/delete-book/${id}`)
}

// payment

export const paymentAPI = async (reqBody,reqHeader)=>{
    return commonAPI("put",`${serverURL}/make-payment`,reqBody,reqHeader)
}


// -----------------------------------admin-side----------------------------------------

// get all books
export const getAllBooksAPI = async () => {
    return commonAPI("get", `${serverURL}/all-books`)
}

// approve book
export const approvedBookAPI = async (id) => {
    return commonAPI("put", `${serverURL}/approved-books/${id}`)
}

// get all users

export const getAllUsersAPI = async (reqHeader) => {
    return commonAPI("get", `${serverURL}/all-users`, "", reqHeader)
}
// add jobs
export const addJobApi = async (reqBody, reqHeader) => {
    return commonAPI("post", `${serverURL}/add-job`, reqBody, reqHeader)
}

// get all jobs

export const getAllJobsAPI = async (searchKey) => {
    return commonAPI("get", `${serverURL}/all-jobs?search=${searchKey}`)
}
// delete a job
export const deleteAJobAPI = async (id) => {
    return await commonAPI("delete", `${serverURL}/delete-job/${id}`)
}

// add application

export const addApplicationAPI = async (reqBody,reqHeader)=>{
    return commonAPI("post",`${serverURL}/add-applications`,reqBody,reqHeader)
}

// get all application

export const getAllApplicationAPI = async ()=>{
    return await commonAPI("get",`${serverURL}/all-applications`)
}

// update profile
export const updateProfileAPI = async (reqBody,reqHeader)=>{
    return await commonAPI("put",`${serverURL}/edit-profile`,reqBody,reqHeader)
}

