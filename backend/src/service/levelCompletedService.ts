import { AppError } from "../errors/AppError.js";
import { messages } from "../locale/pt-BR.js";
import { LevelCompletedAttributes, LevelCompletedInstance } from "../model/levelCompletedModel.js";
import { levelCompletedRepository } from "../repository/levelCompletedRepository.js";
import { EvaluateLevelInput, SaveLevelInput, UpdateLevelInput } from "../schema/levelSchemas.js";
import { aiEvaluationService } from "./aiEvaluationService.js";

type LevelResult = Pick<LevelCompletedAttributes, "userSolution"> &
  Partial<Pick<LevelCompletedAttributes, "quality" | "evaluation">>;

const upsert = async (idUser: number, level: number, result: LevelResult): Promise<LevelCompletedInstance> => {
  const existing = await levelCompletedRepository.findByUserAndLevel(idUser, level);

  if (existing) {
    return levelCompletedRepository.update(existing, result);
  }

  return levelCompletedRepository.create({ idUser, level, ...result });
};

const findOwnedOrFail = async (id: number, userId: number): Promise<LevelCompletedInstance> => {
  const record = await levelCompletedRepository.findById(id);

  if (!record) {
    throw new AppError(404, messages.level.notFound);
  }
  if (record.idUser !== userId) {
    throw new AppError(403, messages.auth.forbidden);
  }

  return record;
};

export const levelCompletedService = {
  saveLevel(userId: number, { level, userSolution }: SaveLevelInput): Promise<LevelCompletedInstance> {
    return upsert(userId, level, { userSolution });
  },

  async evaluateAndSaveLevel(
    userId: number,
    { level, userSolution, challenge }: EvaluateLevelInput,
  ): Promise<LevelCompletedInstance> {
    const { quality, evaluation } = await aiEvaluationService.evaluate(challenge, userSolution);
    return upsert(userId, level, { userSolution, quality, evaluation });
  },

  getLevelsByUser(userId: number): Promise<LevelCompletedInstance[]> {
    return levelCompletedRepository.findByUser(userId);
  },

  async getLevelByUserAndLevel(userId: number, level: number): Promise<LevelCompletedInstance> {
    const record = await levelCompletedRepository.findByUserAndLevel(userId, level);

    if (!record) {
      throw new AppError(404, messages.level.notFoundForUser);
    }

    return record;
  },

  async updateLevel(id: number, userId: number, data: UpdateLevelInput): Promise<LevelCompletedInstance> {
    const record = await findOwnedOrFail(id, userId);
    return levelCompletedRepository.update(record, data);
  },

  async deleteLevel(id: number, userId: number): Promise<void> {
    const record = await findOwnedOrFail(id, userId);
    await levelCompletedRepository.delete(record);
  },
};
