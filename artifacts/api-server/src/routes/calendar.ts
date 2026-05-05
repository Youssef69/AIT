import { Router, type IRouter } from "express";
import { getCalendarEvents } from "../lib/economicCalendarService";

const router: IRouter = Router();

router.get("/calendar", async (req, res): Promise<void> => {
  try {
    const hours = Math.min(Number(req.query["hours"] ?? 72), 168);
    const { events, fetchedAt } = await getCalendarEvents(hours);
    res.json({ events, fetchedAt, count: events.length });
  } catch (err) {
    req.log.error({ err }, "Failed to get economic calendar");
    res.status(500).json({ error: "Failed to fetch calendar" });
  }
});

export default router;
