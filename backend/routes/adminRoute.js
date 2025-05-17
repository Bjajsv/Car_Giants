import express from 'express'
import { addUser, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'

const adminRouter = express.Router()

adminRouter.post('/add-user', addUser)
adminRouter.post('/login', loginAdmin)


export default adminRouter