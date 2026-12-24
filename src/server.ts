/* eslint-disable no-console */
import app from './app.ts';
import mongoose from 'mongoose';

const PORT = Number(process.env.PORT) || 8000;

try {
  await mongoose.connect(process.env.MONGODB_URL as string);
  console.log('✅ Connected to MongoDB');
} catch (error) {
  console.error('❌ Error starting server:', error);
  process.exit(1);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
