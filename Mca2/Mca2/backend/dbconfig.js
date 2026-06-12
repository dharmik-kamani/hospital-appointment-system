import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
import { MongoClient } from "mongodb";
const url = "mongodb+srv://maulik_7:ka@123456@cluster0.p1ocpiu.mongodb.net/?appName=Cluster0";
const dbname = "Todo";
export const collectionName = "tasks"; 
const client = new MongoClient(url);
export const connection = async () => {
  const connect = await client.connect();
  return connect.db(dbname);
};