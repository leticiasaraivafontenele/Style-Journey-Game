import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { authService } from '../services/authService';
import { EMPTY_SESSION, clearSession, readSession, saveIntroSeen, saveProfile, saveSession } from '../services/session';
import type { Session, SessionProfile, SessionUser } from '../services/session';
import { userService } from '../services/userService';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(readSession);

  const login = useCallback((user: SessionUser, accessToken: string) => {
    saveSession(user, accessToken);
    setSession({ accessToken, ...user });
  }, []);

  const logout = useCallback(async () => {
    await authService.logout().catch(() => undefined);
    clearSession();
    setSession(EMPTY_SESSION);
  }, []);

  const updateProfile = useCallback((profile: SessionProfile) => {
    saveProfile(profile);
    setSession((prev) => ({ ...prev, ...profile }));
  }, []);

  const markIntroSeen = useCallback(() => {
    if (session.hasSeenIntro) return;
    saveIntroSeen();
    setSession((prev) => ({ ...prev, hasSeenIntro: true }));
    if (session.userId !== null) {
      userService.updateUser(session.userId, { hasSeenIntro: true }).catch(() => undefined);
    }
  }, [session.hasSeenIntro, session.userId]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: session.accessToken !== null,
      userId: session.userId,
      username: session.username,
      avatarId: session.avatarId,
      level: session.level,
      hasSeenIntro: session.hasSeenIntro,
      login,
      logout,
      updateProfile,
      markIntroSeen,
    }),
    [session, login, logout, updateProfile, markIntroSeen],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
