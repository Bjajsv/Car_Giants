import { addCar, addClient, loginUser, getClients, getCars, deleteClient, addInspection, updateClient, updateCar, deleteCar } from "../controllers/userController.js"
import express from 'express'
import upload from '../middlewares/multer.js';
import authUser from "../middlewares/authUser.js";


const userRouter = express.Router()

userRouter.post('/login',loginUser);
userRouter.post('/add-client', addClient)
userRouter.post('/add-car', addCar)
userRouter.get('/get-clients', getClients)
userRouter.get('/get-cars', getCars)
userRouter.delete('/delete-client/:id', deleteClient);
userRouter.delete('/delete-car/:id', deleteCar);
userRouter.put('/update-client/:id', updateClient);
userRouter.put('/update-car/:id', updateCar);
userRouter.post('/add-inspection',authUser,upload.single('videoFile'), addInspection);



export default userRouter