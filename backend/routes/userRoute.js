import { addCar, addClient, loginUser, getClients, getCars, deleteClient, addInspection, updateClient, updateCar, deleteCar, updateInspection, deleteInspection, getCarsByClient, getQuotations, addQuotation, deleteQuotation, updateQuotation, getInspections, getQuotationById, updateQuotationStatus } from "../controllers/userController.js"
import express from 'express'
import upload from '../middlewares/multer.js';
import authUser from "../middlewares/authUser.js";
import authAdmin from "../middlewares/authAdmin.js";


const userRouter = express.Router()

userRouter.post('/login',loginUser);
userRouter.post('/add-client',authAdmin, addClient)
userRouter.post('/add-car',authAdmin, addCar)
userRouter.get('/get-clients',authAdmin, getClients)
userRouter.get('/get-cars', getCars)
userRouter.get('/get-client-cars', getCarsByClient)
userRouter.delete('/delete-client/:id',authAdmin, deleteClient);
userRouter.delete('/delete-car/:id',authAdmin, deleteCar);
userRouter.put('/update-client/:id',authAdmin, updateClient);
userRouter.put('/update-car/:id',authAdmin, updateCar);
userRouter.post('/add-inspection',authUser,upload.single('videoFile'), addInspection);
userRouter.get('/get-inspections', getInspections)
userRouter.put('/update-inspection/:id',authUser, upload.single('videoFile'), updateInspection);
userRouter.delete('/delete-inspection/:id',deleteInspection);
userRouter.post('/add-quotation',authAdmin, addQuotation);
userRouter.get('/get-quotations', getQuotations);
userRouter.delete('/delete-quotation/:id', deleteQuotation);
userRouter.put('/update-quotation/:id', authAdmin, updateQuotation);
userRouter.put('/update-quotation-status/:id',  updateQuotationStatus);
userRouter.get('/get-quote/:id', getQuotationById);




export default userRouter