import { ErrorRequestHandler, RequestHandler } from "express";
import { UniqueConstraintError, ValidationError as SequelizeValidationError } from "sequelize";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError.js";
import { messages } from "../locale/pt-BR.js";
import { EMAIL_UNIQUE_INDEX, USERNAME_UNIQUE_INDEX } from "../model/userModel.js";

const UNIQUE_INDEX_MESSAGES: Record<string, string> = {
  [EMAIL_UNIQUE_INDEX]: messages.user.emailTaken,
  [USERNAME_UNIQUE_INDEX]: messages.user.usernameTaken,
};

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ message: messages.errors.routeNotFound });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: error.issues[0]?.message ?? messages.errors.invalidData,
      errors: error.issues.map(({ path, message }) => ({ field: path.join("."), message })),
    });
  }

  if (error instanceof UniqueConstraintError) {
    const constraint = (error.parent as { constraint?: string } | undefined)?.constraint ?? "";
    return res.status(409).json({ message: UNIQUE_INDEX_MESSAGES[constraint] ?? messages.errors.duplicateRecord });
  }

  if (error instanceof SequelizeValidationError) {
    return res.status(400).json({ message: messages.errors.invalidData });
  }

  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: messages.errors.invalidJson });
  }

  console.error("Unhandled error:", error);
  return res.status(500).json({ message: messages.errors.internal });
};
