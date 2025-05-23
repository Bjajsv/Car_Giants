import express from 'express'
import { addUser, getAllClients, getAllInspections, getAllQuotations, getTodayInspections, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'

const adminRouter = express.Router()

adminRouter.post('/add-user',authAdmin, addUser)
adminRouter.post('/login', loginAdmin)
adminRouter.get('/get-inspections', getAllInspections)
adminRouter.get('/get-today-inspections', getTodayInspections)
adminRouter.get('/get-quotations', getAllQuotations)
adminRouter.get('/get-clients', getAllClients)


export default adminRouter