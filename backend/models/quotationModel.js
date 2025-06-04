import mongoose from "mongoose"; 
import quotationDetailsSchema from "./quotationDetailsSchema.js";

const quotationSchema = new mongoose.Schema({
  quotationNumber: { type: String },
  status: {
    type: String,
    enum: ['pending', 'approved'],
    default: 'pending',
    lowercase: true,
    trim: true,
  },

  client: { type: mongoose.Schema.Types.ObjectId, ref: 'client', required: true },
  car: { type: mongoose.Schema.Types.ObjectId, ref: 'car', required: true },
  date: { type: Date, required: true },
  items: [quotationDetailsSchema],
  total: { type: Number, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'admin', required: true },

}, { timestamps: true, minimize: false });

// === PRE-SAVE HOOK ===
quotationSchema.pre('save', async function (next) {
  if (this.isNew) {
    const lastQuotation = await mongoose.model('quotation').findOne().sort({ createdAt: -1 });

    let lastNumber = 0;
    if (lastQuotation?.quotationNumber) {
      lastNumber = parseInt(lastQuotation.quotationNumber, 10);
    }

    const nextNumber = lastNumber + 1;
    if (nextNumber > 99999) {
      return next(new Error('Quotation number limit reached.'));
    }

    this.quotationNumber = String(nextNumber).padStart(5, '0');
  }
  next();
});

const quotationModel = mongoose.models.quotation || mongoose.model('quotation', quotationSchema);

export default quotationModel;
