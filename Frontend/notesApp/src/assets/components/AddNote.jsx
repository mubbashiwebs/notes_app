import React, { useEffect, useState } from 'react'
import Modal from 'react-modal';
import { useDispatch , useSelector } from 'react-redux';
import { addNote, updateNote } from '../../redux/noteSlice';
import { toast } from 'react-toastify';
function AddNote({ modalIsOpen , setIsOpen}) {
    const dispatch = useDispatch()
    const {notes,filteredNotes,currentNote,isLoading,error,searchQuery} = useSelector((state)=> state.notes)
    const userState = useSelector((state)=> state.user)
console.log(userState)
    const [noteData , setNoteData] = useState({
        userId :"",
        title:'',
        description: '',
        bgColor:"",
        textColor:''
    })
    console.log(currentNote? currentNote.title :'')
    console.log(userState.user?userState.user._id : "" )
    const customStyles = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-45%',
            transform: 'translate(-50%, -50%)',
        },
        overlay: { background:"rgba(0, 0, 0, 0.5)"} 
    };

   
    console.log(noteData)
    console.log(filteredNotes)
  function openModal() {
    setIsOpen(true);
  }

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    // subtitle.style.color = '#f00';
  }
  console.log('#f00')
  function closeModal() {
    setIsOpen(false);
  }
   const handleNoteData = (field , value)=>{
    console.log(field)
    setNoteData({
        ...noteData,
        userId: userState.user?userState.user._id:null,
        [field] :value
    })
   }
   useEffect(() => {
    if (modalIsOpen) {
        // Set noteData when modal opens
        if (currentNote) {
            setNoteData({
                userId: userState.user ? userState.user._id : '',
                title: currentNote.title,
                description: currentNote.description,
                bgColor: currentNote.bgColor ||     '',
                textColor: currentNote.textColor || '',
            });
        } else {
            // Reset for a new note
            setNoteData({
                userId: userState.user ? userState.user._id : '',
                title: '',
                description: '',
                bgColor: 'bg-white',
                textColor: 'text-dark',
            });
        }
    }
}, [modalIsOpen, currentNote, userState]);
  const AddNote = ()=>{
    if(!noteData.description || !noteData.title ){
        toast.error("fill all the fields")
        return
    }
    if(!noteData.userId){
        toast.error('Please Login or Registered')
        return
    }
    if(currentNote){
        dispatch((updateNote({id:currentNote._id,userId:userState.user._id,noteData:noteData}))).unwrap()
        .then(()=>{
            toast.success('Note Upadted')
            setIsOpen(false)
        }).catch((error)=>{
            toast.error(error)
        })
    }
    else{
        dispatch(addNote(noteData)).unwrap()
        .then(()=>{
            toast.success('Note Added')
            setIsOpen(false)
        }).catch((error)=>{
            toast.error(error)
        })
    }
   
   
  }
    return (
        <>
            <div className='container my-5  '>
                <div className="row">
                    <div className="col text-end">
                        <button onClick={openModal} className='btn btn-primary'> Add</button>

                    </div>
                </div>
            </div>
            <Modal
                isOpen={modalIsOpen}
                style={customStyles}
                onAfterOpen={afterOpenModal}
                onRequestClose={closeModal}

                contentLabel="Example Modal"
            >
                        <button className='btn fw-bold text-end  ' onClick={closeModal}>X</button>
{
    currentNote &&(

                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h3>Update a Note</h3>
                        </div>
                        <div className="col">
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" name='title' value={noteData.title} onChange={(e)=>handleNoteData(e.target.name,e.target.value)} id="floatingInput" placeholder="Enter Title " />
                                    <label for="floatingInput">Title</label>
                            </div>
                            <div class="form-floating">
                                    <textarea name="description" rows={4} value={noteData.description} className='form-control' onChange={(e)=>handleNoteData(e.target.name,e.target.value)} id="floatingDescription"></textarea>
                                    <label for="floatingDescription">Description</label>
                            </div>
                            <div className="bg-colors row justify-content-start  ">
                                <h3>Background Color:</h3>
                                <div id='bgColor'  onClick={(e)=>handleNoteData(e.target.id,'bg-danger')}  className={`red col-3 ${noteData.bgColor=="bg-danger" ? 'border border-light-dark border-3' :""}  bg-danger rounded-5 `} style={{width:'30px', height:"30px"}}> </div>
                                <div  id='bgColor' onClick={(e)=>handleNoteData(e.target.id,'bg-success')} className={`green col-3 mx-2 ${noteData.bgColor=="bg-success" ? 'border border-light-dark border-3' :""}  bg-success rounded-5 `} style={{width:'30px', height:"30px"}}></div>
                                <div  id='bgColor' onClick={(e)=>handleNoteData(e.target.id,'bg-primary')} className={`blue col-3 ${noteData.bgColor=="bg-primary" ? 'border border-light-dark border-3' :""}  bg-primary rounded-5 `}style={{width:'30px', height:"30px"}}></div>
                            </div>
                            <div className="text-colors row justify-content-start g-2 ">
                                <h3>Text Color:</h3>
                                <div id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-dark')}  className={`black col-3 ${noteData.textColor=="text-dark" ? 'border border-light-dark border-3' :""}  bg-dark rounded-5 `} style={{width:'30px', height:"30px"}}> </div>
                                <div  id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-white')} className={`white col-3 mx-2 ${noteData.textColor=="text-white" ? 'border border-light-dark border-3' :""} shadow border-dark border  bg-white rounded-5 `}  style={{width:'30px', height:"30px"}}></div>
                                <div  id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-warning')} className={`yello col-3 ${noteData.textColor=="text-warning" ? 'border border-light-dark border-3' :""}  bg-warning rounded-5 `}  style={{width:'30px', height:"30px"}}></div>
                            </div>
                            <button className='btn btn-primary mt-3' onClick={AddNote}>Update</button>
                        </div>
                    </div>
                </div>
                )}
                {
                 !currentNote &&   (
                
                        <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h3>Add a Note</h3>
                        </div>
                        <div className="col">
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" name='title' onChange={(e)=>handleNoteData(e.target.name,e.target.value)} id="floatingInput" placeholder="Enter Title " />
                                    <label for="floatingInput">Title</label>
                            </div>
                            <div class="form-floating">
                                    <textarea name="description" rows={10} className='form-control' onChange={(e)=>handleNoteData(e.target.name,e.target.value)} id="floatingDescription"></textarea>
                                    <label for="floatingDescription">Description</label>
                            </div>
                            <div className="bg-colors row justify-content-start  ">
                                <h3>Background Color:</h3>
                                <div id='bgColor'  onClick={(e)=>handleNoteData(e.target.id,'bg-danger')}  className={`red col-3 ${noteData.bgColor=="bg-danger" ? 'border border-light-dark border-3' :""}  bg-danger rounded-5 `} style={{width:'30px', height:"30px"}}> </div>
                                <div  id='bgColor' onClick={(e)=>handleNoteData(e.target.id,'bg-success')} className={`green col-3 mx-2 ${noteData.bgColor=="bg-success" ? 'border border-light-dark border-3' :""}  bg-success rounded-5 `} style={{width:'30px', height:"30px"}}></div>
                                <div  id='bgColor' onClick={(e)=>handleNoteData(e.target.id,'bg-primary')} className={`blue col-3 ${noteData.bgColor=="bg-primary" ? 'border border-light-dark border-3' :""}  bg-primary rounded-5 `}style={{width:'30px', height:"30px"}}></div>
                            </div>
                            <div className="text-colors row justify-content-start g-2 ">
                                <h3>Text Color:</h3>
                                <div id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-dark')}  className={`black col-3 ${noteData.textColor=="text-dark" ? 'border border-light-dark border-3' :""}  bg-dark rounded-5 `} style={{width:'30px', height:"30px"}}> </div>
                                <div  id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-white')} className={`white col-3 mx-2 ${noteData.textColor=="text-white" ? 'border border-light-dark border-3' :""} shadow border-dark border  bg-white rounded-5 `}  style={{width:'30px', height:"30px"}}></div>
                                <div  id='textColor' onClick={(e)=>handleNoteData(e.target.id,'text-warning')} className={`yello col-3 ${noteData.textColor=="text-warning" ? 'border border-light-dark border-3' :""}  bg-warning rounded-5 `}  style={{width:'30px', height:"30px"}}></div>
                            </div>
                            <button className='btn btn-primary mt-3' onClick={AddNote}>Add</button>
                        </div>
                    </div>
                </div>
                 )}
            </Modal>
        </>

    )
}

export default AddNote