import { addCar, addClient, loginUser, getClients, getCars, deleteClient, addInspection, updateClient, updateCar, deleteCar, updateInspection, deleteInspection, getCarsByClient, getQuotations, addQuotation, deleteQuotation, updateQuotation, getInspections, getQuotationById } from "../controllers/userController.js"
import express from 'express'
import upload from '../middlewares/multer.js';
import authUser from "../middlewares/authUser.js";


const userRouter = express.Router()

userRouter.post('/login',loginUser);
userRouter.post('/add-client',authUser, addClient)
userRouter.post('/add-car', addCar)
userRouter.get('/get-clients', getClients)
userRouter.get('/get-cars', getCars)
userRouter.get('/get-client-cars', getCarsByClient)
userRouter.delete('/delete-client/:id', deleteClient);
userRouter.delete('/delete-car/:id', deleteCar);
userRouter.put('/update-client/:id', updateClient);
userRouter.put('/update-car/:id', updateCar);
userRouter.post('/add-inspection',authUser,upload.single('videoFile'), addInspection);
userRouter.get('/get-inspections', getInspections)
userRouter.put('/update-inspection/:id',authUser, upload.single('videoFile'), updateInspection);
userRouter.delete('/delete-inspection/:id',deleteInspection);
userRouter.post('/add-quotation',authUser, addQuotation);
userRouter.get('/get-quotations', getQuotations);
userRouter.delete('/delete-quotation/:id', deleteQuotation);
userRouter.put('/update-quotation/:id', authUser, updateQuotation);
userRouter.get('/get-quote/:id', getQuotationById);




export default userRouter