import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { authService } from '../services/authService';
import { EMPTY_SESSION, clearSession, readSession, saveProfile, saveSession } from '../services/session';
import type { Session, SessionUser } from '../services/session';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(readSession);

  const login = useCallback((user: SessionUser, accessToken: string) => {
    saveSession(user, accessToken);
    setSession({ accessToken, ...user });
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Even if the server fails to revoke the refresh token, the local session must end.
    } finally {
      clearSession();
      setSession(EMPTY_SESSION);
    }
  }, []);

  const updateProfile = useCallback((profile: Omit<SessionUser, 'userId'>) => {
    saveProfile(profile);
    setSession((prev) => ({ ...prev, ...profile }));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: session.accessToken !== null,
      userId: session.userId,
      username: session.username,
      avatarId: session.avatarId,
      level: session.level,
      login,
      logout,
      updateProfile,
    }),
    [session, login, logout, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
