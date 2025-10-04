import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

export const tokenAuth = async (req, res, next)=>{
    const {myToken} = req.cookies
    if (!myToken) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(myToken, process.env.JWT_SECRET);
        console.log(decoded)
        req.user = decoded.id;
        next(); // Pass control to the next middleware or route handler
    } catch (err) {
        console.error('Token verification failed:', err);
        res.status(401).json({ message: 'Token is not valid' });
    }
}