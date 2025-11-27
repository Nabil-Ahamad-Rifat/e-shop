import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash  } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { serverurl } from "../App";
import axios from "axios";
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from "../../firebase";
import { ClipLoader }from "react-spinners"
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";


function SignUp() {
  const primarycolor = "#ff4d2d";
  const bgcolor = "#fff9f6";
  const borderColor = "#ddd";
  const [showpassword, setshowpassword]= useState(false);
  const [role,setrole]= useState("user");
  const navigate = useNavigate();
  const [fullname, setfullname]= useState("");
  const [email, setemail]= useState("");
  const [mobil, setmobil]= useState("");
  const [password, setpassword]= useState("");
  const [err, seterr] =useState("");
  const [loading, setloading]=useState(false);
  const Dispatch = useDispatch()



  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true)
    try {
      const result = await axios.post(
        `${serverurl}/api/auth/signup`,
        {
          fullName: fullname,
          email,
          password,
          mobile: mobil,
          role,
        },
        { withCredentials: true }
      );
      // store token if returned and dispatch user object if provided
      if (result?.data?.token) localStorage.setItem('token', result.data.token);
      Dispatch(setUserData(result.data.user || result.data));
      setloading(false)
      seterr("");
    } catch (error) {
      console.log(error);
      seterr(error.response.data.message);
      setloading(false)
    }
  };
  const hendelgooglesignup = async()=>{
    // google signup logic
     if(!mobil){
        return seterr("mobil number is required ")
      }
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
          role,
          mobile: mobil,
        },
        { withCredentials: true }
      );

      if (data?.data?.token) localStorage.setItem('token', data.data.token);
      Dispatch(setUserData(data.data.user || data.data));
    }
     catch (err) {
      console.error('Google sign-in failed', err);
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
        {/* fullname  */}
        <div className="mb-4">
      <label htmlFor="fullName" className="block text-gray-700 font-medium mb-1">Full name</label>
      <input id="fullName" name="fullName" type="text" className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Enter your name" style={{border:`1px solid ${borderColor}`}} onChange={(e)=>setfullname(e.target.value)} value={fullname} required />
        </div>
        {/* Email  */}
        <div className="mb-4">
      <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email </label>
      <input  id="email" name="email" type="email" className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Enter your email" style={{border:`1px solid ${borderColor}`}} value={email} onChange={(e)=>setemail(e.target.value)} required />
        </div>
        {/* phone number   */}
        <div className="mb-4">
      <label htmlFor="mobil" className="block text-gray-700 font-medium mb-1">Phone number</label>
      <input id="mobil" name="mobil" type="number" className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Enter your mobile number" style={{border:`1px solid ${borderColor}`}} value={mobil} onChange={(e)=>setmobil(e.target.value)} required />
        </div>
        {/*password   */}
        <div className="mb-4">
      <label htmlFor="password" className="block text-gray-700 font-medium mb-1">Password</label>
      <div className="relative">
      <input  id="password" name="password" type={!showpassword? "password":"text"} className="w-full border rounded-lg py-2 focus:outline-none bg-white text-orange-400 px-2 font-medium" placeholder="Password" style={{border:`1px solid ${borderColor}`}} value={password} onChange={(e)=>setpassword(e.target.value)} required />
        <button type="button" aria-label={showpassword ? "Hide password" : "Show password"} className="absolute right-3 top-3 text-gray-500 cursor-pointer" onClick={() => setshowpassword((prev) => !prev)}>{!showpassword ? <FaEye /> : <FaEyeSlash />}</button>
        </div>
        </div>
        {/* role  */}
        <div className="mb-4">
      <label htmlFor="role" className="block text-gray-700 font-medium mb-1">Role</label>
      <div className="flex gap-2 ">
        {
          ["user","owner","deliveryBoy"].map((r)=>(
            <button key={r} type="button" className="flex-1 border rounded-xl px-3 py-2 text-center font-medium transition-colors text- capitalize cursor-pointer"
            onClick={()=>setrole(r)}
            style={
              role===r?{
                backgroundColor:primarycolor,
                color:"#fff",
                border:`1px solid ${primarycolor}`
              }:{border:`1px solid ${borderColor}`}
            }
            >{r} </button>
          ))
        }
      </div>

        </div>
        {/* error show  */}
        <div>
          <p className="text-l text-red-500   text-center  ">*{err}</p>
        </div>
        {/* sign-up button */}

        <div>
          <button type="submit" className= {`w-full mt-4 flex items-center justify-center border rounded-lg px-2 py-2 bg-[#ff4d2d] text-white transition-duration-300 font-semibold hover:bg-[#e64323] cursor-pointer`} disabled={loading}>
            {loading?<ClipLoader size={20}></ClipLoader>:"Sign-Up"}
            
          </button >
          {/* google login */}
          <button type="button" onClick={hendelgooglesignup} className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-200  hover:bg-gray-100 "><FcGoogle size={20} /> <span> sign up with google </span></button>
          {/* already account */}
          <p className="text-center mt-4 text-l cursor-pointer" onClick={()=>{navigate("/signin")}}>Already have an account ? <span className={` cursor-pointer`} style={{color:primarycolor}} >sign-in</span></p>
        </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
