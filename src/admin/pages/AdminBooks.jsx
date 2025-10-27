import React, { useEffect, useState } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'
import { approvedBookAPI, getAllBooksAPI, getAllUsersAPI } from '../../service/allAPI'

function AdminBooks() {

  const [bookliststatus, setBooklistStatus] = useState(true)
  const [userliststatus, setUserlistStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [isBooksApproved, setIsBookApproved] = useState(false)
  const [allUsers, setallUsers] = useState([])
  // const [token, setToken] = useState("")

  console.log(allUsers);


  const getAllBooks = async () => {
    const result = await getAllBooksAPI()
    console.log(result.data);
    setAllBooks(result.data)
  }

  const approveBook = async (id) => {
    console.log(id);
    const result = await approvedBookAPI(id)
    console.log(result);
    console.log(result.status);
    if (result.status == 200) {
      setIsBookApproved(!isBooksApproved)
    }

  }

  const getAllUsers = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUsersAPI(reqHeader)
    console.log(result);
    if (result.status == 200) {
      setallUsers(result.data)
    }

  }
  console.log(allUsers);


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")

      if (bookliststatus == true) {
        getAllBooks()
      } else if (userliststatus == true) {
        getAllUsers(token)
      } else {
        console.log("Something Went Wrong");

      }
    }

  }, [isBooksApproved, userliststatus])




  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_5fr] h-screen '>
        <div>
          <AdminSidebar />
        </div>
        <div>
          <div className='py-5 pb-10'>
            <h1 className='text-2xl text-center'>All Books</h1>
          </div>
          <div className='flex justify-center'>
            <button onClick={() => { setBooklistStatus(true), setUserlistStatus(false) }} className={bookliststatus ? 'px-4 py-2 border-gray-300 border-l text-slate-400 border-t border-r text-xl' : 'px-4 py-2 border-gray-300 border-b text-xl'}>Book list</button>
            <button onClick={() => { setBooklistStatus(false), setUserlistStatus(true) }} className={userliststatus ? 'px-4 py-2 border-gray-300 border-l text-slate-400 border-t border-r text-xl' : 'px-4 py-2 border-gray-300 border-b text-xl'}>User</button>
          </div>

          {bookliststatus && <div className='p-10'>


            <div className='md:grid grid-cols-4 gap-4'>
              {allBooks?.length > 0 ?
                allBooks?.map((item, index) => (
                  <div key={index} className='shadow-xl p-5'>
                    <img className='min-h-120 w-full ' src={item.imgUrl} alt="" />
                    <div className='py-4'>
                      <h1 className='text-center font-bold'>{item.title.slice()}</h1>
                      <h1 className='text-center font-light pb-3'>{item.author}</h1>
                      {item.status == "Pending" && <button onClick={() => approveBook(item?._id)} className='w-full bg-green-600 text-white py-2'>Approved</button>}
                      {item.status == "Approved" && <div className='flex justify-end'>
                        <img className='w-15' src="https://www.citypng.com/public/uploads/preview/red-round-approved-stamp-icon-701751694694779stinnvmcd3.png" alt="" />
                      </div>}
                    </div>
                  </div>
                ))
                :
                <h1>Loading...........</h1>}

            </div>
          </div>}
          {userliststatus && <div className='p-10'>
            <div className="container mx-auto p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {allUsers?.length > 0 ?
                  allUsers?.map((item) => (
                    <div className="bg-gray-100 p-4 rounded-l shadow-md flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                        <img src="https://cdn-icons-png.flaticon.com/512/9307/9307950.png" alt="" />
                      </div>
                      <div>
                        <p className="text-sm text-red-600">Id: {item._id}</p>
                        <h2 className="text-lg font-semibold text-blue-600">{item.username}</h2>
                        <p className="text-gray-700">{item.email}</p>
                      </div>
                    </div>
                  ))

                  :
                  <div>
                    LOADING.........
                  </div>}

              </div>
            </div>
          </div>}
        </div>
      </div>
    </>
  )
}

export default AdminBooks