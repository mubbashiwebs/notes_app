import mongoose from "mongoose";
const noteSchema = new mongoose.Schema({
    title:{
        type : String,
        required : true
    },
    description:{
        type : String,
        required : true
    },
    userId:{
        type : String,
        required : true
    },
   bgColor:{
        type : String,
     required : true,
        default:'white'
   },
   textColor:{
         type:String,
         required:true,
         default:"black"
   },
   createdAt:{
        type:Date,
         default:Date.now()
   }
})

const note = new mongoose.model('note' , noteSchema)
export default note