import React, { useEffect, useState } from 'react'
import { FaBackward } from 'react-icons/fa';
import { IoMdEye } from "react-icons/io";
import { MdCancel } from "react-icons/md";
import { HiCamera } from "react-icons/hi";
import { Link, useParams } from 'react-router-dom';
import '../../user/pages/Viewbook.css'
import { getASpecificBookAPI, paymentAPI } from '../../service/allAPI';
import { serverURL } from '../../service/serverURL';


function ViewBook() {

  const [modelStatus, setModalStatus] = useState(false)
  const [viewBook, setViewBook] = useState({})
  const [token, setToken] = useState("")



  console.log(viewBook);


  const { id } = useParams()
  console.log(id);

  // get specific book
  const getAspecificBook = async (id) => {
    const result = await getASpecificBookAPI(id)
    console.log(result);
    setViewBook(result.data)

  }


  // make payment
  const makePayment = async () => {
    console.log(viewBook);

    // create reqHeader
    const reqBody = {
      bookDetails: viewBook
    }

    // create reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await paymentAPI(reqBody, reqHeader)
    console.log(result);
    // const sessionId = result.data.sessionId
    // console.log(sessionId);
    const sessionURL = result.data.sessionURL
    console.log(sessionURL);

    if (sessionURL) {
      window.location.href = sessionURL
    } else {
      alert("Something Went Wrong")
    }
  }

  useEffect(() => {
    getAspecificBook(id)
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  }, [])


  return (
    <>
      <div className='md:p-20 p-5'>
        <div className='shadow w-full p-10'>
          <div className='flex justify-end'>
            <IoMdEye onClick={() => setModalStatus(true)} className='text-2xl cursor-pointer' />
          </div>
          <div className='md:grid grid-cols-[1fr_4fr] '>
            <div>
              <img className='h-full' src={viewBook?.imgUrl} alt="" />
            </div>
            <div className='px-5'>
              <h1 className='text-center font-bold text-xl'>{viewBook?.title}</h1>
              <p className='text-center text-blue-500'>{viewBook?.author}</p>
              <div className='px-3 mt-5'>
                <div className='md:flex space-y-1 md:justify-between'>
                  <p>Publisher : {viewBook?.publisher}</p>
                  <p>Language : {viewBook?.language}</p>
                  <p>No of pages : {viewBook?.noofpages}</p>
                </div>
                <div className='md:flex space-y-1 pt-1 justify-between'>
                  <p className=''>Seller Mail: {viewBook?.userMail}</p>
                  <p className=''>Real Price:{viewBook?.price}</p>
                  <p className=''>ISBN:{viewBook?.isbn}</p>
                </div>
              </div>
              <p className='text-justify mt-10'>{viewBook?.abstract}</p>

              <div className='flex justify-end gap-2 mt-5'>
                <Link to={"/view-book/1"}><button className='px-4 py-2 bg-blue-800 text-white flex items-center gap-2 hover:bg-white border-2 hover:border-blue-500 hover:text-blue-800 rounded'><FaBackward />Back</button></Link>
                <button onClick={makePayment} className='px-4 py-2 bg-green-800 text-white hover:bg-white border-2 hover:border-green-500 hover:text-green-800 rounded'>Buy ₹{viewBook?.Dprice}</button>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* -------- */}
      {/* <button command="show-modal" commandfor="div" class="rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20">Open div</button> */}
      {modelStatus && <div>
        <div id="div" aria-labelledby="div-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

          <div tabindex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
              <div className=" bg-slate-800  px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className='flex items-center justify-between text-white '>
                  <h1>Book Store</h1>
                  <MdCancel className='cursor-pointer' onClick={() => setModalStatus(false)} />
                </div>
              </div>
              <div className='px-4 pt-2'>
                <h1 className='text-blue-700 flex items-center gap-2 '><HiCamera />Camera Click of the boko in the hand of the seller</h1>
              </div>
              <div className='flex px-5 py-10  gap-5 overflow-x-scroll no-scrollbar'>
                {viewBook?.uploadImages?.map((item, index) => (
                  <img key={index} className='h-50 border' src={`${serverURL}/upload/${item.filename}`} alt="" />
                ))}


              </div>
              <div>

              </div>

            </div>
          </div>
        </div>
      </div>}
    </>
  )
}

export default ViewBook