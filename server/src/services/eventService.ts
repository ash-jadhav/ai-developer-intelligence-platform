import { Event } from "../models/Event";
import { logger } from "../utils/logger";

export const eventService = {
  async log(type: string, payload: Record<string, unknown>): Promise<void> {
    await Event.create({ type, payload });
    logger.debug(`Event logged: ${type}`, payload);
  },

  async getRecent(limit = 50): Promise<Record<string, unknown>[]> {
    const events = await Event.find().sort({ createdAt: -1 }).limit(limit).lean<Record<string, unknown>[]>();
    return events;
  },
};
