import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import cookieParser from 'cookie-parser';
import noteRouter from './routes/note.js';
import userRouter from './routes/user.js';
connectDB()
dotenv.config()
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({origin: process.env.CLIENT_URL , credentials: true}))

app.use("/api/userAuth", userRouter)
app.use("/api/notes", noteRouter)
let port = process.env.PORT || 3000
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})
