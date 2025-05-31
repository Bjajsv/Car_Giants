import mongoose from "mongoose";

const modelsSchema = new mongoose.Schema({
    name: { type: String, required: true },
    make: { type: mongoose.Schema.Types.ObjectId, ref: 'make', required: true },
}, { minimize: false })

modelsSchema.index({ name: 1, make: 1 }, { unique: true }); // Prevent duplicates per make

const modelsModel = mongoose.models.models || mongoose.model('models', modelsSchema);

export default modelsModel;