import { auth, googleProvider } from '../utils/firebase'
import { signInWithPopup } from 'firebase/auth'
import api from '../utils/axios'
import Home from './pages/home'
import getCurrentUser from './features/getCurrentUser'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'

function App() {
const dispatch = useDispatch()
useEffect(() => {
const getUser = async()=>{
  const data =await getCurrentUser()
  dispatch(setUserData(data))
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