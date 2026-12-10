import { createContext } from 'react';
import type { SessionUser } from '../services/session';

export interface AuthContextValue {
  isAuthenticated: boolean;
  userId: number | null;
  username: string | null;
  avatarId: number;
  level: number;
  login: (user: SessionUser, accessToken: string) => void;
  logout: () => Promise<void>;
  updateProfile: (profile: Omit<SessionUser, 'userId'>) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
