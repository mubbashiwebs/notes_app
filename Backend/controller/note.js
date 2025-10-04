import Note from "../models/note.js";

export const addNote = async(req,res)=>{
    const {title , description , userId , color}  = req.body
    try {
        const existingNote = await Note.findOne({userId , title})
        if(existingNote){
            return res.status(400).json({message: "Note already exist"})
        }
        const newNote = new Note(req.body)
        await newNote.save()
        res.status(201).json({message : "Note created successfully " , note : newNote})
    } catch (error) {
        res.status(500).json({ message: 'Error creating note', error: error.message });
        
    }
}

export const getAllNotes = async (req,res)=>{
    try {
        const {userId} = req.params
        console.log(userId)
        const notes = await Note.find({userId})
        console.log(notes)
        if(notes.length ==0){
            console.log('Notes not found')
             res.status(400).json({message:'Notes not founded'})
             return
        }
        res.status(200).json({message:"Notes founded successfully", notes:notes})
    } catch (error) {
        res.status(500).json({message:'server error', error:error.message})
    }
}

export const getSingleNote = async (req,res)=>{

    try {
        const {id , userId} = req.params
        console.log(id , userId)
        const note = await Note.findOne({_id:id,userId})
        if(!note){
            return res.status(404).json({message:'Note not found'})
        }
        res.status(201).json({message:'Note found successfully', note : note})
    } catch (error) {
        res.status(500).json({message:'server error', error:error.message})
        
    }
}

export const updateNote = async(req,res)=>{
    try {
        const {id , userId} = req.params
        const {title, description , bgColor , textColor} = req.body
        console.log(id , userId)
        console.log(req.body)
        
        const updatedNote = await Note.findOneAndUpdate(
            { _id: id, userId },
            { title, description , bgColor , textColor },
            { new: true }
        )
        if(!updatedNote){
            return res.status(404).json({message:'Note not found'})
        }
        res.status(200).json({messsag: 'Note updated successfully' , note:updatedNote})
    } catch (error) {
        res.status(500).json({message:'server error', error:error.message})
        
    }
}

export const deleteNote = async (req,res)=>{
    try {
        const { id, userId } = req.params;
        const deletedNote = await Note.findOneAndDelete({ _id: id, userId });
        if (!deletedNote) {
          return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json({ message: 'Note deleted successfully' });
      } catch (err) {
        res.status(500).json({ message: 'Error deleting note', error: err.message });
      }
}