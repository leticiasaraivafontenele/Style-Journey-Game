import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

interface TokenPayload {
  sub: string;
}

const sign = (userId: number, secret: string, expiresIn: "120m" | "7d"): string =>
  jwt.sign({}, secret, { subject: String(userId), expiresIn });

const verify = (token: string, secret: string): number | null => {
  try {
    const { sub } = jwt.verify(token, secret) as TokenPayload;
    const userId = Number(sub);
    return Number.isInteger(userId) ? userId : null;
  } catch {
    return null;
  }
};

export const generateAccessToken = (userId: number): string =>
  sign(userId, config.jwt.accessSecretKey, config.jwt.accessTokenExpiry);

export const generateRefreshToken = (userId: number): string =>
  sign(userId, config.jwt.refreshSecretKey, config.jwt.refreshTokenExpiry);

export const verifyAccessToken = (token: string): number | null => verify(token, config.jwt.accessSecretKey);

export const verifyRefreshToken = (token: string): number | null => verify(token, config.jwt.refreshSecretKey);
