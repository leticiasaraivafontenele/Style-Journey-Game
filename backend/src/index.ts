import { config } from "./config/env.js";
import { createApp } from "./app.js";
import { closeDatabase, connectDatabase } from "./db/connection.js";
import { aiEvaluationService } from "./service/aiEvaluationService.js";

const SHUTDOWN_TIMEOUT_MS = 10_000;

const startServer = async (): Promise<void> => {
  await connectDatabase();

  const { port, nodeEnv } = config.server;
  const server = createApp().listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Environment: ${nodeEnv}`);
    aiEvaluationService.logStatus();
  });

  server.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code === "EADDRINUSE") {
      console.error(`ERROR: Port ${port} is already in use!`);
    } else {
      console.error("Server error:", error);
    }
    process.exit(1);
  });

  const shutdown = () => {
    console.log("Shutting down gracefully...");

    setTimeout(() => {
      console.error("Forcing shutdown...");
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS).unref();

    server.close(async () => {
      await closeDatabase();
      console.log("Server closed");
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
