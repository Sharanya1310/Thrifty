import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "../.env") });

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;

  console.log("Connected to DB:", db.databaseName);

  // list all databases on this cluster
  const admin = db.admin();
  const dbs = await admin.listDatabases();
  console.log("All databases:", dbs.databases.map(d => d.name));

  // check every database for a products collection with documents
  for (const { name } of dbs.databases) {
    const targetDb = mongoose.connection.client.db(name);
    const cols = await targetDb.listCollections({ name: "products" }).toArray();
    if (cols.length) {
      const cnt = await targetDb.collection("products").countDocuments();
      console.log(`DB "${name}" -> products: ${cnt}`);
    }
  }

  await mongoose.disconnect();
};

run().catch((e) => { console.error(e); process.exit(1); });
