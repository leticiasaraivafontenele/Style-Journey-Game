import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../db/connection.js";

export interface UserAttributes {
  id: number;
  username: string;
  email: string;
  password: string;
  refreshToken: string | null;
  avatarId: number;
  level: number;
  hasSeenIntro: boolean;
}

type UserCreationAttributes = Optional<UserAttributes, "id" | "refreshToken" | "avatarId" | "level" | "hasSeenIntro">;

export interface UserInstance extends Model<UserAttributes, UserCreationAttributes>, UserAttributes {}

export const AVATAR_ID_MIN = 1;
export const AVATAR_ID_MAX = 8;

export const USERNAME_UNIQUE_INDEX = "users_username_unique";
export const EMAIL_UNIQUE_INDEX = "users_email_unique";

export const User = sequelize.define<UserInstance>("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isEmail: true },
    set(value: string) {
      this.setDataValue("email", value.trim().toLowerCase());
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  refreshToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  avatarId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: AVATAR_ID_MIN,
    validate: { min: AVATAR_ID_MIN, max: AVATAR_ID_MAX },
  },
  level: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  hasSeenIntro: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}, {

  indexes: [
    { name: USERNAME_UNIQUE_INDEX, unique: true, fields: ["username"] },
    { name: EMAIL_UNIQUE_INDEX, unique: true, fields: ["email"] },
  ],
});
