import express from "express"
import { registerUser , loginUser , getUserData } from "../controller/user.js"
import { tokenAuth } from "../middleware/userAuth.js"
const router = express.Router()
router.post("/register", registerUser)
router.post("/login", loginUser)
router.get('/', tokenAuth , getUserData)

export default router