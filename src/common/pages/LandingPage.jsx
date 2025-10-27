import React, { useEffect, useState } from 'react'
import Header from '../../user/components/Header'
import Footer from '../components/Footer';
import { getHomeBooks } from '../../service/allAPI';
import { Link } from 'react-router-dom';

function LandingPage() {

  const [allHomeBooks,setAllHomeBooks] = useState([])
   const [token, setToken] = useState("")

  const [search,setSearch] = useState()
  // console.log(search);
  

  const getAlHomeBooks = async ()=>{
      const result = await getHomeBooks()
      // console.log(result);
      setAllHomeBooks(result.data)
  }

  console.log(allHomeBooks);
  

  useEffect(()=>{
    getAlHomeBooks()
  },[])

  return (
    <>
      <Header />
       <main
        className="bg-cover bg-center bg-no-repeat h-[70vh] w-full relative  "
        style={{ backgroundImage: `url(https://miro.medium.com/v2/resize:fit:1400/1*TErHODvkJTDfdOJyLNrjcw.jpeg)`,backgroundAttachment:"fixed" }}
      >
        <div className="absolute top-0 bottom-0 left-0 right-0 bg-[rgb(0,0,0,0.4)] z-10"></div>
        <div className="absolute top-[50%] left-[50%] translate-[-50%]  z-30 flex flex-col items-center gap-4">
          <h2 className="capitalize text-white text-5xl md:text-8xl text-center whitespace-nowrap">
            Wonderful Gifts
          </h2>
          <p className="capitalize text-white text-xl text-center whitespace-nowrap">
            give your family and friends a book
          </p>
          <form className="flex items-center ">
            <label htmlFor="voice-search" className="sr-only">
              Search
            </label>

            <div className="relative w-full">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-blue-500 dark:text-blue-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 21 21"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11.15 5.6h.01m3.337 1.913h.01m-6.979 0h.01M5.541 11h.01M15 15h2.706a1.957 1.957 0 0 0 1.883-1.325A9 9 0 1 0 2.043 11.89 9.1 9.1 0 0 0 7.2 19.1a8.62 8.62 0 0 0 3.769.9A2.013 2.013 0 0 0 13 18v-.857A2.034 2.034 0 0 1 15 15Z"
                  />
                </svg>
              </div>

              <input
                type="text"
                onChange={(e)=>setSearch(e.target.value)}
                id="voice-search"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 px-16"
                placeholder="Search books"
                required
              />

              <button
                type="button"
                className="absolute inset-y-0 end-0 flex items-center pe-3"
              >
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer "
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 16 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                    d="M15 7v3a5.006 5.006 0 0 1-5 5H6a5.006 5.006 0 0 1-5-5V7m7 9v3m-3 0h6M7 1h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Z"
                  />
                </svg>
              </button>
            </div>
          </form>

        </div>
      </main>

     
      <section className="min-h-screen">
        <p className="text-center uppercase my-8 font-medium">new arrivals</p>
        <h3 className="text-center capitalize text-2xl md:text-4xl lg:text-6xl font-bold">
          explore our latest collection
        </h3>

      
        <div className="md:grid grid-cols-4 py-12 px-10">
         
         {allHomeBooks?.map((item)=>(
          // console.log(item)
          
          <div>
            <div className="max-w-[300px] h-130 border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <a href="#">
                <img
                  className="rounded-t-lg min-h-[350px] max-h-[250px] w-full object-fit"
                  src={item.imgUrl}
                  alt="Book cover"
                />
              </a>
              <div className="px-5 pt-4 mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white capitalize">
                  {item.title.slice(0,-5)}
                </h3>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-400 line-clamp-2">
                 {item.abstract}
                </p>
                <p className="mt-2 text-lg font-bold text-blue-700 dark:text-blue-400">
                  ₹{item.price}
                </p>
              </div>
            </div>
          </div>
          
          
         ))}
        
        </div>
        <Link to={"/all-books"}>
          <button
            type="button"
            className="focus:outline-none text-white bg-indigo-500 hover:bg-indigo-600 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-900 capitalize block mx-auto"
          >
            explore more
          </button>
        </Link>
      </section>

      {/* autor */}

      <section className="min-h-fit py-10 mt-16 px-20 grid md:grid-cols-2">
        <div className=" pt-16">
          <h2 className="text-xl font-bold text-center text-gray-800 my-4">
            Featured Authors
          </h2>
          <h3 className="text-3xl font-semibold text-gray-800  tracking-wide uppercase my-4 text-center">
            Captivating With Every Word
          </h3>
          <p className="text-base text-gray-700 font-medium leading-relaxed max-w-2xl mx-8 my-12">
            Every great novel begins with a single sentence—and the courage to
            write it. Whether you're scribbling ideas on a napkin or staring at
            a blank screen, remember that your voice matters. The world is
            waiting for stories only you can tell, shaped by your experiences,
            imagination, and truth. Write boldly, revise patiently, and trust
            that each word brings you closer to the masterpiece within.
          </p>
        </div>
        <div className=" flex items-center justify-center">
          <img src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcReXPFAJ5cUhfTLDRA7ZJlBZdwOmO7AfLRhazE1rl5-nJhk0NHeTtwX983IoqiSjrPB-R4OiIN_uaPO9jqW41E2Ww" alt="autor" className="max-h-96" />
        </div>
      </section>

     
      <section className='py-10 min-h-fit'>
            <h1 className='uppercase text-2xl md:text-3xl pb-2 text-center italic font-[500]'>testimonials</h1>
            <p className='text-m font-light text-center'>See What Others Are Saying</p>
            <div className='w-full flex justify-center pt-5'>
              <div className='w-20'>
                <img className='rounded-full' src="https://images.mubicdn.net/images/cast_member/799508/cache-891955-1689448316/image-w856.jpg" alt="" />
              </div>
            </div>
            <div className='pt-1'>
              <h1 className='text-center'>Dua Lipa</h1>
            </div>
            <div className='px-10 md:px-50 pt-5'>
              <p className='text-justify'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem laudantium iusto nisi veritatis exercitationem suscipit iste, excepturi ducimus saepe aspernatur corrupti, numquam sapiente! Magni soluta praesentium fugiat quo. Ipsa ratione eos unde eligendi repellat accusamus. Cumque dolore perferendis explicabo at. Consequatur nisi, illum ut dolore rerum eveniet officiis ullam numquam molestiae. Sit vitae esse libero. Minima eveniet fugiat quibusdam id quasi, suscipit unde quam natus ratione doloribus aut cupiditate corporis qui nostrum, explicabo temporibus quae. Voluptatum ducimus doloremque id a provident amet in labore sunt assumenda sequi dicta tempore, ratione quasi. Dolorem, quis quasi suscipit eaque accusantium assumenda, nisi commodi laboriosam quaerat atque aliquam obcaecati. Quisquam aliquam ea quas
              </p>
            </div>
      </section>

      <Footer/>
     
    </>
  )
}

export default LandingPage