import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash  } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { serverurl } from "../App";
import axios from "axios";
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";



function SignIn() {
  const primarycolor = "#ff4d2d";
  const bgcolor = "#fff9f6";
  const borderColor = "#ddd";
  const [showpassword, setshowpassword]= useState(false);

  const navigate = useNavigate();
  const [email, setemail]= useState("");
  const [password, setpassword]= useState("");
  const [err, seterr]=useState('');
  const [loading , setloading]= useState(false);
  const dispatch = useDispatch();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      if(!email){
        return seterr("enter valid email")
      }
      const result = await axios.post(
        `${serverurl}/api/auth/signin`,
        {
          email,
          password
        },
        { withCredentials: true }
      );
  dispatch(setUserData(result.data))
      seterr('');
      setloading(false);
    } catch (error) {
      seterr(error?.response?.data?.message);
      setloading(false);
    }
  };


    const hendelgooglesignin = async()=>{
    // google signup logic
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log('google signup result', result);
      // TODO: send returned user info (or ID token) to your backend to create account

      // Use result.user for user info returned by Firebase
      const data = await axios.post(
        `${serverurl}/api/auth/google-auth`,
        {
          fullName: result.user.displayName,
          email: result.user.email,
        },
        { withCredentials: true }
      );

      dispatch(setUserData(data.data))
    }
     catch (err) {
      console.error('Google sign-in failed', err);
      seterr(err?.response?.data?.message)
    }
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ backgroundColor: bgcolor }}
    >
      <div
        className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border`}
        style={{ borderColor }}
      >
    <h1 className="text-3xl font-bold mb-2" style={{ color: primarycolor }}>E-shop</h1>
    <p className="text-gray-600 mb-8">Create your account to get started with all types of products.</p>
        <form onSubmit={handleSubmit}>
        
        {/* Email  */}
        <div className="mb-4">
      <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email </label>
      <input  id="email" name="email" type="email" className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Enter your email" style={{border:`1px solid ${borderColor}`}} value={email} onChange={(e)=>setemail(e.target.value)} required />
        </div>
        
        {/*password   */}
        <div className="mb-4">
      <label htmlFor="password" className="block text-gray-700 font-medium mb-1">Password</label>
      <div className="relative">
      <input  id="password" name="password" type={!showpassword? "password":"text"} className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Password" style={{border:`1px solid ${borderColor}`}} value={password} onChange={(e)=>setpassword(e.target.value)} required />
        <button type="button" aria-label={showpassword ? "Hide password" : "Show password"} className="absolute right-3 top-3 text-gray-500 cursor-pointer" onClick={() => setshowpassword((prev) => !prev)}>{!showpassword ? <FaEye /> : <FaEyeSlash />}</button>
        </div>
        </div>
       
        
        {/* show error  */}
            <div>
              {err && <p className="text-l text-red-600 text-center "style={{textTransform:"capitalize"}}>* {err}</p>}
            </div>
        <div>
          {/* sign-up button */}
          <button type="submit" className= {`w-full mt-4 flex items-center justify-center border rounded-lg px-2 py-2 bg-[#ff4d2d] text-white transition-duration-300 font-semibold hover:bg-[#e64323] cursor-pointer`} >
            {loading?<ClipLoader size={20}/>:"Sign-In"}
          </button >
          {/* forgot section  */}
          <p className="text-right cursor-pointer" onClick={()=>{navigate("/forgotpassword")}}><span className={` cursor-pointer`} style={{color:primarycolor}} >Forgot password</span></p>
          {/* google login */}
          <button type="button" onClick={hendelgooglesignin} className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-200  hover:bg-gray-100 "><FcGoogle size={20} /> <span> sign up with google </span></button>
          {/* already account */}
          <p className="text-center mt-4 text-l cursor-pointer" onClick={()=>{navigate("/signup")}}>Want to create a new account  ? <span className={` cursor-pointer`} style={{color:primarycolor}} >sign-Up</span></p>
        </div>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
