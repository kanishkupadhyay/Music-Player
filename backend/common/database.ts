import mongoose from "mongoose";
import seedCountries from "../seeder/country.seeder.ts";
import seedAdmin from "../seeder/admin.seeder.ts";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  seedPromise: Promise<void> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached =
  globalThis.mongooseCache ??
  (globalThis.mongooseCache = {
    connection: null,
    promise: null,
    seedPromise: null,
  });

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState !== 1) {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("Missing MONGO_URI in environment.");
    }

    if (!cached.promise) {
      cached.promise = mongoose.connect(mongoUri).catch((error: unknown) => {
        cached.promise = null;
        throw error;
      });
    }

    cached.connection = await cached.promise;
  }

  if (!cached.seedPromise) {
    cached.seedPromise = Promise.all([seedCountries(), seedAdmin()])
      .then(() => undefined)
      .catch((error: unknown) => {
        cached.seedPromise = null;
        throw error;
      });
  }

  await cached.seedPromise;
  return cached.connection ?? mongoose;
}
