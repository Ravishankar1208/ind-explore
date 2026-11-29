import mongoose from 'mongoose';

export async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not configured.');
  }

  await mongoose.connect(uri);
  console.info('Connected to MongoDB.');
}
