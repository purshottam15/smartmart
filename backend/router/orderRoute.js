
import express from "express";
import  {userAuth}  from "../middleware/userAuth.js";
import {isAdmin} from '../middleware/isAdmin.js'
import { createOrder, getUserOrders, getAllOrders, getOrderById, updateOrderStatus } from "../controller/orderController.js";

const router = express.Router();


router.post("/create", userAuth, createOrder);
router.get("/getorder/:id", userAuth, getOrderById);


router.get("/myorders", userAuth, getUserOrders);


router.get("/all", userAuth, isAdmin, getAllOrders);
router.put("/update", userAuth, isAdmin, updateOrderStatus);

export default router;
