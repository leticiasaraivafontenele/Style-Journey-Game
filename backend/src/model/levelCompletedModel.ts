import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../db/connection.js";

export const QUALITY_MIN = 1;
export const QUALITY_MAX = 3;
export const EVALUATION_MAX_LENGTH = 300;

export interface LevelCompletedAttributes {
  id: number;
  idUser: number;
  level: number;
  userSolution: string;
  quality: number | null;
  evaluation: string | null;
}

type LevelCompletedCreationAttributes = Optional<LevelCompletedAttributes, "id" | "quality" | "evaluation">;

export interface LevelCompletedInstance
  extends Model<LevelCompletedAttributes, LevelCompletedCreationAttributes>,
    LevelCompletedAttributes {}

export const LevelCompleted = sequelize.define<LevelCompletedInstance>("LevelCompleted", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  idUser: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "Users", key: "id" },
  },
  level: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userSolution: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  quality: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: { min: QUALITY_MIN, max: QUALITY_MAX },
  },
  evaluation: {
    type: DataTypes.STRING(EVALUATION_MAX_LENGTH),
    allowNull: true,
  },
});
