import { z } from "zod";
import { format, messages } from "../locale/pt-BR.js";
import { idParam } from "./common.js";

const required = (field: string) => format(messages.validation.required, { field });
const invalid = (field: string) => format(messages.validation.invalid, { field });

const level = z
  .number({ required_error: required("level"), invalid_type_error: invalid("level") })
  .int(invalid("level"))
  .min(0, invalid("level"));

const userSolution = z
  .string({ required_error: required("userSolution"), invalid_type_error: invalid("userSolution") })
  .refine((value) => value.trim().length > 0, required("userSolution"));

export const saveLevelSchema = z.object({
  level,
  userSolution,
});

export const challengeSchema = z.object({
  property: z.string(),
  description: z.string(),
  instructions: z.string(),
  solution: z.string(),
  html: z.string().optional(),
});

export const evaluateLevelSchema = saveLevelSchema.extend({
  challenge: challengeSchema,
});

export const updateLevelSchema = z.object({
  userSolution: userSolution.optional(),
});

export const levelIdParamsSchema = z.object({ id: idParam("id") });
export const userLevelsParamsSchema = z.object({ idUser: idParam("idUser") });
export const userLevelParamsSchema = userLevelsParamsSchema.extend({
  level: z.coerce.number({ invalid_type_error: invalid("level") }).int(invalid("level")).min(0, invalid("level")),
});

export type SaveLevelInput = z.infer<typeof saveLevelSchema>;
export type EvaluateLevelInput = z.infer<typeof evaluateLevelSchema>;
export type UpdateLevelInput = z.infer<typeof updateLevelSchema>;
export type ChallengeContext = z.infer<typeof challengeSchema>;
