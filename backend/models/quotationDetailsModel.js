import mongoose from "mongoose";

const quotationDetailsSchema = new mongoose.Schema({
    item: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true },
    subTotal: { type: Number, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'client', required: true },
}, { timestamps: true, minimize: false })



export default quotationDetailsSchema;