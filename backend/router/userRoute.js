import express from 'express'
import {getAllUser, getUser, registerUser,updateUser,userLogin} from '../controller/userController.js'
import { userAuth } from '../middleware/userAuth.js';
import {isAdmin} from '../middleware/isAdmin.js'

const router=express.Router();

router.post("/login",userLogin);
router.post("/register",registerUser);
router.post('/check',userAuth);
router.get('/getUser',userAuth,getUser);
router.put('/updateUser',userAuth,updateUser);
router.get('/all',userAuth,isAdmin,getAllUser);


export default router

