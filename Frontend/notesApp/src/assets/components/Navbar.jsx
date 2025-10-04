import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, setSorting  } from '../../redux/noteSlice';
import { logout } from '../../redux/userSlices';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
function Navbar() {
    const { isAuthenticated, user } = useSelector((state) => state.user);
    const { searchQuery } = useSelector((state) => state.notes)
    const dispatch = useDispatch()
    const [query, setQuery] = useState(searchQuery)


const LogoutUser = ()=>{
    dispatch(logout()).unwrap().then(()=>{
        toast.success('Logout SuccessFully')
        useNavigate('/login')
    })
    .catch((err)=>{
        toast.error(err)
    })
}
    useEffect(() => {
        dispatch(setSearchQuery(query))

    }, [query])
    return (
        <>
        <div className="container-fluid bg-primary text-white p-2">
            <div className="container">
                <div className="row align-items-center gy-3">
                    <div className="col-6 ">
                        <h3>Notes App</h3>
                    </div>
                    <div className="col-6 text-end  ">
                        {
                            user ? (
                                <>
                                    <button className='btn bg-white text-dark ms-2' onClick={LogoutUser} >Logout</button>
                                </>
                            )

                                : (
                                    <div>
                                        <Link to='/login'> <button className='btn bg-white text-dark'>Login</button></Link>
                                        <Link to='/register'> <button className='btn bg-white text-dark'>Register</button></Link>
                                    </div>
                                )
                        }
                    </div>
                    {/* <div className="col-md-4 col-12 ">
                <input type="text" placeholder='Search your notes' onChange={(e)=>setQuery(e.target.value)} className='form-control' name="" id="" />
            </div> */}

                </div>
            </div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-12 text-center  mt-4">
                        {
                            user?(
                                <h2>Welcome Back ! <span className='text-primary'>{user.username} </span>  </h2>
                            ) 
                            :(
                                <h2>Welcome to Notes App !   </h2>

                            )
                        }
                </div>
            </div>
        </div>
        </>
    )
}

export default Navbar