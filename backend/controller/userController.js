import User from '../models/user.js'
import express from 'express'
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();




export const registerUser = async (req, res) => {
   try {
    const { email, name, password, phone, address, rollNo, gender } = req.body;

    

   
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });
    const salt = await bcrypt.genSalt(10); 
const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({ name, email, password:hashedPassword, phone, address, rollNo, gender });
    await user.save();

    

    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error in registration", error });
  }

};






export const userLogin=async(req,res)=>{
    const { email, password } = req.body;
    

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_KEY, {
      expiresIn: "3d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

export const getUser=async(req,res)=>{
  if(req.user){

    return res.status(200).json(req.user)
  }
  else{
    return res.status(400).send("error")
  }
}
export const getAllUser=async(req,res)=>{;
     const allUser=await User.find()
     if(allUser){

       res.status(200).json(allUser);
     }
     res.status(400).send({message:"error while getting user"});
}



export const updateUser = async (req, res) => {
  try {
    console.log(req.body)
    const userId = req.user._id; 
    const { name, address, rollNo, phone, gender } = req.body;

    
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: { name, address, rollNo, phone, gender },
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};

