import { Router } from "express";
import {
  deleteLevelController,
  evaluateLevelController,
  getLevelByUserAndLevelController,
  getLevelsByUserController,
  saveLevelController,
  updateLevelController,
} from "../controller/levelCompletedController.js";
import {
  deleteUserController,
  getUserController,
  loginController,
  logoutController,
  refreshController,
  registerController,
  updateUserController,
} from "../controller/userController.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeSelf } from "../middleware/authorizeSelf.js";
import { validate } from "../middleware/validate.js";
import {
  evaluateLevelSchema,
  levelIdParamsSchema,
  saveLevelSchema,
  updateLevelSchema,
  userLevelParamsSchema,
  userLevelsParamsSchema,
} from "../schema/levelSchemas.js";
import { loginSchema, registerSchema, updateUserSchema, userIdParamsSchema } from "../schema/userSchemas.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/register", validate({ body: registerSchema }), asyncHandler(registerController));
router.post("/login", validate({ body: loginSchema }), asyncHandler(loginController));
router.post("/refreshtoken", asyncHandler(refreshController));
router.post("/logout", asyncHandler(logoutController));

const ownUser = [authenticate, validate({ params: userIdParamsSchema }), authorizeSelf("id")];
router.get("/users/:id", ...ownUser, asyncHandler(getUserController));
router.put("/users/:id", ...ownUser, validate({ body: updateUserSchema }), asyncHandler(updateUserController));
router.delete("/users/:id", ...ownUser, asyncHandler(deleteUserController));

router.post("/levels", authenticate, validate({ body: saveLevelSchema }), asyncHandler(saveLevelController));
router.post(
  "/levels/evaluate",
  authenticate,
  validate({ body: evaluateLevelSchema }),
  asyncHandler(evaluateLevelController),
);
router.get(
  "/levels/user/:idUser",
  authenticate,
  validate({ params: userLevelsParamsSchema }),
  authorizeSelf("idUser"),
  asyncHandler(getLevelsByUserController),
);
router.get(
  "/levels/user/:idUser/level/:level",
  authenticate,
  validate({ params: userLevelParamsSchema }),
  authorizeSelf("idUser"),
  asyncHandler(getLevelByUserAndLevelController),
);
router.put(
  "/levels/:id",
  authenticate,
  validate({ params: levelIdParamsSchema, body: updateLevelSchema }),
  asyncHandler(updateLevelController),
);
router.delete(
  "/levels/:id",
  authenticate,
  validate({ params: levelIdParamsSchema }),
  asyncHandler(deleteLevelController),
);

export default router;
