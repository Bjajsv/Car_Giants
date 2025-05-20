import { addCar, addClient, loginUser, getClients, getCars, deleteClient, addInspection } from "../controllers/userController.js"
import express from 'express'
import upload from '../middlewares/multer.js';


const userRouter = express.Router()

userRouter.post('/login',loginUser);
userRouter.post('/add-client', addClient)
userRouter.post('/add-car', addCar)
userRouter.get('/get-clients', getClients)
userRouter.get('/get-cars', getCars)
userRouter.delete('/delete-client/:id', deleteClient);
userRouter.post('/add-inspection',upload.single('video'), addInspection);



export default userRouter