import { RequestHandler } from "express";
import { AppError } from "../errors/AppError.js";
import { messages } from "../locale/pt-BR.js";

export const authorizeSelf =
  (param: string): RequestHandler =>
  (req, _res, next) => {
    if (Number(req.params[param]) !== req.userId) {
      return next(new AppError(403, messages.auth.forbidden));
    }
    next();
  };
