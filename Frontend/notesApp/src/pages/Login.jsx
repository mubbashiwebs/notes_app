import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

import { checkAuth , loginUser } from '../redux/userSlices'
function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {isAuthenticated , isLoading , user , error} = useSelector((state)=>state.user)
    const [formData , setFormData] = useState({
        email:"",
        password:"",

    })
    console.log(isAuthenticated)
    useEffect(()=>{
        dispatch(checkAuth())
    },[])
    useEffect(()=>{
        if(isAuthenticated){
            navigate('/')
            
        }
    },[isAuthenticated])
    const HandleFormData=(field, value)=>{
        setFormData({
            ...formData,
            [field] : value
        })
    }

    const HandleSubmit = ()=>{
        if(!formData.email || !formData.password){
            toast.error('Fill all The fileds')
            return
        }

        dispatch(loginUser(formData))
      .unwrap() // Unwrap the payload for handling success/error
      .then(() => {
        toast.success('Successfully Login');

      })
      .catch((error) => {
      toast.error(error)
      });

    }

    console.log(formData)
  return (
    <div className="container">
        <div className="row">
            <div className="col">
                <h2>Welcome Back !</h2>
                <input type="email" name="email" onChange={(e)=>HandleFormData(e.target.name,e.target.value)} id="" placeholder='Enter your email' /><br /><br />
                <input type="password" name="password" onChange={(e)=>HandleFormData(e.target.name,e.target.value)} id="" placeholder='Enter your password' /><br /><br />
                <button onClick={HandleSubmit}>
                    {
                        isLoading? 'Loading' : 'Login'
                    }
                </button>
            </div>
        </div>
    </div>
  )
}

export default Login