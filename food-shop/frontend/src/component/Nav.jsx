import React, { useState } from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { BsCart4 } from "react-icons/bs";
import { useSelector } from "react-redux";
import { GiCrossedSabres } from "react-icons/gi";

function Nav() {
  const { userData , city } = useSelector((state) => state.user);
  const [showsideinfo, setshowsideinfo] = useState(false);
  const [showsearch, setshowsearch] = useState(false);
  return (
    <div className="w-[99%] flex items-center justify-between md:justify-center gap-[30px] px-[20px] fixed top-0 z-[999] bg-[#fff9f6] overflow-visible">
      {showsearch && (
        <>
          <div className="lg:hidden md:hidden w-[90%] h-[70px] bg-white shadow-xl rounded-lg items-center gap-[20px]  flex fixed top-[70px]">
            {/* city  */}
            <div className="flex items-center w-[30%] overflow-hidden gap-[10px] p-[10px] border-r-[2px] border-gray-400">
              {/* use Tailwind sizing (w-8 = 32px). Remove duplicate size prop to avoid conflicts */}
              <IoLocationSharp size={25} className="text-[#ff4d2d]" />
              {/* name of city */}
              <div className="w-[80%] truncate text-gray-600">{city} </div>
            </div>

            {/* search part  */}
            <div className="w-[80%] flex items-center gap-[10px] ">
              <FiSearch size={25} className="text-[#ff4d2d]" />
              {/* input  */}
              <input
                type="text"
                placeholder="Search from e-store .."
                className=" px-[10px] text-gray-700 outline-0 w-full "
              />
            </div>
          </div>
        </>
      )}

      
      <h1 className="text-3xl font-bold mb-2 text-[#ff4d2d]">E-store</h1>

      <div className="md:w-[60%] lg:w-[40%] h-[70px] bg-white shadow-xl rounded-lg items-center gap-[20px] hidden  md:flex">
        {/* city  */}
        <div className="flex items-center w-[30%] overflow-hidden gap-[10px] p-[10px] border-r-[2px] border-gray-400">
          {/* use Tailwind sizing (w-8 = 32px). Remove duplicate size prop to avoid conflicts */}
          <IoLocationSharp size={25} className="text-[#ff4d2d]" />
          {/* name of city */}
          <div className="w-[80%] truncate text-gray-600">{city}</div>
        </div>

        {/* search part  */}
        <div className="w-[80%] flex items-center gap-[10px] ">
          <FiSearch size={25} className="text-[#ff4d2d]" />
          {/* input  */}
          <input
            type="text"
            placeholder="Search from e-store .."
            className=" px-[10px] text-gray-700 outline-0 w-full "
          />
        </div>
      </div>
      <>
        {/* card */}
        <div className="flex gap-[10px] relative">
          <BsCart4 size={25} className=" text-[#ff4d2d]" />
          <span className="absolute right-[-9px] top-[-12px] text-[#ff4d2d]">
            0
          </span>
        </div>
        {!showsearch ?<FiSearch
          size={25}
          className="text-[#ff4d2d] md:hidden"
          onClick={() => setshowsearch(true)}
        />:<GiCrossedSabres className="text-[#ff4d2d] md:hidden" onClick={()=>setshowsearch(false)}/> }
        
        <button className="hidden md:block px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] font-medium text-sm  ">
          My Orders
        </button>
        {/* profil icon button */}
        <div
          className="w-[40px] h-[40px] rounded-full items-center justify-center shadow-xl font-semibold cursor-pointer flex text-2xl capitalize bg-amber-600 text-white"
          onClick={() => setshowsideinfo((prev) => !prev)}
        >
          {userData?.fullName.slice(0, 1)}
        </div>
        {showsideinfo && (
          <>
            {/* popup */}
            <div className="fixed top-[80px] right-[10px] md:right-[10px] lg:right-[10%] w-[180px] bg-white shadow-2xl p-[20px] flex flex-col gap-[10px] z-[999]">
              <div className="text-[17px] font-semibold capitalize">
                {userData?.fullName}
              </div>
              <div>
                <h1 className="md:hidden capitalize font-semibold cursor-pointer text-[#ff4d2d]">
                  my order
                </h1>
              </div>
              <div className="text-2xl uppercase text-[#ff4d2d] font-semibold cursor-pointer ">
                <button className=" capitalize cursor-pointer">log out</button>
              </div>
            </div>
          </>
        )}
      </>
    </div>
  );
}

export default Nav;
