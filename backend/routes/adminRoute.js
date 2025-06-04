import express from 'express'
import { addUser, deleteUser, getAllCars, getAllClients, getAllInspections, getAllQuotations, getTodayInspections, getUsers, loginAdmin, registerAdmin, requestPasswordReset, resetPassword, updateUser } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'

const adminRouter = express.Router()

adminRouter.post('/add-user',authAdmin, addUser)
adminRouter.get('/get-users', getUsers)
adminRouter.delete('/delete-user/:id', deleteUser)
adminRouter.put('/update-user/:id', updateUser)
adminRouter.post('/login', loginAdmin)
adminRouter.post('/register',registerAdmin)
adminRouter.post('/request-password-reset', requestPasswordReset)
adminRouter.post('/reset-password/:token', resetPassword)
adminRouter.get('/get-inspections', getAllInspections)
adminRouter.get('/get-cars', getAllCars)
adminRouter.get('/get-today-inspections', getTodayInspections)
adminRouter.get('/get-quotations', getAllQuotations)
adminRouter.get('/get-clients', getAllClients)


export default adminRouter