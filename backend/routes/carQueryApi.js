import express from 'express'
import makeModel from '../models/makeModel.js';
import modelsModel from '../models/modelModel.js';

const vehicleRouter = express.Router()

// Get all makes from database
vehicleRouter.get('/makes', async (req, res) => {
  try {
    const makes = await makeModel.find().sort({ name: 1 });
    res.json({ success: true, makes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch makes' });
  }
});

// Get models for a make
vehicleRouter.get('/models/:makeName', async (req, res) => {
  const { makeName } = req.params;
  try {
    // Find the make document by name (case-insensitive)
    const makeDoc = await makeModel.findOne({ name: new RegExp(`^${makeName}$`, 'i') });

    if (!makeDoc) {
      return res.status(404).json({ success: false, message: 'Make not found' });
    }

    // Use the ObjectId of the make to find related models
    const models = await modelsModel.find({ make: makeDoc._id }).sort({ name: 1 });

    res.json({ success: true, models });
  } catch (err) {
    console.error('Error fetching models:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch models' });
  }
});


// Add a new make and model

vehicleRouter.post('/make-and-model', async (req, res) => {
  try {
    const { makeName, modelName } = req.body;

    if (!makeName) {
      return res.status(400).json({ success: false, message: 'Make name is required' });
    }

    //  Check if the make exists (case-insensitive)
    let make = await makeModel.findOne({ name: new RegExp(`^${makeName}$`, 'i') });

    // If the make does not exist, create it
    if (!make) {
      make = await makeModel.create({ name: makeName });
    }

    // If no model is provided, just return the make
    if (!modelName) {
      return res.json({
        success: true,
        message: 'Make added successfully (no model provided)',
        make,
      });
    }

    //  Check if the model under this make already exists
    const existingModel = await modelsModel.findOne({
      name: new RegExp(`^${modelName}$`, 'i'),
      make: make._id,
    });

    if (existingModel) {
      return res.status(409).json({
        success: false,
        message: 'Model already exists for this make',
        make,
        model: existingModel,
      });
    }

    //  Add the new model
    const model = await modelsModel.create({ name: modelName, make: make._id });

    res.json({ success: true, make, model });
  } catch (err) {
    console.error('Error in /make-and-model:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});


export default vehicleRouter;
