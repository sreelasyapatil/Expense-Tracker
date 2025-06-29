import React from 'react'
import { SignUp } from '@clerk/clerk-react'

function Signup() {
  return (
    <div className='container d-flex justify-content-center my-3' >
      <SignUp />
    </div>
  )
}

export default Signup