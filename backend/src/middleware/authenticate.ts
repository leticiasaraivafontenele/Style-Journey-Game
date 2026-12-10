import { RequestHandler } from "express";
import { AppError } from "../errors/AppError.js";
import { messages } from "../locale/pt-BR.js";
import { verifyAccessToken } from "../utils/jwt.js";

export const authenticate: RequestHandler = (req, _res, next) => {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];

  if (scheme !== "Bearer" || !token) {
    return next(new AppError(401, messages.auth.unauthenticated));
  }

  const userId = verifyAccessToken(token);
  if (userId === null) {
    return next(new AppError(403, messages.auth.invalidToken));
  }

  req.userId = userId;
  next();
};
