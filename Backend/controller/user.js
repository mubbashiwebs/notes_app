import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import dotenv from 'dotenv';
dotenv.config();
const maxAge = 3 ; // 3 days

export const registerUser = async (req,res)=>{
    var {username , email, password} = req.body
    console.log(123)
    console.log(req.body)
    try {
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'user already exists'})
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const newUser = new User({username, email , password:hashedPassword})
        await newUser.save();
        const userId = newUser._id
        const token = jwt.sign({ id : userId}, process.env.JWT_SECRET,  { expiresIn: maxAge });
        res.cookie('myToken', token ,  { httpOnly: true, maxAge: maxAge * 1000 })
        res.status(201).json({ message: 'User registered successfully',user:newUser });

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
        
    }
}

export const loginUser = async(req,res)=>{
    const {email , password} = req.body
    try {   
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(400).json({message:'Invalid Email'})
        }
        const passwordMatch = await bcrypt.compare(password , existingUser.password)
        if(!passwordMatch){
            return res.status(400).json({message:'Invalid Password'})

        }
        var userId = existingUser._id
        const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: maxAge });

        res.cookie('myToken', token, { httpOnly: true, maxAge: maxAge * 1000 });

        res.status(200).json({ message: 'Login successful' ,user:existingUser});
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
        
    }

}

export const getUserData = async(req, res) => {
    const existingUser = await User .findOne({ _id:req.user }).select('-password');
    console.log(existingUser)
    res.status(200).json({message:'successfully got data', user: existingUser });
};