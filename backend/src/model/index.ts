import { User } from "./userModel.js";
import { LevelCompleted } from "./levelCompletedModel.js";

User.hasMany(LevelCompleted, { foreignKey: "idUser", as: "levelsCompleted" });
LevelCompleted.belongsTo(User, { foreignKey: "idUser", as: "user" });

export { User, LevelCompleted };
