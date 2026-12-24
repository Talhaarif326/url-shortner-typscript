import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

let mongoServer: MongoMemoryServer;

const connectToTestDb = async () => {
  mongoServer = new MongoMemoryServer();
  await mongoServer.start();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
};

const clearTestDb = async () => {
  const collections = mongoose.connection.collections;

  await Promise.all(
    Object.values(collections).map((collection) => collection.deleteMany({})),
  );
};

const deleteTestDb = async () => {
  await mongoose.connection.close();
  await mongoServer.stop();
};

export default { connectToTestDb, clearTestDb, deleteTestDb };
