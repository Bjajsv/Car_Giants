import validator from 'validator';
import bcrypt from 'bcrypt';
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import inspectionModel from '../models/inspectionModel.js';
import quotationModel from '../models/quotationModel.js';
import clientModel from '../models/clientModel.js';


//API for adding user

const addUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        //checking for all data to add user
        if (!name || !email || !password) {
            return res.json({ success: false, message: "Missing details" })
        }

        //validating email format

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        //validating strong password

        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        //hashing doctor password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email,
            password: hashedPassword,
        }

        const newUser = new userModel(userData);
        await newUser.save()

        res.json({ success: true, message: "User added" })



    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

//api for admin login

const loginAdmin = async (req,res) => {

    try {

        const {email, password} = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {

            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({success:true,token})
            
        }else{
            res.json({success:false, message:"Invalid credentials"})
        }

        
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

// API for getting all inspections

const getAllInspections = async (req, res) => {

    try {
        const inspections = await inspectionModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, inspections })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// API for getting Todays inspections

const getTodayInspections = async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const inspections = await inspectionModel.find({
            createdAt: { $gte: startOfDay, $lte: endOfDay },
        }).sort({ createdAt: -1 });

        res.json({ success: true, inspections });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};


// API for getting all inspections

const getAllQuotations = async (req, res) => {

    try {
        const quotations = await quotationModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, quotations })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API for getting all clients 

const getAllClients = async (req, res) => {

    try {
        const clients = await clientModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, clients })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export { addUser, loginAdmin,getAllInspections, getAllQuotations,getAllClients,getTodayInspections }