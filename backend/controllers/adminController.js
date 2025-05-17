import validator from 'validator';
import bcrypt from 'bcrypt';
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';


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


export { addUser, loginAdmin }