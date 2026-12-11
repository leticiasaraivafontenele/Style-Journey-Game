import { Transaction } from "sequelize";
import { LevelCompleted } from "../model/index.js";
import { LevelCompletedAttributes, LevelCompletedInstance } from "../model/levelCompletedModel.js";

type CreateLevelData = Pick<LevelCompletedAttributes, "idUser" | "level" | "userSolution"> &
  Partial<Pick<LevelCompletedAttributes, "quality" | "evaluation">>;
type UpdateLevelData = Partial<Pick<LevelCompletedAttributes, "userSolution" | "quality" | "evaluation">>;

export const levelCompletedRepository = {
  findById(id: number): Promise<LevelCompletedInstance | null> {
    return LevelCompleted.findByPk(id);
  },

  findByUser(idUser: number): Promise<LevelCompletedInstance[]> {
    return LevelCompleted.findAll({ where: { idUser }, order: [["level", "ASC"]] });
  },

  findByUserAndLevel(idUser: number, level: number): Promise<LevelCompletedInstance | null> {
    return LevelCompleted.findOne({ where: { idUser, level } });
  },

  create(data: CreateLevelData): Promise<LevelCompletedInstance> {
    return LevelCompleted.create(data);
  },

  update(record: LevelCompletedInstance, data: UpdateLevelData): Promise<LevelCompletedInstance> {
    return record.update(data);
  },

  async delete(record: LevelCompletedInstance): Promise<void> {
    await record.destroy();
  },

  async deleteByUser(idUser: number, transaction?: Transaction): Promise<void> {
    await LevelCompleted.destroy({ where: { idUser }, transaction });
  },
};
