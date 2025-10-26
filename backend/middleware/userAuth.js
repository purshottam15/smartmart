import User from '../models/user.js'
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
export const userAuth=async(req,res,next)=>{
     try {
    const token = req.header("token");

     
    const decoded = jwt.verify(token,process.env.JWT_KEY); 

   
    const user = await User.findById(decoded.id).select("-password"); 

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    

  

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ message: "Error authenticating user", error });
  }
}