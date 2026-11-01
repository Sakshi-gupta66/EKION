import { auth, googleProvider } from '../utils/firebase'
import { signInWithPopup } from 'firebase/auth'
import api from '../utils/axios'
import Home from './pages/home'
import getCurrentUser from './features/getCurrentUser'
import React, { useEffect } from 'react'

function App() {
useEffect(() => {
const getUser = async()=>{
  await getCurrentUser()
}
getUser()
},[])
  
  return (
    <>
    <Home/>
    </>
  )
}

export default App