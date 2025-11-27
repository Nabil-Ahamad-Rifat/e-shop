import axios from 'axios';
import React, { useEffect } from 'react'
import { setcity } from '../redux/userSlice';
import { useDispatch, useSelector } from 'react-redux';

function usergetcity() {
    const dispatch=useDispatch();
    const apiKey = import.meta.env.VITE_GEOAPIKEY
    const {userData}=useSelector(state=>state.user) 
    useEffect(()=>{
        navigator.geolocation.getCurrentPosition(async(position)=>{
            // console.log(position)
            const latitute = position.coords.latitude;
            const longitude = position.coords.longitude;
            const result =await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitute}&lon=${longitude}&type=postcode&format=json&apiKey=${apiKey}`)
            // console.log(result)
            // console.log(result.data.results[0].county.split(" ")[0]);
            dispatch(setcity(result.data.results[0].county.split(" ")[0]));

        })
    },[userData])
  return (
    <div>

    </div>
  )
}

export default usergetcity;