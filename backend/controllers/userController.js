import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import clientModel from "../models/clientModel.js";
import validator from 'validator';
import carModel from "../models/carModel.js";
import mongoose from "mongoose";
import {v2 as cloudinary} from 'cloudinary';
import inspectionModel from "../models/inspectionModel.js";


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


//API for updating client

const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone } = req.body;

    // Check if client exists
    const existingClient = await clientModel.findById(id);
    if (!existingClient) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    // Validate required fields
    if (!name || !email || !phone) {
      return res.json({ success: false, message: "Missing details" });
    }

    // Validate email format
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please enter a valid email" });
    }

    // Update client
    existingClient.name = name;
    existingClient.email = email;
    existingClient.phone = phone;

    await existingClient.save();

    res.json({ success: true, message: "Client updated successfully" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};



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

//API for updating car

const updateCar = async (req, res) => {
  try {
    const { id } = req.params;
    const { make, model, year, plateNo, owner } = req.body;

    // Check if car exists
    const existingCar = await carModel.findById(id);
    if (!existingCar) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Validate required fields
    if (!make || !model || !year || !plateNo || !owner) {
      return res.json({ success: false, message: "Missing details" });
    }

    // Validate owner ID and existence
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ success: false, message: 'Invalid client ID format' });
    }
    const client = await clientModel.findById(owner);
    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    // Update car fields
    existingCar.make = make;
    existingCar.model = model;
    existingCar.year = year;
    existingCar.plateNo = plateNo;
    existingCar.owner = owner;

    await existingCar.save();

    res.json({ success: true, message: "Car updated successfully" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


//API for deleting a cAR

const deleteCar = async (req, res) => {

    try {
        const carId = req.params.id;
        const car = await carModel.findByIdAndDelete(carId);
        if (!car) {
            return res.json({ success: false, message: 'Car not found' })
        }

        return res.json({ success: true, message: 'Car deleted successfully', car })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}



//API for getting clients 

const getClients = async (req, res) => {

    try {
        const clients = await clientModel.find({}, '_id name email phone').sort({ createdAt: -1 });
        res.json({ success: true, clients })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API for deleting a client

const deleteClient = async (req, res) => {

    try {
        const clientId = req.params.id;
        const client = await clientModel.findByIdAndDelete(clientId);
        if (!client) {
            return res.json({ success: false, message: 'Client not found' })
        }

        return res.json({ success: true, message: 'Client deleted successfully', client })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API for getting cars 

const getCars = async (req, res) => {

    try {
        const cars = await carModel.find({}).populate('owner','name').sort({ createdAt: -1 });
        res.json({ success: true, cars })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}





//API for adding inspection

const addInspection = async (req, res) => {

    try {

        const { car, radios, texts} = req.body;
        const userId = req.userId;
        

        const videoFile = req.file;

        //checking for all data to add inspection
        if (!car || !radios || !texts || !videoFile ) {
            return res.json({ success: false, message: "Missing details" })
        }

        if (!mongoose.Types.ObjectId.isValid(car)) {
            return res.status(400).json({ success: false, message: 'Invalid car ID format' });
        }
        const carExists = await carModel.findById(car);
        if (!carExists) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }


        //upload video to cloudinary
        const videoUpload = await cloudinary.uploader.upload(videoFile.path,{resource_type:"video"})
        const videoUrl = videoUpload.secure_url





        const inspectionData = {
            car,
            user:userId,
            inspectionVideo:videoUrl,
            inspection1:radios[0],
            inspection2:radios[1],
            inspection3:radios[2],
            inspection4:radios[3],
            inspection5:radios[4],
            inspection6:radios[5],
            inspection7:radios[6],
            inspection8:radios[7],
            inspection9:radios[8],
            inspection10:radios[9],
            inspection11:radios[10],
            inspection12:radios[11],
            inspection13:radios[12],
            inspection14:radios[13],
            inspection15:radios[14],
            inspection16:radios[15],
            inspection17:radios[16],
            inspection18:radios[17],
            inspection19:radios[18],
            inspection20:radios[19],
            inspection21:radios[20],
            inspection22:radios[21],
            inspection23:radios[22],
            inspection24:radios[23],
            inspection25:texts[0],
            inspection26:texts[1],
            inspection27:texts[2],
            inspection28:texts[3],
            inspection29:texts[4],
            inspection30:texts[5],
            inspection31:texts[6],
            inspection32:texts[7],
            inspection33:texts[8],
            inspection34:texts[9],
            inspection35:texts[10],
            inspection36:texts[11],
            inspection37:texts[12],
            inspection38:texts[13],
            inspection39:texts[14],
            video:videoUrl,
            
        }


        const newInspection = new inspectionModel(inspectionData);
        await newInspection.save()

        res.json({ success: true, message: "Inspection added successfully" })



    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}






export { loginUser, addClient, addCar, getClients, getCars, deleteClient, addInspection, updateClient,updateCar ,deleteCar}