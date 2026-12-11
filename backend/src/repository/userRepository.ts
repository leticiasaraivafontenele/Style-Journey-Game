import { col, fn, Transaction, where } from "sequelize";
import { User } from "../model/index.js";
import { UserAttributes, UserInstance } from "../model/userModel.js";

type CreateUserData = Pick<UserAttributes, "username" | "email" | "password"> & { avatarId?: number };
type UpdateUserData = Partial<Omit<UserAttributes, "id">>;

export const userRepository = {
  findById(id: number): Promise<UserInstance | null> {
    return User.findByPk(id);
  },

  findByEmail(email: string): Promise<UserInstance | null> {
    return User.findOne({ where: where(fn("lower", col("email")), email.toLowerCase()) });
  },

  findByUsername(username: string): Promise<UserInstance | null> {
    return User.findOne({ where: { username } });
  },

  create(data: CreateUserData): Promise<UserInstance> {
    return User.create(data);
  },

  update(user: UserInstance, data: UpdateUserData): Promise<UserInstance> {
    return user.update(data);
  },

  async delete(user: UserInstance, transaction?: Transaction): Promise<void> {
    await user.destroy({ transaction });
  },
};
