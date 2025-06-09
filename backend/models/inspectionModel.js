import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema({
    inspection1: { type: String, required: true },
    inspection2: { type: String, required: true },
    inspection3: { type: String, required: true },
    inspection4: { type: String, required: true },
    inspection5: { type: String, required: true },
    inspection6: { type: String, required: true },
    inspection7: { type: String, required: true },
    inspection8: { type: String, required: true },
    inspection9: { type: String, required: true },
    inspection10: { type: String, required: true },
    inspection11: { type: String, required: true },
    inspection12: { type: String, required: true },
    inspection13: { type: String, required: true },
    inspection14: { type: String, required: true },
    inspection15: { type: String, required: true },
    inspection16: { type: String, required: true },
    inspection17: { type: String, required: true },
    inspection18: { type: String, required: true },
    inspection19: { type: String, required: true },
    inspection20: { type: String, required: true },
    inspection21: { type: String, required: true },
    inspection22: { type: String, required: true },
    inspection23: { type: String, required: true },
    inspection24: { type: String, required: true },
    inspection25: { type: String, required: true },
    inspection26: { type: String, required: true },
    inspection27: { type: String, required: true },
    inspection28: { type: String, required: true },
    inspection29: { type: String, required: true },
    inspection30: { type: String, required: true },
    inspection31: { type: String, required: true },
    inspection32: { type: String, required: false },
    inspection33: { type: String, required: false },
    inspection34: { type: String, required: false },
    inspection35: { type: String, required: false },
    inspection36: { type: String, required: true },
    inspection37: { type: String, required: true },
    inspection38: { type: String, required: true },
    inspection39: { type: String, required: true },
    inspectionNumber: { type:String },
    car: { type: mongoose.Schema.Types.ObjectId, ref: 'car', required: true },
    inspectionVideo: { type: String, required: true },
    videoPublicId: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'user',required:true },
}, { timestamps: true, minimize: false });



// === PRE-SAVE HOOK ===
inspectionSchema.pre('save', async function (next) {
  if (this.isNew) {
    const lastInspection = await mongoose.model('inspection').findOne().sort({ createdAt:-1 });

    let lastNumber = 0;
    if (lastInspection && lastInspection.inspectionNumber) {
      lastNumber = parseInt(lastInspection.inspectionNumber, 10);
    }

    const nextNumber = lastNumber + 1;
    if (nextNumber > 99999) {
      return next(new Error('Inspection number limit reached.'));
    }

    this.inspectionNumber = String(nextNumber).padStart(5, '0');
  }
  next();
});


const inspectionModel = mongoose.models.inspection || mongoose.model('inspection', inspectionSchema);

export default inspectionModel;