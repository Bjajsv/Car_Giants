import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRoute.js';
import userRouter from './routes/userRoute.js';
import clientRouter from './routes/clientRoute.js';
import vehicleRouter from './routes/carQueryApi.js';
//app config
const app = express();
const port = process.env.PORT || 5000;
connectDB();
connectCloudinary();

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());



// api endpoint
app.use('/api/admin', adminRouter) 
app.use('/api/user', userRouter) 
app.use('/api/client', clientRouter) 
app.use('/api/car-query', vehicleRouter) 



app.listen(port, ()=>{
    console.log(`Server listening on port: ${port}`)
})


