import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SignUp from './page/SignUp'
import SignIn from './page/SignIn'
import ForgotPass from './page/ForgotPass';
import useGetCurrentUser from './hooks/useGetCurrentUser';
import { useSelector } from 'react-redux';
import Home from './page/Home';
import usergetcity from './hooks/usergetcity';
export const serverurl = "http://localhost:8000";

function App() {
  usergetcity();
  useGetCurrentUser()
  const {userData}= useSelector(state=>state.user)
  return (
   <Routes>
    <Route path='/signup' element={!userData ? <SignUp/> : <Navigate to='/' />}/>
    <Route path='/signin' element={!userData?<SignIn/>:<Navigate to="/"/>}/>
    <Route path='/forgotpassword' element={<ForgotPass/>}/>
    <Route path='/' element={userData ? <Home /> : <Navigate to="/signin" /> } />
    <Route path='*' element={<Navigate to={userData ? '/' : '/signin'} />} />
   </Routes>

  )
}

export default App