import { UserInstance } from "../model/userModel.js";

export interface UserDTO {
  id: number;
  username: string;
  email: string;
  avatarId: number;
  level: number;
  hasSeenIntro: boolean;
}

export const toUserDTO = (user: UserInstance): UserDTO => ({
  id: user.id,
  username: user.username,
  email: user.email,
  avatarId: user.avatarId,
  level: user.level,
  hasSeenIntro: user.hasSeenIntro,
});
