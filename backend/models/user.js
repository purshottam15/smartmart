import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,lowercase:true},
    phone:{type:String,required:true},
    password:{type:String,required:true},
     gender: { type: String, enum: ["male", "female", "other","Male","Female"], default: "other" },
    address:{type:String,required:true},
    rollNo:{type:String,required:true},
    role: { type: String, enum: ["student", "admin"], default: "student" },
     isAdmin: { type: Boolean, default: false }
})
 

const User=mongoose.model('User',userSchema);
export default User;