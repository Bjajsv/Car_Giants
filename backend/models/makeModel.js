import mongoose from "mongoose";

const makeSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
}, {  minimize:false})

const makeModel = mongoose.models.make || mongoose.model('make', makeSchema);

export default makeModel;