import { Request, Response } from "express";
import mongoose from "mongoose";

export const getRoot = (_req: Request, res: Response): void => {
  res.json({ message: "Server Running" });
};

export const getHealth = (_req: Request, res: Response): void => {
  const dbState = mongoose.connection.readyState;
  const dbStatus =
    dbState === 1 ? "connected" : dbState === 2 ? "connecting" : "disconnected";

  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    database: dbStatus,
    environment: process.env.NODE_ENV || "development",
  });
};
