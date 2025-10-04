import React, { useEffect, useState } from 'react'
import Navbar from '../assets/components/Navbar'
import Filter from '../assets/components/filter'
import NotesList from '../assets/components/NotesList'
import { checkAuth } from '../redux/userSlices'
import { useDispatch , useSelector} from 'react-redux'

import AddNote from '../assets/components/AddNote'
function Home() {
  const [modalIsOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch()
  const { isLoading, isAuthenticated, user, error } = useSelector((state) => state.user);
  
console.log(error)
    useEffect(() => {
        console.log('disptach')
     dispatch(checkAuth())
    }, [])
    
  return (
    <div>
        <Navbar />
        <Filter />
        <AddNote modalIsOpen={modalIsOpen}  setIsOpen= {setIsOpen} />
        <NotesList modalIsOpen={modalIsOpen}  setIsOpen= {setIsOpen} />
    </div>
  )
}

export default Home