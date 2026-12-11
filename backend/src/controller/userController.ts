import { CookieOptions, Request, Response } from "express";
import { config } from "../config/env.js";
import { messages } from "../locale/pt-BR.js";
import { userService } from "../service/userService.js";

const REFRESH_COOKIE = "refreshToken";

const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: config.isProduction,
  sameSite: "lax",
};

const authUserId = (req: Request): number => req.userId!;

export const registerController = async (req: Request, res: Response) => {
  const user = await userService.register(req.body);

  res.status(201).json({
    message: messages.user.created,
    userData: { username: user.username, email: user.email },
  });
};

export const loginController = async (req: Request, res: Response) => {
  const { user, accessToken, refreshToken } = await userService.login(req.body);

  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...refreshCookieOptions,
    maxAge: config.jwt.refreshTokenMaxAgeMs,
  });

  res.status(200).json({
    message: messages.auth.loginSuccess,
    userData: {
      userId: user.id,
      username: user.username,
      email: user.email,
      avatarId: user.avatarId,
      level: user.level,
      hasSeenIntro: user.hasSeenIntro,
      accessToken,
    },
  });
};

export const refreshController = async (req: Request, res: Response) => {
  const refreshToken: string | undefined = req.cookies[REFRESH_COOKIE];

  if (!refreshToken) {
    res.status(401).json({ message: messages.auth.unauthenticated });
    return;
  }

  const accessToken = await userService.refreshAccessToken(refreshToken);
  res.status(200).json({ message: messages.auth.tokenRefreshed, accessToken });
};

export const logoutController = async (req: Request, res: Response) => {
  await userService.logout(req.cookies[REFRESH_COOKIE]);

  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
  res.status(200).json({ message: messages.auth.logoutSuccess });
};

export const getUserController = async (req: Request, res: Response) => {
  const user = await userService.getUser(authUserId(req));
  res.status(200).json({ data: user });
};

export const updateUserController = async (req: Request, res: Response) => {
  const user = await userService.updateUser(authUserId(req), req.body);
  res.status(200).json({ message: messages.user.updated, data: user });
};

export const deleteUserController = async (req: Request, res: Response) => {
  await userService.deleteUser(authUserId(req));

  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
  res.status(200).json({ message: messages.user.deleted });
};
