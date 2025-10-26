import express from "express";
import { addToCart, getUserCart, removeFromCart } from "../controller/cartController.js";
import { userAuth } from "../middleware/userAuth.js";
import { updateCartQuantity } from "../controller/cartController.js";

const router = express.Router();

router.post("/add", userAuth, addToCart);
router.get("/", userAuth, getUserCart);
router.delete("/:productId", userAuth, removeFromCart);
router.put("/update", userAuth, updateCartQuantity); 

export default router;
