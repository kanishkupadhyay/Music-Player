import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import next from "next";
import CountryRoutes from "./backend/routes/country.routes.ts";
import SingerRoutes from "./backend/routes/singer.routes.ts";
import SongLikeRoutes from "./backend/routes/song-like.routes.ts";
import SongRoutes from "./backend/routes/song.routes.ts";
import UserRoutes from "./backend/routes/user.routes.ts";
import seedCountries from "./backend/seeder/country.seeder.ts";

const port = Number(process.env.PORT ?? 3000);
const dev = process.env.NODE_ENV !== "production";
const backendBasePath = process.env.BACKEND_API_BASE_PATH ?? "/api/v1";
const nextApp = next({ dev, dir: "." });
const nextHandler = nextApp.getRequestHandler();

const connectDbAndSeed = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("Missing MONGO_URI in environment.");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(process.env.MONGO_URI);
  await seedCountries();
};

const startServer = async () => {
  await connectDbAndSeed();
  await nextApp.prepare();

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use(`${backendBasePath}/user`, new UserRoutes().router);
  app.use(`${backendBasePath}/singer`, new SingerRoutes().router);
  app.use(`${backendBasePath}/country`, new CountryRoutes().router);
  app.use(`${backendBasePath}/song`, new SongRoutes().router);
  app.use(`${backendBasePath}/song-like`, new SongLikeRoutes().router);

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error("API error:", error);
    res.status(500).send("Internal Server Error");
  });

  app.all(/.*/, (req, res) => nextHandler(req, res));

  app.listen(port, () => {
    console.log(`App is running on http://localhost:${port}`);
    console.log(`Backend routes mounted at ${backendBasePath}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start application:", error);
  process.exit(1);
});
