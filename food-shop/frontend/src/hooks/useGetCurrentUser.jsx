import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { serverurl } from '../App'
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function useGetCurrentUser() {
    const dispatch = useDispatch();

    useEffect(()=>{
        const fetchUser = async ()=>{
            try {
                const result = await axios.get(`${serverurl}/api/user/current`,{withCredentials:true})
                // backend returns the user object directly
                dispatch(setUserData(result.data))
            } catch (error) {
                console.log('fetch current user error', error?.response?.data || error.message || error)
            }
        }
        fetchUser()
    },[]) 
}

export default useGetCurrentUser