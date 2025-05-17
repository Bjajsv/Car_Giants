import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    phone:{type:String, required:true, unique:true},
}, {minimize:false})

const clientModel =mongoose.models.client || mongoose.model('client', clientSchema);

export default clientModel;