import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { config } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import router from "./route/routes.js";

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: config.server.corsOrigin,
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );
  app.use(express.json());
  app.use(cookieParser());

  app.use("/api", router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
