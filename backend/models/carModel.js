import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    plateNo: { type: String, required: true, unique: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
}, { timestamps: true, minimize: false })

const carModel = mongoose.models.car || mongoose.model('car', carSchema);

export default carModel;