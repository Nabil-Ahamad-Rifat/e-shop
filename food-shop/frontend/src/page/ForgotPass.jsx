import axios from "axios";
import React, { useState } from "react";
import { serverurl } from "../App";
import { IoMdArrowRoundBack } from "react-icons/io";
import {  useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

function ForgotPass() {
  const navigation = useNavigate();
  const primarycolor = "#ff4d2d";
  const bgcolor = "#fff9f6";
  const borderColor = "#ddd";
  const [email, setemail] = useState("");
  const [step, setstep] = useState(1);
  const [otp ,setotp]= useState("")
  const [newpassword ,setnewpassword]= useState("");
  const [retypepassword ,setretypepassword]= useState("");
  const [err,seterr] =useState("");
  const [loading, setloading]=useState(false);

  const handelsendotp = async () => {
    // send otp to email
    try {
      setloading(true);
      const result = await axios.post(`${serverurl}/api/auth/send-otp`, { email }, { withCredentials: true });
      console.log(result);
      seterr('');
      setstep(2);
      setloading(false)
    } catch (error) {
      console.log(error);
      setloading(false)
      seterr(error?.response?.data?.message);
    }
  };
  const handelVerifyOtp = async () => {
    // verify otp 
    try {
      setloading(true)
      const result = await axios.post(`${serverurl}/api/auth/otp-verify`, { email, otp }, { withCredentials: true });
      console.log(result);
      seterr('');
      setloading(false)
      setstep(3);
    } catch (error) {
      console.log(error);
      setloading(false)
      seterr(error?.response?.data?.message);
    }
  };
  const handelresepassword=async()=>{
    setloading(true)
    if(newpassword !== retypepassword){
        alert('password is not matched')
        seterr('password is not matched');
        return null;
    }
    try {
      const result = await axios.post(`${serverurl}/api/auth/reset-password`, { email, otp, password: newpassword }, { withCredentials: true });
      console.log(result);
      seterr('');
      setloading(false)
      navigation("/signin");
    } catch (error) {
      console.log(error);
      setloading(false)
    }
  }



  return (
    <div className="flex w-full items-center justify-center min-h-screen p-4" style={{ backgroundColor: bgcolor }}>
      {/*  back navigation */}
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className=" flex  items-center gap-4">
          <IoMdArrowRoundBack
            size={30}
            className={` text-xl`}
            style={{ color: primarycolor }}
            onClick={() => {
              navigation("/signin");
            }}
          />
          <h1
            className={`text-xl font-bold text-center`}
            style={{ color: primarycolor }}
          >
            Forgot password
          </h1>
        </div>
        {/* step 1 for this code  */}
        {step == 1 && (
          <div>
            {/* Email  */}
            <div className="mb-4 mt-4">
              <label
                htmlFor="email"
                className="block text-gray-500 font-medium mb-1"
              >
                Email you email to find you account{" "}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="w-full border rounded-lg py-2 focus:outline-none bg-white mt-1.5 text-orange-400 px-2 font-medium"
                placeholder="Enter your email"
                style={{ border: `1px solid ${borderColor}` }}
                value={email}
                onChange={(e) => setemail(e.target.value)}
                required
              />
            </div>
            {/* show error  */}
            <div>
              {err && <p className="text-l text-red-600 text-center "style={{textTransform:"capitalize"}}>* {err}</p>}
            </div>
            {/* sent otp */}
            <div>
              <button
                type="submit"
                className={`w-full mt-4 flex items-center justify-center border rounded-lg px-2 py-2 bg-[#ff4d2d] text-white transition-duration-300 font-semibold hover:bg-[#e64323] cursor-pointer`}style={{textTransform:"capitalize"}}
                onClick={handelsendotp}
              >
                {loading?<ClipLoader/>:"sent-otp"}
                
              </button>
            </div>
          </div>
        )}
        {/* step 2 for this code  */}
        {step == 2 && (
          <div>
            {/* Email  */}
            <div className="mb-4 mt-4">
              <label
                htmlFor="email"
                className="block text-gray-500 font-medium mb-1"
              >
                Enter otp sent to yout email 
              </label>
              <input
                id="otp"
                name="otp"
                type="text"
                className="w-full border rounded-lg py-2 focus:outline-none bg-white mt-1.5 text-orange-400 px-2 font-medium"
                placeholder="Enter your OTP"
                style={{ border: `1px solid ${borderColor}` }}
                value={otp}
                onChange={(e) => setotp(e.target.value)}
              />
            </div>
            
            {/* show error  */}
            <div>
              {err && <p className="text-l text-red-600 text-center "style={{textTransform:"capitalize"}}>* {err}</p>}
            </div>
            {/* verify otp button  */}
            <div>
              <button
                type="submit"
                className={`w-full mt-4 flex items-center justify-center border rounded-lg px-2 py-2 bg-[#ff4d2d] text-white transition-duration-300 font-semibold hover:bg-[#e64323] cursor-pointer`}style={{textTransform:"capitalize"}}
                onClick={handelVerifyOtp}
              >
                {loading?<ClipLoader/>:"verify-otp"}
                
              </button>
            </div>
          </div>
        )}
        {step == 3 && (
          <div>
            {/* Email  */}
            <div className="mb-4 mt-4">
              <label
                htmlFor="email"
                className="block text-gray-500 font-medium mb-1"
              >
                Enter you new password 
              </label>
              <input
                type="text"
                className="w-full border rounded-lg py-2 focus:outline-none bg-white mt-1.5 text-orange-400 px-2 font-medium"
                placeholder="Enter your new Password"
                style={{ border: `1px solid ${borderColor}` }}
                value={newpassword}
                onChange={(e) => setnewpassword(e.target.value)}
              />
              <label
                htmlFor="email"
                className="block text-gray-500 font-medium mb-1 mt-3"
              >
                Retype you new password 
              </label>
              <input
                type="password"
                className="w-full border rounded-lg py-2 focus:outline-none bg-white mt-1.5 text-orange-400 px-2 font-medium"
                placeholder="Retype your new Password"
                style={{ border: `1px solid ${borderColor}` }}
                value={retypepassword}
                onChange={(e) => setretypepassword(e.target.value)}
              />
            </div>


            {/* show error  */}
            <div>
              {err && <p className="text-l text-red-600 text-center "style={{textTransform:"capitalize"}}>* {err}</p>}
            </div>
            {/*  password change button */}
            <div>
              <button
                type="submit"
                className={`w-full mt-4 flex items-center justify-center border rounded-lg px-2 py-2 bg-[#ff4d2d] text-white transition-duration-300 font-semibold hover:bg-[#e64323] cursor-pointer`}style={{textTransform:"capitalize"}}
                onClick={handelresepassword}
              >
                {loading?<ClipLoader/>:"Reset password"}
                
              </button>
            </div>
          </div>
        )}


      </div>
    </div>
  );
}

export default ForgotPass;
