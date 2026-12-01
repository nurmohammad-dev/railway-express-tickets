import { MongoClient } from 'mongodb';
import 'dotenv/config'

export const mongoClient = new MongoClient(`mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-8gz8wod-shard-00-00.naba0ts.mongodb.net:27017,ac-8gz8wod-shard-00-01.naba0ts.mongodb.net:27017,ac-8gz8wod-shard-00-02.naba0ts.mongodb.net:27017/?ssl=true&replicaSet=atlas-nt90gz-shard-0&authSource=admin`);

export async function connectToMongoDB() {
  try {
    await mongoClient.connect();
    console.log("You successfully connected to MongoDB!");
    return mongoClient;
  } catch (err) {
    console.dir(err);
    throw err;
  }
}

export const db = mongoClient.db('railwayDB');

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoClient.close();
}
