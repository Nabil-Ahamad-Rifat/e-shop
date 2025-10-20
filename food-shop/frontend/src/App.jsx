import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import SignUp from './page/signUp'
import SignIn from './page/SignIn'
import ForgotPass from './page/forgotPass';
export const serverurl = "http://localhost:8000";

function App() {
  return (
   <Routes>
    <Route path='/signup' element={<SignUp/>}/>
    <Route path='/signin' element={<SignIn/>}/>
    <Route path='/forgotpassword' element={<ForgotPass/>}/>
   </Routes>

  )
}

export default App