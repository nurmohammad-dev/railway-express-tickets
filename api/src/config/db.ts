import { MongoClient } from 'mongodb';
import 'dotenv/config'

const client = new MongoClient(`mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-8gz8wod-shard-00-00.naba0ts.mongodb.net:27017,ac-8gz8wod-shard-00-01.naba0ts.mongodb.net:27017,ac-8gz8wod-shard-00-02.naba0ts.mongodb.net:27017/?ssl=true&replicaSet=atlas-nt90gz-shard-0&authSource=admin`);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

export const db = client.db('railwayDB');

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}