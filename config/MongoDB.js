import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    console.log("Connecting to:", process.env.MONGO_URI); // ✅ for debug
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: 'prescripto',
    });
    console.log('✅ Database connected');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
