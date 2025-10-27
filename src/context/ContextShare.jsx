import React, { createContext, useState } from 'react'

export const adminProfileUpdateContext = createContext("")
export const userProfileUpdateContext = createContext("")

function ContextShare({ children }) {
  const [adminProfileUpdateStatus, setAdminProfileUpdateStatus] = useState({})
  const [userProfileUpdateStatus, setuserProfileUpdateStatus] = useState({})

  return (
    <adminProfileUpdateContext.Provider value={{ adminProfileUpdateStatus, setAdminProfileUpdateStatus }} >
      <userProfileUpdateContext.Provider value={{ userProfileUpdateStatus, setuserProfileUpdateStatus }}>
        {children}
      </userProfileUpdateContext.Provider>
    </adminProfileUpdateContext.Provider>
  )
}

export default ContextShare