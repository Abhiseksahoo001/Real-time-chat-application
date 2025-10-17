import React from 'react'
import Search from './Search'
import User from './User'
import Logout from './Logout'

function Left() {
  return (
    <div className='border  w-[30%]  bg-black text-gray-400 border-white'>
      <Search/>
      <div className='h-[85vh] overflow-y-auto' style={{maxHeight:"calc(100vh - 100px)"}}>
       <User/>
      </div>
      
      <Logout/>
    </div>
  )
}

export default Left
