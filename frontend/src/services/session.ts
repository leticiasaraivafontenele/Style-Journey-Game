import Cookies from 'js-cookie';
import type { User } from '../types/api';
import { DEFAULT_AVATAR_ID } from '../constants/avatars';

const COOKIE_OPTIONS: Cookies.CookieAttributes = { expires: 1, sameSite: 'Lax' };

const KEYS = {
  accessToken: 'accessToken',
  username: 'username',
  userId: 'userId',
  avatarId: 'avatarId',
  level: 'level',
} as const;

const DEFAULT_LEVEL = 1;

export type SessionUser = Pick<User, 'username' | 'avatarId' | 'level'> & { userId: number };

export interface Session {
  accessToken: string | null;
  userId: number | null;
  username: string | null;
  avatarId: number;
  level: number;
}

export const EMPTY_SESSION: Session = {
  accessToken: null,
  userId: null,
  username: null,
  avatarId: DEFAULT_AVATAR_ID,
  level: DEFAULT_LEVEL,
};

const readNumber = (key: string): number | null => {
  const parsed = Number.parseInt(Cookies.get(key) ?? '', 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export const getAccessToken = (): string | undefined => Cookies.get(KEYS.accessToken);

export const setAccessToken = (token: string): void => {
  Cookies.set(KEYS.accessToken, token, COOKIE_OPTIONS);
};

export const readSession = (): Session => ({
  accessToken: Cookies.get(KEYS.accessToken) ?? null,
  userId: readNumber(KEYS.userId),
  username: Cookies.get(KEYS.username) ?? null,
  avatarId: readNumber(KEYS.avatarId) ?? DEFAULT_AVATAR_ID,
  level: readNumber(KEYS.level) ?? DEFAULT_LEVEL,
});

export const saveProfile = ({ username, avatarId, level }: Omit<SessionUser, 'userId'>): void => {
  Cookies.set(KEYS.username, username, COOKIE_OPTIONS);
  Cookies.set(KEYS.avatarId, String(avatarId), COOKIE_OPTIONS);
  Cookies.set(KEYS.level, String(level), COOKIE_OPTIONS);
};

export const saveSession = (user: SessionUser, accessToken: string): void => {
  setAccessToken(accessToken);
  Cookies.set(KEYS.userId, String(user.userId), COOKIE_OPTIONS);
  saveProfile(user);
};

export const clearSession = (): void => {
  Object.values(KEYS).forEach((key) => Cookies.remove(key));
};
