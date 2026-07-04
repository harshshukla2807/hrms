import React from 'react'

const RequireAuth = ({children}) => {
      
      let token = localStorage.getItem("auth_token")
      console.log(token)
      
      if(!token){
            return <>
                  <Navigate to="/" replace/>
            </>
            
      }
      return children
}

export default RequireAuth