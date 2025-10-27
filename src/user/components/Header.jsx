import React, { useContext, useEffect, useState } from 'react'
import { GrInstagram } from "react-icons/gr";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaCircleUser } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { serverURL } from '../../service/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';


function Header() {
  const [clickstatus, setClickStatus] = useState(false)
  const [dropdownstatus, setDropdownstatus] = useState(false)
  const [token, setToken] = useState("")
  const [userProfile, setuserProfile] = useState("")
  const { userProfileUpdateStatus } = useContext(userProfileUpdateContext)
  const Navigate = useNavigate()
  console.log(userProfile);

  const handleLogOut = () => {
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    Navigate("/")
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      setuserProfile(JSON.parse(sessionStorage.getItem("existingUser")).profile)
    }
  }, [userProfileUpdateStatus])
  // console.log(token);


  return (
    <>
      <div className='p-3 flex justify-between items-center'>
        <div className='flex items-center'>
          <img src="https://png.pngtree.com/png-vector/20240515/ourmid/pngtree-open-book-logo-png-image_12467719.png" alt="" style={{ width: "70px", height: "60px" }} />
          <h1 className='flex md:hidden font-bold'>BOOK STORE</h1>

        </div>
        <div className='ms-38'>
          <h1 className='text-4xl hidden md:flex font-bold'>BOOK STORE</h1>
        </div>
        <div className='hidden md:flex items-center'>
          <GrInstagram className='text-2xl me-2' />
          <BiLogoFacebookCircle className='text-2xl me-2' />
          <FaSquareXTwitter className='text-2xl me-2' />
          {!token ? <div className='ms-3'>
            <Link to={"/login"}>
              <button className='flex px-4 py-3 border border-black rounded items-center'><FaCircleUser className='me-3' />Login</button>

            </Link>
          </div>
            :


            <div class="inline-block z-50 relative">
              <button onClick={() => setDropdownstatus(!dropdownstatus)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white  text-sm font-semibold text-gray-900 shadow-xs  hover:bg-gray-50">
                <img src={userProfile == "" ? "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=" : userProfile.startsWith("https") ? userProfile : `${serverURL}/upload/${userProfile}`} className='rounded-full' style={{ width: "40px", height: "40px" }} alt="" referrerPolicy='no-referrer' />
              </button>

              {dropdownstatus && <div anchor="bottom end" popover class=" absolute right-0 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">

                  <Link to={"/profile"}>
                    <a href="#" class="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Profile</a>
                  </Link>

                  <button onClick={handleLogOut} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Log out</button>
                </div>
              </div>}
            </div>}


        </div>
      </div>


      <nav className='bg-gray-900 p-3'>
        <div className=' md:hidden flex justify-between items-center'>
          <span onClick={() => setClickStatus(!clickstatus)}><GiHamburgerMenu className='text-white text-3xl' /></span>


          {!token ? <Link to={"/login"}>
            <button className=' cursor-pointer flex px-4 py-3 border border-white text-white rounded items-center'><FaCircleUser className='me-3' />Login</button>
          </Link>
            :

            <div className="inline-block relative">
              <button onClick={() => setDropdownstatus(!dropdownstatus)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50">
                <img src={userProfile == "" ? "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=" : userProfile.startsWith("https") ? userProfile : `${serverURL}/upload/${userProfile}`} className='' style={{ width: "30px", height: "30px" }} alt="" referrerPolicy='no-referrer' />

              </button>

              {dropdownstatus && <div anchor="bottom end" popover class=" absolute right-0 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1 z-50">

                  <Link to={"/profile"}>
                    <a href="#" class="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Profile</a>
                  </Link>

                  <button onClick={handleLogOut} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Log out</button>
                </div>
              </div>}
            </div>}

        </div>
        <ul className={clickstatus ? "md:flex text-white" : 'md:flex hidden justify-center text-white gap-10'}>
          <Link to={"/"}><li>Home</li></Link>
          <Link to={"/all-books"}><li>Books</li></Link>
          <Link to={"/careers"}><li>Careers</li></Link>
          <Link to={"/contact"}><li>Contact</li></Link>
        </ul>
      </nav>
    </>
  )
}

export default Header