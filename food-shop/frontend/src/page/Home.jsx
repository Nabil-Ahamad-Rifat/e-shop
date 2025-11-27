import React from 'react'
import { useSelector } from 'react-redux'
import UserDashboard from '../component/UserDashboard'
import OwnerDashboard from './../component/OwnerDashboard';
import DeliveryBoy from './../component/DeliveryBoy';
import Nav from '../component/Nav';

function Home() {
  const { userData } = useSelector((state) => state.user)

  return (
    <>
      <div className='w-[100vw] min-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]'>Home</div>
      {userData?.role === 'user' && <UserDashboard />}
      {userData?.role == "owner"&&<OwnerDashboard/>}
      {userData?.role=="deliveryBoy"&&<DeliveryBoy/>}
      <Nav/>

    </>
  )
}

export default Home