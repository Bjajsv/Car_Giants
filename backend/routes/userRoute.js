import { loginUser } from "../controllers/userController.js"
import express from 'express'


const userRouter = express.Router()

userRouter.post('/login',loginUser);



export default userRouter