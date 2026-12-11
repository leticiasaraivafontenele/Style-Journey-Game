import { Request, Response } from "express";
import { messages } from "../locale/pt-BR.js";
import { levelCompletedService } from "../service/levelCompletedService.js";

const authUserId = (req: Request): number => req.userId!;

export const saveLevelController = async (req: Request, res: Response) => {
  const record = await levelCompletedService.saveLevel(authUserId(req), req.body);
  res.status(200).json({ message: messages.level.saved, data: record });
};

export const evaluateLevelController = async (req: Request, res: Response) => {
  const record = await levelCompletedService.evaluateAndSaveLevel(authUserId(req), req.body);
  res.status(200).json({ message: messages.level.evaluated, data: record });
};

export const getLevelsByUserController = async (req: Request, res: Response) => {
  const levels = await levelCompletedService.getLevelsByUser(authUserId(req));
  res.status(200).json({ data: levels });
};

export const getLevelByUserAndLevelController = async (req: Request, res: Response) => {
  const record = await levelCompletedService.getLevelByUserAndLevel(authUserId(req), Number(req.params.level));
  res.status(200).json({ data: record });
};

export const updateLevelController = async (req: Request, res: Response) => {
  const record = await levelCompletedService.updateLevel(Number(req.params.id), authUserId(req), req.body);
  res.status(200).json({ message: messages.level.updated, data: record });
};

export const deleteLevelController = async (req: Request, res: Response) => {
  await levelCompletedService.deleteLevel(Number(req.params.id), authUserId(req));
  res.status(200).json({ message: messages.level.deleted });
};
