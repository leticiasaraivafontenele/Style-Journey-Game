import bcrypt from "bcryptjs";
import { sequelize } from "../db/connection.js";
import { AppError } from "../errors/AppError.js";
import { messages } from "../locale/pt-BR.js";
import { UserInstance } from "../model/userModel.js";
import { levelCompletedRepository } from "../repository/levelCompletedRepository.js";
import { userRepository } from "../repository/userRepository.js";
import { LoginInput, RegisterInput, UpdateUserInput } from "../schema/userSchemas.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { toUserDTO, UserDTO } from "../utils/userDto.js";

const SALT_ROUNDS = 10;

interface LoginResult {
  user: UserDTO;
  accessToken: string;
  refreshToken: string;
}

const findUserOrFail = async (id: number): Promise<UserInstance> => {
  const user = await userRepository.findById(id);
  if (!user) {
    throw new AppError(404, messages.user.notFound);
  }
  return user;
};

const ensureUnique = async (
  { email, username }: { email?: string; username?: string },
  currentUserId?: number,
): Promise<void> => {
  if (email) {
    const owner = await userRepository.findByEmail(email);
    if (owner && owner.id !== currentUserId) {
      throw new AppError(409, messages.user.emailTaken);
    }
  }

  if (username) {
    const owner = await userRepository.findByUsername(username);
    if (owner && owner.id !== currentUserId) {
      throw new AppError(409, messages.user.usernameTaken);
    }
  }
};

export const userService = {
  async register(data: RegisterInput): Promise<UserDTO> {
    await ensureUnique(data);

    const user = await userRepository.create({
      ...data,
      password: await bcrypt.hash(data.password, SALT_ROUNDS),
    });

    return toUserDTO(user);
  },

  async login({ email, password }: LoginInput): Promise<LoginResult> {
    const user = await userRepository.findByEmail(email);
    const isValid = user !== null && (await bcrypt.compare(password, user.password));

    if (!user || !isValid) {
      throw new AppError(401, messages.auth.invalidCredentials);
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);
    await userRepository.update(user, { refreshToken });

    return { user: toUserDTO(user), accessToken, refreshToken };
  },

  async refreshAccessToken(refreshToken: string): Promise<string> {
    const userId = verifyRefreshToken(refreshToken);
    const user = userId === null ? null : await userRepository.findById(userId);

    if (!user || user.refreshToken !== refreshToken) {
      throw new AppError(403, messages.auth.invalidSession);
    }

    return generateAccessToken(user.id);
  },

  async logout(refreshToken: string | undefined): Promise<void> {
    const userId = refreshToken ? verifyRefreshToken(refreshToken) : null;
    if (userId === null) return;

    const user = await userRepository.findById(userId);
    if (user && user.refreshToken === refreshToken) {
      await userRepository.update(user, { refreshToken: null });
    }
  },

  async getUser(id: number): Promise<UserDTO> {
    return toUserDTO(await findUserOrFail(id));
  },

  async updateUser(id: number, data: UpdateUserInput): Promise<UserDTO> {
    const user = await findUserOrFail(id);
    await ensureUnique(data, id);

    const changes = data.password
      ? { ...data, password: await bcrypt.hash(data.password, SALT_ROUNDS) }
      : data;

    return toUserDTO(await userRepository.update(user, changes));
  },

  async deleteUser(id: number): Promise<void> {
    const user = await findUserOrFail(id);

    await sequelize.transaction(async (transaction) => {
      await levelCompletedRepository.deleteByUser(id, transaction);
      await userRepository.delete(user, transaction);
    });
  },
};
