import React from 'react'
import Left from './HOME/Left Part/Left'
import Right from './HOME/Right Part/Right'
import User from './HOME/Left Part/User'
import Signup from './components/Signup'
import Login from './components/Login'
import { useAuth } from './context/Authprovider'
import { Routes, Route, Navigate } from 'react-router-dom'
import Loading from './components/Loading'

function App() {
  const {authUser}=useAuth();
  console.log("Auth User in App.jsx:", authUser,);
  return (
   
    <Routes>
     <Route path='/' element={authUser? 
     (
      <div className='flex h-screen-full'>
      <Left/>
      <Right/>
      </div>
      ) 
      :
      (<Navigate to='/login' />)
      }/>
      <Route path='/login' element={authUser?<Navigate to="/"/>:<Login/>}/>
      <Route path='/signup' element={authUser?<Navigate to="/login"/>:<Signup/>}/>
       
    </Routes>
    
  )
}
export default App
