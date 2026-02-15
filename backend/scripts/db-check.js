import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import Task from '../src/models/Task.js';

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to', process.env.MONGO_URI);

    const userCount = await User.countDocuments();
    const taskCount = await Task.countDocuments();

    console.log('Users:', userCount);
    console.log('Tasks:', taskCount);
    await mongoose.disconnect();
  } catch (err) {
    console.error('DB check failed:', err.message);
    process.exit(1);
  }
};

run();
