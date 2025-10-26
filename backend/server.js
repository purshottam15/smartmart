import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoute from "./router/productRoute.js";
import orderRoute from "./router/orderRoute.js";
import cartRoutes from "./router/cartRoute.js";
import userRoute from './router/userRoute.js'



dotenv.config();
const app=express();
connectDB();



//Using all middleware here---------

app.use(cors());
app.use(express.json());
// app.use(express.urlencoded({ extended: true }))




//All routes----------------------
app.use("/api/user",userRoute);
app.use("/api/product", productRoute);
app.use("/api/order", orderRoute);
app.use("/api/cart", cartRoutes);






const PORT=process.env.PORT||3000
app.listen(PORT,()=>{
    console.log("Server has been started");
})