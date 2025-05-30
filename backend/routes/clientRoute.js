import express from 'express'
import { getInspectionById } from '../controllers/clientController.js'

const clientRouter = express.Router()


clientRouter.get('/get-inspection/:id', getInspectionById);

export default clientRouter