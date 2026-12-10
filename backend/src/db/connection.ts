import { Sequelize } from "sequelize";
import { config } from "../config/env.js";

export const sequelize = new Sequelize(config.db.database, config.db.username, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: "postgres",
  logging: false,
});

export const connectDatabase = async (): Promise<void> => {
  await sequelize.authenticate();
  console.log("Database connection authenticated successfully.");

  await import("../model/index.js");

  await sequelize.sync({ alter: !config.isProduction });
  console.log("Database models synchronized successfully.");
};

export const closeDatabase = async (): Promise<void> => {
  await sequelize.close();
};
