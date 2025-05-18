import express from 'express'
import { addUser, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'

const adminRouter = express.Router()

adminRouter.post('/add-user',authAdmin, addUser)
adminRouter.post('/login', loginAdmin)


export default adminRouter