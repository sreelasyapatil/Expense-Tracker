import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../SideBar' ;

function UserProfile() {
  return (
    <div className='d-flex' >
      <SideBar />

      <div style={{
        flexGrow: 1,
        overflowY: 'auto', // allows scrolling only in this container
        overflowX: 'hidden',
        height:"90vh"
      }} >
      <Outlet/>
      </div>
    </div>
  )
}

export default UserProfile