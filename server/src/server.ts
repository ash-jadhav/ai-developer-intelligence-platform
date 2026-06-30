import dotenv from "dotenv";
dotenv.config();

import createApp from "./app";
import connectDB from "./config/database";
import { logger } from "./utils/logger";

const PORT = parseInt(process.env.PORT || "3000", 10);

const startServer = async (): Promise<void> => {
  const isDatabaseConnected = await connectDB();
  if (!isDatabaseConnected) {
    logger.warn("MongoDB is offline. Server will start with database-dependent features disabled.");
  }

  const app = createApp();

  const server = app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`Environment: ${process.env.NODE_ENV || "development"}`);
    logger.info(`Database: ${isDatabaseConnected ? "connected" : "disconnected"}`);
  });

  const shutdown = (signal: string) => {
    logger.info(`${signal} received — shutting down gracefully`);
    server.close(() => {
      logger.info("HTTP server closed.");
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));

  process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled rejection", reason);
    process.exit(1);
  });
};

startServer();
