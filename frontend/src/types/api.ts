export interface User {
  id: number;
  username: string;
  email: string;
  avatarId: number;
  level: number;
  hasSeenIntro: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  userData: {
    userId: number;
    username: string;
    email: string;
    avatarId: number;
    level: number;
    hasSeenIntro: boolean;
    accessToken: string;
  };
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  avatarId?: number;
}

export interface RegisterResponse {
  message: string;
  userData: Pick<User, 'username' | 'email'>;
}

export type UpdateUserPayload = Partial<Omit<User, 'id'> & { password: string }>;

export interface LevelCompleted {
  id: number;
  idUser: number;
  level: number;
  userSolution: string;
  quality?: number | null;
  evaluation?: string | null;
}

export interface SaveLevelPayload {
  idUser: number;
  level: number;
  userSolution: string;
}

export interface UpdateLevelPayload {
  userSolution?: string;
}

export interface ChallengeContext {
  property: string;
  description: string;
  instructions: string;
  solution: string;
  html?: string;
}

export interface EvaluateLevelPayload extends SaveLevelPayload {
  challenge: ChallengeContext;
}

export interface ApiDataResponse<T> {
  message?: string;
  data: T;
}
