// config/connectDB.js
import mongoose from 'mongoose';
import seedMakesAndModels from '../seed/seedMakesAndModels.js';
import makeModel from '../models/makeModel.js';

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/car-giants`);

    mongoose.connection.on('connected', () => {
      console.log('✅ Database connected');
    });

    // Optional: Seed only if no makes exist
    const makeCount = await makeModel.countDocuments();
    if (makeCount === 0) {
      console.log('🌱 Seeding makes and models...');
      await seedMakesAndModels();
    } else {
      console.log(`ℹ️ ${makeCount} makes already in DB. Skipping seeding.`);
    }

  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

export default connectDB;
