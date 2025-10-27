import React, { useState } from 'react'
import { FaRegUserCircle } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { googleLoginAPI, loginAPI, registerAPI } from '../../service/allAPI';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

function Auth({ register }) {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  console.log(userDetails);

  const navigate = useNavigate()

  const handleRegister = async () => {
    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      alert(`Fill the form completely`)
    }
    else {
      const result = await registerAPI(userDetails)
      console.log(result);

      if (result.status == 200) {
        toast.success("Registration Succesfull")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate("/login")
      } else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("Something went Wrong")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }

    }
  }

  const handleLogin = async () => {
    const { email, password } = userDetails
    if (!email || !password) {
      toast.error("Fill the form completly")
    } else {
      const result = await loginAPI(userDetails)
      console.log(result);
      if (result.status == 200) {
        setUserDetails({
          email: "",
          password: ""
        })
        toast.success("Login Successfull")
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        // bookstoreadmin@gmail.com
        if (result.data.existingUser.email == "bookstoreadmin@gmail.com") {
          setTimeout(() => {
            navigate("/admin-home")
          }, 3500);
        } else {
          setTimeout(() => {
            navigate("/")
          }, 3500);
        }


      } else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          email: "",
          password: ""
        })
      } else if (result.status == 403) {
        toast.warning(result.response.data)
        setUserDetails({
          email: "",
          password: ""
        })
      } else {
        toast.warning("something went wrong")
        setUserDetails({
          email: "",
          password: ""
        })
      }
    }
  }

  const handleGoogleLogin = async (credentialResponse) => {
    // console.log(credentialResponse);
    const details = jwtDecode(credentialResponse.credential)
    console.log(details);
    const result = await googleLoginAPI({ username: details.name, email: details.email, password: "googlepswd", profile: details.picture })
    console.log(result);
    if (result.status == 200) {

      toast.success("Login Successfull")
      sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
      sessionStorage.setItem("token", result.data.token)
      setTimeout(() => {
        navigate("/")
      }, 3500);
    }else{
      toast.warning("Something went Wrong")
    }


  }




  return (
    <>
      <div className='w-full flex justify-center items-center flex-col h-screen bg-[url("https://e1.pxfuel.com/desktop-wallpaper/499/555/desktop-wallpaper-hot-pink-flower-19-pink-flower.jpg")] bg-cover'>
        <h1 className='text-4xl font-bold text-white'>Book Store</h1>
        <div className='grid grid-cols-3 w-full mt-7'>
          <div></div>
          <div>
            <form action="" className='bg-gray-900 p-10 rounded flex justify-center items-center flex-col w-full'>
              <div style={{ width: "100px", height: "100px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                <FaRegUserCircle className='text-7xl' />

              </div>
              {register ? <h1 className='text-white text-2xl my-4'>Register</h1> :
                <h1 className='text-white text-2xl my-4'>Login</h1>}

              {register && <div className='my-2 w-full'>
                <label className='text-white my-3 ' htmlFor="">UserName</label>
                <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='Enter username' className='w-full bg-white rounded p-2' name="" id="" />
              </div>}
              <div className='my-3 w-full'>
                <label className='text-white my-3 ' htmlFor="">E-mail</label>
                <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="email" placeholder='Enter email' className='w-full bg-white rounded p-2' name="" id="" />
              </div>
              <div className='my-3 w-full'>
                <label className='text-white my-3 ' htmlFor="">Password</label>
                <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="text" placeholder='Enter password' className='w-full bg-white rounded p-2' name="" id="" />
              </div>
              <div className='my-3 w-full'>
                {register ? <button type='button' onClick={handleRegister} className='w-full bg-green-800 p-2 rounded text-white hover:bg-green-400 mb-2'>Register</button> :
                  <button type='button' onClick={handleLogin} className='w-full bg-green-800 p-2 rounded text-white hover:bg-green-400'>Login</button>}
              </div>
              {!register && <div>
                <p className='text-white'>------------or------------</p>
                <div className='my-3 w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      // console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
              </div>}

              <div className='text-white'>
                {register ? <p>Are you already a user?  <Link to={"/login"} className='text-blue-600 underline'>Login</Link></p> :
                  <p>Are you a new user?   <Link to={"/register"} className='text-blue-600 underline'>Register</Link></p>}
              </div>
            </form>
          </div>
          <div></div>
        </div>

      </div>
    </>
  )
}

export default Auth