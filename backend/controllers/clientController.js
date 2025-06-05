import mongoose from 'mongoose';
import inspectionModel from '../models/inspectionModel.js';
import carModel from '../models/carModel.js';
import quotationModel from '../models/quotationModel.js';



//API for getting inspection and quotation by id


const getInspectionById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.json({ success: false, message: 'Invalid inspection ID format' });
    }

    // Find the inspection and populate car and user
    const inspection = await inspectionModel.findById(id)
      .populate({
        path: 'car',
        select: 'make model year plateNo',
        populate: {
          path: 'owner',
          select: 'name',
          model: 'client'
        }
      })
      .populate('user', 'name');

    if (!inspection) {
      return res.json({ success: false, message: 'Inspection not found' });
    }

    // Fetch quotation related to the same car
    const quotation = await quotationModel.findOne({ car: inspection.car._id })
      .populate('client', 'name phone')
      .populate('user', 'name')
      .populate('car', 'make model plateNo')
      .lean();

    res.json({
      success: true,
      inspection,
      quotation: quotation || null, // explicitly return null if not found
      message: quotation ? undefined : 'No quotation found for this car',
    });
  } catch (error) {
    console.error('Error fetching inspection:', error.message);
    res.json({ success: false, message: 'Server error' });
  }
};





export {getInspectionById}