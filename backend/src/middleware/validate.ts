import { RequestHandler } from "express";
import { ZodTypeAny } from "zod";

interface ValidationSchemas {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
}

export const validate =
  ({ body, params }: ValidationSchemas): RequestHandler =>
  (req, _res, next) => {
    try {
      if (params) req.params = params.parse(req.params);
      if (body) req.body = body.parse(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
