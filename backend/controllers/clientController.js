import mongoose from 'mongoose';
import inspectionModel from '../models/inspectionModel.js';
import carModel from '../models/carModel.js';



//API for getting inspection by id

const getInspectionById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validating MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid inspection ID format' });
    }
    const inspection = await inspectionModel.findById(id)
      .populate({
            path: 'car',
            select:'make model year plateNo',
            populate: {
                path: 'owner',
                select:'name',
                model: 'client' 
            }
        })
      .populate('user' ,'name'); 

    if (!inspection) {
      return res.status(404).json({ success: false, message: 'Inspection not found' });
    }

    res.json({ success: true, inspection });
  } catch (error) {
    console.error('Error fetching inspection:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};



export {getInspectionById}