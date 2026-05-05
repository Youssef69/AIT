import { Router, type IRouter } from "express";
import { getNewsPage, getAiCommentaryForItem } from "../lib/newsService";

const router: IRouter = Router();

router.get("/news-page", async (req, res): Promise<void> => {
  try {
    const { lastUpdated, nextUpdate, items } = await getNewsPage();
    const macro = items.filter((i) => i.type === "MACRO");
    const geo = items.filter((i) => i.type === "GEO");
    res.json({
      lastUpdated: lastUpdated.toISOString(),
      nextUpdate: nextUpdate.toISOString(),
      totalCount: items.length,
      macro,
      geo,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get news page");
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

router.post("/news-alert-commentary", async (req, res): Promise<void> => {
  const { title, summary } = req.body as { title?: string; summary?: string };
  if (!title || !summary) {
    res.status(400).json({ error: "title and summary are required" });
    return;
  }
  try {
    const result = await getAiCommentaryForItem(title, summary);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get AI commentary");
    res.status(500).json({ error: "AI commentary failed" });
  }
});

export default router;
