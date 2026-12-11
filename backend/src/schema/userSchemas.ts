import { z } from "zod";
import { format, messages } from "../locale/pt-BR.js";
import { AVATAR_ID_MAX, AVATAR_ID_MIN } from "../model/userModel.js";
import { idParam } from "./common.js";

const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 30;
const PASSWORD_MIN_LENGTH = 6;

const { validation } = messages;

const email = z
  .string({ required_error: validation.emailRequired })
  .trim()
  .toLowerCase()
  .email(validation.emailInvalid);

const username = z
  .string({ required_error: validation.usernameRequired })
  .trim()
  .min(USERNAME_MIN_LENGTH, format(validation.usernameMinLength, { min: USERNAME_MIN_LENGTH }))
  .max(USERNAME_MAX_LENGTH, format(validation.usernameMaxLength, { max: USERNAME_MAX_LENGTH }));

const password = z
  .string({ required_error: validation.passwordRequired })
  .min(PASSWORD_MIN_LENGTH, format(validation.passwordMinLength, { min: PASSWORD_MIN_LENGTH }));

const avatarId = z
  .number({ invalid_type_error: validation.avatarInvalid })
  .int(validation.avatarInvalid)
  .min(AVATAR_ID_MIN, validation.avatarInvalid)
  .max(AVATAR_ID_MAX, validation.avatarInvalid);

export const registerSchema = z.object({
  username,
  email,
  password,
  avatarId: avatarId.optional(),
});

export const loginSchema = z.object({
  email,
  password: z.string({ required_error: validation.passwordRequired }).min(1, validation.passwordRequired),
});

export const updateUserSchema = z.object({
  username: username.optional(),
  email: email.optional(),
  password: password.optional(),
  avatarId: avatarId.optional(),
  level: z
    .number({ invalid_type_error: validation.levelInvalid })
    .int(validation.levelInvalid)
    .min(0, validation.levelInvalid)
    .optional(),
  hasSeenIntro: z.boolean().optional(),
});

export const userIdParamsSchema = z.object({ id: idParam("id") });

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
