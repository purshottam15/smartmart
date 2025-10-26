// router/productRoute.js
import express from "express";
import { addProduct, getAllProducts, getProductByCode,updateProduct } from "../controller/productController.js";
import  {userAuth}  from "../middleware/userAuth.js";
import {isAdmin} from '../middleware/isAdmin.js'

const router = express.Router();

router.post("/add",userAuth,isAdmin,addProduct);
router.get("/getProduct/:id", getAllProducts);
router.get("/:code", getProductByCode);
router.put("/update/:id", updateProduct);
router.get("/get/:id", getProductByCode);

export default router;
