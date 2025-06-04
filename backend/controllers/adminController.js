import validator from 'validator';
import bcrypt from 'bcrypt';
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import inspectionModel from '../models/inspectionModel.js';
import quotationModel from '../models/quotationModel.js';
import clientModel from '../models/clientModel.js';
import carModel from '../models/carModel.js';
import adminModel from '../models/adminModel.js';
import { comparePassword, hashPassword } from '../utils/hash.js';
import crypto from 'crypto';
import sendEmail from '../utils/sendEmail.js';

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
//API for adding admin


 const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await adminModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Admin already exists" });
    }

    const hashed = await hashPassword(password);
    const newAdmin = new adminModel({ name, email, password: hashed });
    await newAdmin.save();

    res.status(201).json({ success: true, message: "Admin created successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


//API for requesting admin password reset



 const requestPasswordReset = async (req, res) => {
  const { email } = req.body;

  try {
    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    const token = crypto.randomBytes(32).toString('hex');
    admin.resetPasswordToken = token;
    admin.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
    await admin.save();

    const resetLink = `${process.env.CLIENT_URL}/reset-password/${token}`;

    await sendEmail(email, 'Password Reset Request', `
      <p>You requested to reset your password.</p>
      <p><a href="${resetLink}">Click here to reset your password</a></p>
      <p>This link will expire in 15 minutes.</p>
    `);

    res.json({ success: true, message: 'Password reset email sent.' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};



//API for reseting admin password
const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    const admin = await adminModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!admin) {
      return res.status(400).json({ success: false, message: 'Invalid or expired token' });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    admin.password = hashed;
    admin.resetPasswordToken = null;
    admin.resetPasswordExpires = null;

    await admin.save();

    res.json({ success: true, message: 'Password successfully reset' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};




//api for admin login
 const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Admin not found" });
    }

    const isMatch = await comparePassword(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ success: true, token, admin: { id: admin._id, name: admin.name, email: admin.email } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//API for getting users

const getUsers = async (req, res) => {

    try {
        const users = await userModel.find({}, '-password').sort({ createdAt: -1 });
        res.json({ success: true, users })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}


//API for updating user

const updateUser = async (req, res) => {
  try {
    const { id } = req.params; 
    const { name, email, password } = req.body;

    
    if (!name && !email && !password) {
      return res.json({ success: false, message: "No fields provided for update" });
    }

    // Finding the existing user
    const user = await userModel.findById(id);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Prepare update object
    const updatedFields = {};

    if (name) updatedFields.name = name;

    if (email) {
      if (!validator.isEmail(email)) {
        return res.json({ success: false, message: "Invalid email format" });
      }
      updatedFields.email = email;
    }

    if (password) {
      if (password.length < 8) {
        return res.json({ success: false, message: "Password must be at least 8 characters" });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updatedFields.password = hashedPassword;
    }

  
    await userModel.findByIdAndUpdate(id, updatedFields);

    res.json({ success: true, message: "User updated successfully" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};



//API for deleting a user

const deleteUser = async (req, res) => {

    try {
        const id = req.params.id;
        const user = await userModel.findByIdAndDelete(id);
        if (!user) {
            return res.json({ success: false, message: 'User not found' })
        }

        return res.json({ success: true, message: 'User deleted successfully', user })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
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


// API for getting all cars

const getAllCars = async (req, res) => {

    try {
        const cars = await carModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, cars })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export { addUser, loginAdmin, getAllInspections, getAllQuotations, getAllClients, getTodayInspections, getUsers, deleteUser,updateUser,getAllCars,registerAdmin,requestPasswordReset, resetPassword }