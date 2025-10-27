import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'
import { getAllUserBooks } from '../../service/allAPI'
import { FaLock } from 'react-icons/fa6'

function AllBooks() {

  const [token, setToken] = useState("")
  const [allbooks, setallbooks] = useState([])
  const [tempArray, setTempArray] = useState([])
  const [searchKey, setSearchKey] = useState("")
  // console.log(searchKey);
  // console.log(token);
  // console.log(allbooks);



  const GetAllBook = async (token, searchKey) => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserBooks(reqHeader, searchKey)
    console.log(result.data);
    setallbooks(result.data)
    setTempArray(result.data)
  }

  const filter = (data) => {
      if(data == "No filter"){
        setallbooks(tempArray)
      }else{
        setallbooks(tempArray.filter((item)=>item.category.toLowerCase() == data.toLowerCase()))
      }
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = (sessionStorage.getItem("token"))
      setToken(tok)
      GetAllBook(tok, searchKey)
    }
  }, [searchKey])



  return (
    <>
      <Header />
      {token ?

        <div>
          <h1 className='text-4xl font-bold text-center py-10'>Collections</h1>

          <div className='px-10 py-10 grid md:grid-cols-3'>

            <div></div>

            <div className='flex justify-between bg-white border rounded'>
              <input onChange={(e) => setSearchKey(e.target.value)} type="text" className='py-2  ps-5 outline-0 w-full' placeholder='Search by title ' />
              <button className='bg-blue-600 px-4 rounded m-1 text-white'>Search</button>
            </div>

            <div></div>
          </div>

          <div className='md:grid grid-cols-[1fr_4fr] px-5 py-5 md:px-10'>
            <div className='space-y-2'>
              <h1 className='text-xl font-bold'>Filter</h1>
              <div onClick={() => filter("Literary Fiction")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Literary Fiction" />
                <label htmlFor="Literary Fiction">Literary Fiction</label>
              </div>
              <div onClick={() => filter("Philosophy")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Philosophy" />
                <label htmlFor="Philosophy">Philosophy</label>
              </div>
              <div onClick={() => filter("Romance")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Romance" />
                <label htmlFor="Romance">Romance</label>
              </div>
              <div onClick={() => filter("Mystery/Thriller")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Mystery/Thriller" />
                <label htmlFor="Mystery/Thriller">Mystery/Thriller</label>
              </div>
              <div onClick={() => filter("Horror")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Horror" />
                <label htmlFor="Horror">Horror</label>
              </div>
              <div onClick={() => filter("Autobiography; Science / Technology; Inspirational / Indian science history")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Autobiography; Science / Technology; Inspirational / Indian science history" />
                <label htmlFor="Autobiography; Science / Technology; Inspirational / Indian science history">Auto/Biography</label>
              </div>
              <div onClick={() => filter("Self-Help")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Self-Help" />
                <label htmlFor="Self-Help">Self-Help</label>
              </div>
              <div onClick={() => filter("Politics")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="Politics" />
                <label htmlFor="Politics">Politics</label>
              </div>
              <div onClick={() => filter("No filter")} className='items-center gap-1 flex'>
                <input type="radio" name="" id="No filter" />
                <label htmlFor="No filter">No filter</label>
              </div>
            </div>

            <div className='container grid grid-cols-4 gap-5'>

              {
                allbooks?.map((item) => (
                  <div hidden={item?.status=="Pending" || item?.status=="Sold"} className="max-w-[300px]  border border-gray-200 rounded-lg shadow-sm bg-slate-800">
                    <a href="#">
                      <img
                        className="rounded-t-lg min-h-[250px] max-h-[250px] w-full object-fit"
                        src={item.imgUrl}
                        alt="Book cover"
                      />
                    </a>
                    <div className="px-5 pt-4 mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white capitalize">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-700 dark:text-gray-400 line-clamp-2">
                        {item.abstract}
                      </p>
                      <div className='items-center pt-2'>
                        <div className='flex justify-around items-center'>
                          <p className="mt-2 items-center pb-2 text-lg font-bold text-blue-700 dark:text-blue-400">
                            ₹{item.price}
                          </p>
                          <Link to={`/view-book/${item?._id}`}><button className='text-white font-[500] bg-blue-700 px-3 py-1 rounded'>View Book</button></Link>
                        </div>
                      </div>
                    </div>

                  </div>
                ))
              }
            </div>
          </div>
          </div>
          :
          <div className='h-screen'>
            <div className='flex items-center pt-20'>
              <span><FaLock /></span><h1 className='text-center font-bold text-2xl'>Please <span><Link to={"/login"} style={{ color: "blue" }}>Login</Link></span> First</h1>

            </div>          </div>
        
}

      <Footer />
    </>

  )
}

export default AllBooks