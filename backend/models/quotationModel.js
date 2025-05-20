import mongoose from "mongoose";
import quotationDetailsSchema from "./quotationDetailsModel.js";

const quotationSchema = new mongoose.Schema({
    quoteNo: { type:Number,  required: true },
    status: { type:String, enum:['pending','approved','rejected'] ,default:'pending' },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'client', required: true },
    car: { type: mongoose.Schema.Types.ObjectId, ref: 'car', required: true },
    date: { type: Date, required: true },
    items: [quotationDetailsSchema],
    total: { type: Number, required: true },
    
}, { timestamps: true, minimize: false })

// === PRE-SAVE HOOK ===
QuotationSchema.pre('save', async function (next) {
  if (this.isNew) {
    const lastQuotation = await mongoose.model('Quotation').findOne().sort({ dateIssued: -1 });

    let lastNumber = 0;
    if (lastQuotation && lastQuotation.quotationNumber) {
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