import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllNotes , getSingleNote , setSorting } from '../../redux/noteSlice'
import { toast } from 'react-toastify'


function NotesList({modalIsOpen , setIsOpen}) {
    const dispatch = useDispatch()
    const userState = useSelector((state) => state.user)
    const { notes, filteredNotes, currentNote, isLoading, error, searchQuery } = useSelector((state) => state.notes)

    useEffect(() => {

        dispatch(getAllNotes(userState.user? userState.user._id : '')).unwrap().then(()=>{
            dispatch(setSorting('A to Z'))
            toast.success('Get All Notes SuccessFully')
        }).catch((err)=>{
            toast.error(err)
            // console.log(err)

        })

    }, [userState.user])
    console.log(userState.user)
    console.log(error)

    const editNote = (id)=>{

        dispatch(getSingleNote({id , userId :userState.user._id})).unwrap().then(()=>{
            setIsOpen(true)
        }).catch((err)=>{
            console.log(err)
            toast.error(err)
        })
    }
    return (
        <div className="container my-5">
            <div className="row gy-3">
               { filteredNotes.length > 0 ? (
                    filteredNotes.map((note) => (
                        <div className="col-md-2 col-6" key={note._id}>
                            <div className={`card shadow ${note.bgColor} ${note.textColor} p-2`}>
                                <h3>{note.title}</h3>
                                <p>{note.description.slice(0, 50)}</p>
                                <div className="row gy-3 align-items-end">
                                    <div className="col-12">
                                        {new Date(note.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="col-12">
                                        <button onClick={() => editNote(note    ._id)} className='btn btn-success me-2'>E</button>
                                        <button className='btn btn-danger'>R</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12">
                        <h3>{isLoading? 'loading....':'Notes not Found'}</h3>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NotesList