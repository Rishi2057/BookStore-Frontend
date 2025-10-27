import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { MdOutlineModeEdit } from 'react-icons/md'
import { serverURL } from '../../service/serverURL'
import { updateProfileAPI } from '../../service/allAPI'
import { toast } from 'react-toastify'
import { adminProfileUpdateContext } from '../../context/ContextShare'

function AdminSettings() {
  const [settingDetail, setSettingDetail] = useState({
    profile: "",
    username: "",
    password: "",
    cpassword: ""
  })
  console.log(settingDetail);

  const [existingProfile, setExistingProfile] = useState("")
  const [token, setToken] = useState("")
  const [preview, setPreview] = useState("")

  console.log(preview);

  const handleUpload = (e) => {
    console.log(e.target.files[0]);
    setSettingDetail({ ...settingDetail, profile: e.target.files[0] })
    if (e.target.files[0] != "") {
      const url = URL.createObjectURL(e.target.files[0])
      console.log(url);
      setPreview(url)
    }
  }

  const handleReset = () => {
    let user = JSON.parse(sessionStorage.getItem("existingUser"))
    setSettingDetail({ ...settingDetail, username: user.username, password: user.password, cpassword: user.password })
    setExistingProfile(user.profile)
    setPreview("")
  }

  const handleSubmit = async () => {
    const { username, password, cpassword } = settingDetail

    if (!username || !password || !cpassword) {
      alert("Fill the form completly")
    } else {
      if (password != password) {
        alert("Password Must Match")
      } else {
        // create reqHeader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        if (preview) {
          // formData to send file
          const reqBody = new FormData()
          for (let key in settingDetail) {
            if (key != "cpassword") {
              reqBody.append(key, settingDetail[key])
            }
          }
          console.log(reqBody);

          const result = await updateProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Update SuccessFull")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
             setAdminProfileUpdateStatus(result)
          } else {
            toast.error("Something Went Wrong")
          }
        } else {
          const result = await updateProfileAPI({ username, password, profile: existingProfile }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Update SuccessFull")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          }
        }
      }
    }
  }


  const {setAdminProfileUpdateStatus} = useContext(adminProfileUpdateContext)

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      let user = JSON.parse(sessionStorage.getItem("existingUser"))
      setSettingDetail({ ...settingDetail, username: user.username, password: user.password, cpassword: user.password })
      setExistingProfile(user.profile)
    }
  }, [])


  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_5fr] '>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-5 h-screen'>
          <h1 className='text-3xl font-semibold text-center'>Settings</h1>
          <div className='md:grid grid-cols-2 gap-10 px-10 mt-4 '>
            <div>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium porro dignissimos atque iure harum, est placeat cum cumque dicta nisi delectus, iusto hic culpa inventore. Temporibus suscipit saepe unde eligendi illo soluta cumque nostrum exercitationem cupiditate! Tenetur, unde deserunt rem error obcaecati, architecto asperiores quas in neque ut saepe sapiente possimus. Voluptatem dicta amet eum dolore nisi! Non nisi atque debitis veritatis error, asperiores itaque mollitia quaerat quis, nihil dolore maxime libero laudantium ratione recusandae dolores hic iste at suscipit. Accusantium sit voluptatibus animi necessitatibus amet perspiciatis dolore porro, consequatur non quis excepturi saepe velit cum, eligendi cumque recusandae explicabo.</p>
            </div>
            <div>
              <div className='bg-slate-500 rounded w-full min-h-fit py-15'>
                <div className='flex justify-center pb-10'>
                  <label htmlFor="upload">
                    <div className='relative'>
                      <input onChange={(e) => handleUpload(e)} className='hidden' type="file" name="avatar" id="upload"
                      />
                      {existingProfile == "" ? <img
                        className='w-24 h-24 rounded-full'
                        src={preview ? preview : "https://png.pngtree.com/png-vector/20190508/ourmid/pngtree-upload-cloud-vector-icon-png-image_1027251.jpg"}
                        alt="Upload Avatar"
                      />
                        :
                        <img
                          className='w-24 h-24 rounded-full'
                          src={preview ? preview : `${serverURL}/upload/${existingProfile}`}
                          alt="Upload Avatar"
                        />}
                      <button type="button" className='px-2 py-2 bg-amber-300 text-white rounded absolute bottom-0 right-0' onClick={() => document.getElementById('upload').click()}><MdOutlineModeEdit /></button>
                    </div>
                  </label>
                </div>
                <div className='flex flex-col gap-2 justify-center px-10'>
                  <input value={settingDetail.username} onChange={(e) => setSettingDetail({ ...settingDetail, username: e.target.value })} placeholder='username' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                  <input value={settingDetail.password} onChange={(e) => setSettingDetail({ ...settingDetail, password: e.target.value })} placeholder='password' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                  <input value={settingDetail.cpassword} onChange={(e) => setSettingDetail({ ...settingDetail, cpassword: e.target.value })} placeholder='confirm password' type="text" className='bg-white w-full py-1 outline-0 px-2 rounded' />
                </div>
                <div className='flex justify-between px-10 gap-5 pt-10'>
                  <button onClick={handleReset} className='px-4 py-2 text-white bg-amber-600 rounded w-full cursor-pointer hover:bg-amber-500'>Reset</button>
                  <button onClick={handleSubmit} className='px-4 py-2 text-white bg-green-600 rounded w-full cursor-pointer hover:bg-green-500'>Submit</button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSettings