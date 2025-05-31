// seeders/seedMakesAndModels.js
import axios from 'axios';
import makeModel from '../models/makeModel.js';
import modelsModel from '../models/modelModel.js';

const types = ["passenger car", "truck", "bus", "truck tractor"];

const seedMakesAndModels = async () => {
  const makeSet = new Map();

  for (const type of types) {
    try {
      const response = await axios.get(
        `https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/${encodeURIComponent(type)}?format=json`
      );
      response.data.Results.forEach((make) => {
        makeSet.set(make.MakeName.toLowerCase(), make.MakeName);
      });
    } catch (err) {
      console.warn(`⚠️ Failed to fetch makes for type: ${type}`);
    }
  }

  console.log(`🔎 Fetched ${makeSet.size} unique makes.`);

  for (const makeName of makeSet.values()) {
    try {
      let makeDoc = await makeModel.findOne({ name: makeName });
      if (!makeDoc) {
        makeDoc = await makeModel.create({ name: makeName });
      }

      const modelRes = await axios.get(
        `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${encodeURIComponent(makeName)}?format=json`
      );

      const results = modelRes.data.Results;
      if (!Array.isArray(results)) continue;

      for (const model of results) {
        await modelsModel.updateOne(
          { name: model.Model_Name, make: makeDoc._id },
          { name: model.Model_Name, make: makeDoc._id },
          { upsert: true }
        );
      }

      console.log(`✅ Saved models for make: ${makeName}`);
    } catch (err) {
      console.error(`❌ Error with make "${makeName}":`, err.message);
    }
  }

  console.log('🎉 Seeding complete');
};

export default seedMakesAndModels;
