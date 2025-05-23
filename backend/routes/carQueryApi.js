import express from 'express';
import axios from 'axios';

const vehicleRouter = express.Router();

// Helper to fetch and deduplicate makes from multiple vehicle types
vehicleRouter.get('/makes', async (req, res) => {
  const types = ["passenger car", "truck", "bus", "truck tractor"];
  const allMakes = new Map();

  try {
    for (const type of types) {
      const response = await axios.get(
        `https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/${encodeURIComponent(
          type
        )}?format=json`
      );

      response.data.Results.forEach((make) => {
        allMakes.set(make.MakeId, make.MakeName);
      });
    }

    // Convert and sort the makes
    const makes = Array.from(allMakes.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name));

    res.json({ success: true, makes });
  } catch (error) {
    console.error('Error fetching makes from NHTSA:', error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch makes' });
  }
});

// Get models for a specific make
vehicleRouter.get('/models/:make', async (req, res) => {
  const { make } = req.params;
  try {
    const response = await axios.get(
      `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${encodeURIComponent(make)}?format=json`
    );

    const models = response.data.Results.map((model) => ({
      modelId: model.Model_ID,
      modelName: model.Model_Name,
    }));

    res.json({ success: true, models });
  } catch (error) {
    console.error('Error fetching models from NHTSA:', error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch models' });
  }
});

export default vehicleRouter;
