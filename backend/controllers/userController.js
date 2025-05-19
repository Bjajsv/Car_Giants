import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import clientModel from "../models/clientModel.js";
import validator from 'validator';
import carModel from "../models/carModel.js";
import mongoose from "mongoose";


//API for user login



const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: 'Invalid credentials' })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

            res.json({ success: true, token })

        } else {

            res.json({ success: false, message: 'Invalid credentials' })

        }


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

//API for adding client

const addClient = async (req, res) => {

    try {

        const { name, email, phone } = req.body;

        //checking for all data to add user
        if (!name || !email || !phone) {
            return res.json({ success: false, message: "Missing details" })
        }

        //validating email format

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        const clientData = {
            name,
            email,
            phone,
        }


        const newClient = new clientModel(clientData);
        await newClient.save()

        res.json({ success: true, message: "Client added" })



    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}


//API for adding car

const addCar = async (req, res) => {

    try {

        const { make, model, year, plateNo, owner } = req.body;

        //checking for all data to add car
        if (!make || !model || !year || !plateNo || !owner) {
            return res.json({ success: false, message: "Missing details" })
        }

        // 2️ Ensure `owner` is a valid ObjectId and the client exists
        if (!mongoose.Types.ObjectId.isValid(owner)) {
            return res.status(400).json({ success: false, message: 'Invalid client ID format' });
        }
        const client = await clientModel.findById(owner);
        if (!client) {
            return res.status(404).json({ success: false, message: 'Client not found' });
        }


        const carData = {
            make, model, year, plateNo, owner
        }


        const newCar = new carModel(carData);
        await newCar.save()

        res.json({ success: true, message: "Car added" })



    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}


//API for getting clients 

const getClients = async (req, res) => {

    try {
        const clients = await clientModel.find({},'_id name email phone').sort({createdAt:-1});
        res.json({success:true,clients})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//API for deleting a client

const deleteClient = async (req, res) => {

    try {
        const clientId = req.params.id;
        const client = await clientModel.findByIdAndDelete(clientId);
        if(!client){
            return res.json({success:false, message:'Client not found'})
        }

        return res.json({success:true, message:'Client deleted successfully', client})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//API for getting cars 

const getCars = async (req, res) => {

    try {
        const cars = await carModel.find({},{_id:0}).sort({createdAt:-1});
        res.json({success:true,cars})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}





export { loginUser, addClient, addCar, getClients, getCars, deleteClient }