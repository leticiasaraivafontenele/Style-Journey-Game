import { createContext } from 'react';
import type { SessionProfile, SessionUser } from '../services/session';

export interface AuthContextValue {
  isAuthenticated: boolean;
  userId: number | null;
  username: string | null;
  avatarId: number;
  level: number;
  hasSeenIntro: boolean;
  login: (user: SessionUser, accessToken: string) => void;
  logout: () => Promise<void>;
  updateProfile: (profile: SessionProfile) => void;
  markIntroSeen: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
