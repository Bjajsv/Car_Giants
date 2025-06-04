import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import clientModel from "../models/clientModel.js";
import validator from 'validator';
import carModel from "../models/carModel.js";
import mongoose from "mongoose";
import { v2 as cloudinary } from 'cloudinary';
import inspectionModel from "../models/inspectionModel.js";
import quotationModel from "../models/quotationModel.js";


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

    // Check for all required fields
    if (!make || !model || !year || !plateNo || !owner) {
      return res.status(400).json({ success: false, message: "Missing details" });
    }

    // Ensure owner is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ success: false, message: "Invalid client ID format" });
    }

    // Ensure client exists
    const client = await clientModel.findById(owner);
    if (!client) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }

    // Check if plateNo is already taken
    const existingCar = await carModel.findOne({ plateNo: plateNo.trim().toUpperCase() });
    if (existingCar) {
      return res.status(409).json({ success: false, message: "A car with this plate number already exists" });
    }

    const carData = {
      make,
      model,
      year,
      plateNo: plateNo.trim().toUpperCase(),
      owner
    };

    const newCar = new carModel(carData);
    await newCar.save();

    res.json({ success: true, message: "Car added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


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


//API for deleting a car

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
        const cars = await carModel.find({}).populate('owner', 'name').sort({ createdAt: -1 });
        res.json({ success: true, cars })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}





//API for adding inspection

const addInspection = async (req, res) => {

    try {

        const { car, radios, texts } = req.body;
        const userId = req.userId;


        const videoFile = req.file;

        //checking for all data to add inspection
        if (!car || !radios || !texts || !videoFile) {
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
        const videoUpload = await cloudinary.uploader.upload(videoFile.path, { resource_type: "video" })
        const videoUrl = videoUpload.secure_url





        const inspectionData = {
            car,
            user: userId,
            inspectionVideo: videoUrl,
            inspection1: radios[0],
            inspection2: radios[1],
            inspection3: radios[2],
            inspection4: radios[3],
            inspection5: radios[4],
            inspection6: radios[5],
            inspection7: radios[6],
            inspection8: radios[7],
            inspection9: radios[8],
            inspection10: radios[9],
            inspection11: radios[10],
            inspection12: radios[11],
            inspection13: radios[12],
            inspection14: radios[13],
            inspection15: radios[14],
            inspection16: radios[15],
            inspection17: radios[16],
            inspection18: radios[17],
            inspection19: radios[18],
            inspection20: radios[19],
            inspection21: radios[20],
            inspection22: radios[21],
            inspection23: radios[22],
            inspection24: radios[23],
            inspection25: texts[0],
            inspection26: texts[1],
            inspection27: texts[2],
            inspection28: texts[3],
            inspection29: texts[4],
            inspection30: texts[5],
            inspection31: texts[6],
            inspection32: texts[7],
            inspection33: texts[8],
            inspection34: texts[9],
            inspection35: texts[10],
            inspection36: texts[11],
            inspection37: texts[12],
            inspection38: texts[13],
            inspection39: texts[14],
            video: videoUrl,

        }


        const newInspection = new inspectionModel(inspectionData);
        await newInspection.save()

        res.json({ success: true, message: "Inspection added successfully" })



    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

//API for getting inspections

const getInspections = async (req, res) => {

    try {
        const inspections = await inspectionModel.find({}).populate({
            path: 'car',
            select:'make model plateNo',
            populate: {
                path: 'owner',
                select:'name phone',
                model: 'client' 
            }
        }).populate('user' ,'name').sort({ createdAt: -1 });
        res.json({ success: true, inspections })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API for updating  an inspection 

const updateInspection = async (req, res) => {
    try {
        const { car, radios, texts } = req.body;
        const userId = req.userId;
        const inspectionId = req.params.id;
        const videoFile = req.file;

        // Validate required fields
        if (!car || !radios || !texts) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        // Validate inspection ID
        if (!mongoose.Types.ObjectId.isValid(inspectionId)) {
            return res.status(400).json({ success: false, message: "Invalid inspection ID" });
        }

        // Check if inspection exists
        const existingInspection = await inspectionModel.findById(inspectionId);
        if (!existingInspection) {
            return res.status(404).json({ success: false, message: "Inspection not found" });
        }

        // Validate car ID
        if (!mongoose.Types.ObjectId.isValid(car)) {
            return res.status(400).json({ success: false, message: "Invalid car ID format" });
        }

        const carExists = await carModel.findById(car);
        if (!carExists) {
            return res.status(404).json({ success: false, message: "Car not found" });
        }

        // If a new video is provided, upload to Cloudinary
        let videoUrl = existingInspection.video;
        if (videoFile) {
            const uploadResult = await cloudinary.uploader.upload(videoFile.path, { resource_type: "video" });
            videoUrl = uploadResult.secure_url;
        }

        // Build the updated data object
        const updatedInspectionData = {
            car,
            user: userId,
            inspectionVideo: videoUrl,
            inspection1: radios[0],
            inspection2: radios[1],
            inspection3: radios[2],
            inspection4: radios[3],
            inspection5: radios[4],
            inspection6: radios[5],
            inspection7: radios[6],
            inspection8: radios[7],
            inspection9: radios[8],
            inspection10: radios[9],
            inspection11: radios[10],
            inspection12: radios[11],
            inspection13: radios[12],
            inspection14: radios[13],
            inspection15: radios[14],
            inspection16: radios[15],
            inspection17: radios[16],
            inspection18: radios[17],
            inspection19: radios[18],
            inspection20: radios[19],
            inspection21: radios[20],
            inspection22: radios[21],
            inspection23: radios[22],
            inspection24: radios[23],
            inspection25: texts[0],
            inspection26: texts[1],
            inspection27: texts[2],
            inspection28: texts[3],
            inspection29: texts[4],
            inspection30: texts[5],
            inspection31: texts[6],
            inspection32: texts[7],
            inspection33: texts[8],
            inspection34: texts[9],
            inspection35: texts[10],
            inspection36: texts[11],
            inspection37: texts[12],
            inspection38: texts[13],
            inspection39: texts[14],
            video: videoUrl,
        };

        await inspectionModel.findByIdAndUpdate(inspectionId, updatedInspectionData);

        res.json({ success: true, message: "Inspection updated successfully" });
    } catch (error) {
        console.error("Update inspection error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

//API for deleting an inspection

const deleteInspection = async (req, res) => {

    try {
        const inspectionId = req.params.id;
        const inspection = await inspectionModel.findByIdAndDelete(inspectionId);
        if (!inspection) {
            return res.json({ success: false, message: 'Inspection not found' })
        }

        return res.json({ success: true, message: 'Inspection deleted successfully', inspection })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}


//API for getting car by client id

const getCarsByClient = async (req, res) => {
    try {
        const { clientId } = req.query;

        // Validate the clientId
        if (!clientId) {
            return res.status(400).json({ success: false, message: "Client ID is required" });
        }


        // Validate ObjectId format
        if (!mongoose.Types.ObjectId.isValid(clientId)) {
            return res.status(400).json({ success: false, message: "Invalid Client ID format" });
        }


        const cars = await carModel.find({ owner: clientId });

        res.json({ success: true, cars })
    } catch (error) {
        console.error("Error fetching cars:", error);
        res.status(500).json({ success: false, message: "Server error fetching cars" });
    }
};


//API for adding quotation


const addQuotation = async (req, res) => {
    try {
        const { client, car, date, items, total } = req.body;
        const userId = req.admin._id;


        // Validate required fields
        if (!client || !car || !date || !items || !Array.isArray(items) || items.length === 0 || total == null) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        if (!mongoose.Types.ObjectId.isValid(client) || !mongoose.Types.ObjectId.isValid(car)) {
            return res.status(400).json({ success: false, message: "Invalid client or car ID format" });
        }


        // Ensure each item has required properties
        const validatedItems = items.map((item) => {
            const { item: itemName, unitPrice, quantity, subTotal } = item;

            if (!itemName || unitPrice == null || quantity == null || subTotal == null) {
                throw new Error("Incomplete item details");
            }

            return {
                item: itemName,
                unitPrice,
                quantity,
                subTotal
            };
        });


        // Create and save quotation
        const newQuotation = new quotationModel({
            user: userId,
            client,
            car,
            date,
            items: validatedItems,
            total,
        });

        await newQuotation.save();

        res.json({ success: true, message: "Quotation added successfully",quotation:newQuotation })
    } catch (error) {
        console.error("Error adding quotation:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


//API for getting quotations

const getQuotations = async (req, res) => {

    try {
        const quotations = await quotationModel.find({}).populate('client', 'name').populate('user', 'name').populate('car', 'make model plateNo').sort({ createdAt: -1 });
        res.json({ success: true, quotations })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}


//API for getting quotation by id

const getQuotationById = async (req, res) => {

    try {
        const quote = await quotationModel.findById(req.params.id).populate('client', 'name phone').populate('user', 'name').populate('car', 'make model plateNo').lean();
        res.json( quote)
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API for updating quotation

const updateQuotation = async (req, res) => {
    try {
        const { id } = req.params; // quotation ID
        const { client, car, date, items, total } = req.body;
        const userId = req.userId;

        // Validate ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid quotation ID format" });
        }

        // Validate required fields
        if (!client || !car || !date || !items || !Array.isArray(items) || items.length === 0 || total == null) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        if (!mongoose.Types.ObjectId.isValid(client) || !mongoose.Types.ObjectId.isValid(car)) {
            return res.status(400).json({ success: false, message: "Invalid client or car ID format" });
        }

        // Validate and sanitize items
        const validatedItems = items.map((item) => {
            const { item: itemName, unitPrice, quantity, subTotal } = item;

            if (!itemName || unitPrice == null || quantity == null || subTotal == null) {
                throw new Error("Incomplete item details");
            }

            return {
                item: itemName,
                unitPrice,
                quantity,
                subTotal
            };
        });

        // Update the quotation
        const updatedQuotation = await quotationModel.findOneAndUpdate(
            { _id: id, user: userId }, // Ensure only the owner's quotation is updated
            {
                client,
                car,
                date,
                items: validatedItems,
                total
            },
            { new: true } // Return the updated document
        );

        if (!updatedQuotation) {
            return res.status(404).json({ success: false, message: "Quotation not found or unauthorized" });
        }

        res.json({ success: true, message: "Quotation updated successfully", data: updatedQuotation });

    } catch (error) {
        console.error("Error updating quotation:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

//API for updating quotation status

const updateQuotationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await quotationModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Quotation not found' });
    }

    res.json({ success: true, quotation: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



//API for deleting quotation
const deleteQuotation = async (req, res) => {

    try {
        const quotationId = req.params.id;
        console.log(quotationId)
        const quotation = await quotationModel.findByIdAndDelete(quotationId);
        if (!quotation) {
            return res.json({ success: false, message: 'quotation not found' })
        }

        return res.json({ success: true, message: 'Quotation deleted successfully', quotation })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}









export { loginUser, addClient, addCar, getClients, getCars, deleteClient, addInspection, updateClient, updateCar, deleteCar, updateInspection, deleteInspection, addQuotation, getCarsByClient, getQuotations, deleteQuotation, updateQuotation , getInspections , getQuotationById,updateQuotationStatus}