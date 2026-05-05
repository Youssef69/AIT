import { XMLParser } from "fast-xml-parser";
import { openai } from "@workspace/integrations-openai-ai-server";
import { logger } from "./logger";
import { isMarketClosed } from "./marketStatusUtils";

export interface WeekendAnalysis {
  essential: string;
  impact: string;
  watchlist: string;
  sentiment: "POSITIVE" | "NEGATIVE" | "NEUTRAL";
}

export interface NewsItem {
  id: string;
  type: "MACRO" | "GEO";
  title: string;
  summary: string;
  source: string;
  pubDate: string;
  minutesAgo: number;
  link: string;
  figures: {
    label: string;
    value: string;
    consensus?: string;
    previous?: string;
    beat?: boolean;
  }[];
  commentary: string;
  market_impact: {
    GC:   { direction: string; bias: string; intensity: string; reason: string };
    CL:   { direction: string; bias: string; intensity: string; reason: string };
    ES:   { direction: string; bias: string; intensity: string; reason: string };
    BTC:  { direction: string; bias: string; intensity: string; reason: string };
    DX:   { direction: string; bias: string; intensity: string; reason: string };
    ZN:   { direction: string; bias: string; intensity: string; reason: string };
    HG:   { direction: string; bias: string; intensity: string; reason: string };
    "6J": { direction: string; bias: string; intensity: string; reason: string };
  };
  regime: "RISK_ON" | "RISK_OFF" | "NEUTRAL";
  urgency: "HIGH" | "MEDIUM" | "LOW";
  weekendAnalysis: WeekendAnalysis | null;
}

interface CacheEntry {
  lastUpdated: Date;
  items: NewsItem[];
}

const MACRO_KEYWORDS = [
  "fed", "fomc", "nfp", "inflation", "cpi", "ppi", "gdp", "unemployment",
  "rate", "taux", "interest", "jobs", "payroll", "ism", "pmi",
  "retail sales", "housing", "trade balance", "deficit", "treasury", "yield",
  "bls", "ecb", "boj", "federal reserve", "interest rate", "tariff",
  "trade war", "debt", "recession", "earnings", "revenue", "profit", "growth",
  "market", "stocks", "bonds", "dollar", "euro", "yen", "gold", "oil", "copper",
];

const GEO_KEYWORDS = [
  "war", "conflict", "sanction", "attack", "military", "missile",
  "nuclear", "oil embargo", "opec", "crisis", "coup", "election", "geopolit",
  "nato", "ukraine", "russia", "china", "iran", "israel", "taiwan",
  "tension", "tariff", "trade war", "middle east", "gaza", "terror",
];

const SOURCES = [
  { url: "https://feeds.feedburner.com/reuters/businessNews", type: "MACRO" as const, name: "Reuters Business" },
  { url: "https://feeds.bbci.co.uk/news/business/rss.xml", type: "MACRO" as const, name: "BBC Business" },
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", type: "GEO" as const, name: "BBC World" },
  { url: "https://www.aljazeera.com/xml/rss/all.xml", type: "GEO" as const, name: "Al Jazeera" },
  { url: "https://www.federalreserve.gov/feeds/press_all.xml", type: "MACRO" as const, name: "Federal Reserve" },
  { url: "https://rss.nytimes.com/services/xml/rss/nyt/Business.xml", type: "MACRO" as const, name: "NYT Business" },
];

const NEWS_AI_SYSTEM_PROMPT = `You are an expert macro economist and geopolitical analyst for a professional trading terminal. When given a news item, return ONLY this JSON (no markdown, no extra text):
{
  "figures_published": [
    { "label": "NFP", "value": "+180K", "consensus": "+210K", "previous": "+165K", "beat": false }
  ],
  "expert_commentary": "Two precise sentences in English. Use professional trading language. Be definitive.",
  "market_impact": {
    "GC":  { "direction": "↑", "bias": "BULLISH",  "intensity": "HIGH",   "reason": "max 8 words" },
    "CL":  { "direction": "→", "bias": "NEUTRAL",  "intensity": "LOW",    "reason": "max 8 words" },
    "ES":  { "direction": "↓", "bias": "BEARISH",  "intensity": "MEDIUM", "reason": "max 8 words" },
    "BTC": { "direction": "↓", "bias": "BEARISH",  "intensity": "MEDIUM", "reason": "max 8 words" },
    "DX":  { "direction": "↑", "bias": "BULLISH",  "intensity": "HIGH",   "reason": "max 8 words" },
    "ZN":  { "direction": "↑", "bias": "BULLISH",  "intensity": "HIGH",   "reason": "max 8 words" },
    "HG":  { "direction": "↓", "bias": "BEARISH",  "intensity": "MEDIUM", "reason": "max 8 words" },
    "6J":  { "direction": "↑", "bias": "BULLISH",  "intensity": "HIGH",   "reason": "max 8 words" }
  },
  "regime": "RISK_OFF",
  "urgency": "HIGH"
}
bias values: BULLISH, BEARISH, NEUTRAL only. intensity values: HIGH, MEDIUM, LOW only. Be definitive. No hedging.`;

const WEEKEND_AI_SYSTEM_PROMPT = `You are a senior professional trader with 20 years of financial market experience.
Markets are currently CLOSED (weekend or holiday).
Do NOT provide technical analysis, trading signals, or entry/exit recommendations.

For the following news item, provide:
1. A 2-sentence summary of the key takeaway
2. What this news means concretely for markets (potential impact)
3. Which markets / assets to watch at the next open
4. Your overall sentiment: POSITIVE / NEGATIVE / NEUTRAL for markets

Tone: professional, direct, no unnecessary jargon. Brief like a pre-open briefing.
Respond in English. Respond ONLY with this JSON:
{
  "essential": "two sentences maximum summarizing the key takeaway",
  "impact": "what this news means concretely for markets",
  "watchlist": "assets and markets to watch at next open",
  "sentiment": "POSITIVE"
}
The sentiment field must be exactly "POSITIVE", "NEGATIVE", or "NEUTRAL".`;

const DEFAULT_MARKET_IMPACT: NewsItem["market_impact"] = {
  GC:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  CL:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  ES:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  BTC:  { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  DX:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  ZN:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  HG:   { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
  "6J": { direction: "→", bias: "NEUTRAL", intensity: "LOW", reason: "No direct impact detected" },
};

const NEWS_WINDOW_MS = 4 * 60 * 60 * 1000;

let cache: CacheEntry | null = null;
const aiCache = new Map<string, AiCommentaryResult>();
const processedItems = new Map<string, NewsItem>();

function classifyItem(title: string, summary: string): "MACRO" | "GEO" | null {
  const text = (title + " " + summary).toLowerCase();
  if (MACRO_KEYWORDS.some((k) => text.includes(k))) return "MACRO";
  if (GEO_KEYWORDS.some((k) => text.includes(k))) return "GEO";
  return null;
}

function makeId(title: string, pubDate: string): string {
  return Buffer.from(title.slice(0, 60) + pubDate).toString("base64").slice(0, 24);
}

async function fetchRss(url: string, defaultSource: string): Promise<{ title: string; summary: string; link: string; pubDate: string; source: string }[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Ortogonex/1.0)" },
    });
    clearTimeout(timer);
    if (!resp.ok) return [];
    const xml = await resp.text();
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
    const result = parser.parse(xml);
    const channel = result?.rss?.channel ?? result?.feed;
    if (!channel) return [];
    const items: unknown[] = Array.isArray(channel.item)
      ? channel.item
      : channel.item ? [channel.item]
      : Array.isArray(channel.entry) ? channel.entry
      : channel.entry ? [channel.entry]
      : [];
    return items.map((item: unknown) => {
      const i = item as Record<string, unknown>;
      const title = String(i["title"] ?? "");
      const summary = String(i["description"] ?? i["summary"] ?? i["content"] ?? "").replace(/<[^>]+>/g, "").slice(0, 400);
      const link = String(i["link"] ?? i["url"] ?? "");
      const pubDate = String(i["pubDate"] ?? i["published"] ?? i["updated"] ?? new Date().toISOString());
      return { title, summary, link, pubDate, source: defaultSource };
    });
  } catch {
    return [];
  }
}

type AiCommentaryResult = {
  figures: NewsItem["figures"];
  commentary: string;
  market_impact: NewsItem["market_impact"];
  regime: NewsItem["regime"];
  urgency: NewsItem["urgency"];
  weekendAnalysis: WeekendAnalysis | null;
};

const WEEKEND_FALLBACK: AiCommentaryResult = {
  figures: [],
  commentary: "",
  market_impact: DEFAULT_MARKET_IMPACT,
  regime: "NEUTRAL",
  urgency: "LOW",
  weekendAnalysis: null,
};

async function getAiCommentary(title: string, summary: string, marketClosed: boolean): Promise<AiCommentaryResult> {
  const suffix = marketClosed ? ":wknd" : "";
  const key = (title + summary).slice(0, 120) + suffix;
  if (aiCache.has(key)) return aiCache.get(key)!;

  if (marketClosed) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        max_tokens: 1024,
        messages: [
          { role: "system", content: WEEKEND_AI_SYSTEM_PROMPT },
          { role: "user", content: `Title: ${title}\n\nSummary: ${summary}` },
        ],
      });
      const raw = completion.choices[0]?.message?.content ?? "{}";
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
      const sentimentRaw = String(parsed.sentiment ?? "NEUTRAL").toUpperCase();
      const sentiment: WeekendAnalysis["sentiment"] =
        sentimentRaw === "POSITIVE" ? "POSITIVE"
        : sentimentRaw === "NEGATIVE" ? "NEGATIVE"
        : "NEUTRAL";
      const result: AiCommentaryResult = {
        figures: [],
        commentary: "",
        market_impact: DEFAULT_MARKET_IMPACT,
        regime: "NEUTRAL",
        urgency: "LOW",
        weekendAnalysis: {
          essential: String(parsed.essential ?? ""),
          impact: String(parsed.impact ?? ""),
          watchlist: String(parsed.watchlist ?? ""),
          sentiment,
        },
      };
      aiCache.set(key, result);
      return result;
    } catch (err) {
      logger.error({ err }, "Weekend news AI commentary error");
      return WEEKEND_FALLBACK;
    }
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 1024,
      messages: [
        { role: "system", content: NEWS_AI_SYSTEM_PROMPT },
        { role: "user", content: `Title: ${title}\n\nSummary: ${summary}` },
      ],
    });
    const raw = completion.choices[0]?.message?.content ?? "{}";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    const result: AiCommentaryResult = {
      figures: (parsed.figures_published ?? []) as NewsItem["figures"],
      commentary: String(parsed.expert_commentary ?? ""),
      market_impact: (parsed.market_impact ?? DEFAULT_MARKET_IMPACT) as NewsItem["market_impact"],
      regime: (parsed.regime ?? "NEUTRAL") as NewsItem["regime"],
      urgency: (parsed.urgency ?? "LOW") as NewsItem["urgency"],
      weekendAnalysis: null,
    };
    aiCache.set(key, result);
    return result;
  } catch (err) {
    logger.error({ err }, "News AI commentary error");
    return { figures: [], commentary: "", market_impact: DEFAULT_MARKET_IMPACT, regime: "NEUTRAL", urgency: "LOW", weekendAnalysis: null };
  }
}

async function fetchAllNews(): Promise<NewsItem[]> {
  const now = Date.now();
  const marketStatus = isMarketClosed();
  const marketClosed = marketStatus.closed;

  const fetched = await Promise.allSettled(
    SOURCES.map((s) => fetchRss(s.url, s.name).then((items) => ({ items, source: s })))
  );

  const rawItems: { title: string; summary: string; link: string; pubDate: string; source: string; sourceType: "MACRO" | "GEO"; pubMs: number }[] = [];

  for (const res of fetched) {
    if (res.status !== "fulfilled") continue;
    const { items, source } = res.value;
    for (const item of items) {
      const pubMs = new Date(item.pubDate).getTime();
      const age = now - pubMs;
      if (isNaN(age) || age > NEWS_WINDOW_MS || age < 0) continue;
      const classification = classifyItem(item.title, item.summary);
      const effectiveType = classification ?? source.type;
      rawItems.push({ ...item, sourceType: effectiveType, pubMs });
    }
  }

  const newItems = rawItems.filter((item) => !processedItems.has(makeId(item.title, item.pubDate)));

  const aiCommentaries = await Promise.allSettled(
    newItems.map((item) => getAiCommentary(item.title, item.summary, marketClosed))
  );

  for (let i = 0; i < newItems.length; i++) {
    const item = newItems[i]!;
    const id = makeId(item.title, item.pubDate);
    const age = Math.floor((now - item.pubMs) / 60000);
    const aiResult = aiCommentaries[i];
    const ai = aiResult?.status === "fulfilled"
      ? (aiResult as PromiseFulfilledResult<AiCommentaryResult>).value
      : { ...WEEKEND_FALLBACK };
    const newsItem: NewsItem = {
      id, type: item.sourceType, title: item.title, summary: item.summary,
      source: item.source, pubDate: item.pubDate, minutesAgo: age, link: item.link,
      figures: ai.figures, commentary: ai.commentary, market_impact: ai.market_impact,
      regime: ai.regime, urgency: ai.urgency, weekendAnalysis: ai.weekendAnalysis,
    };
    processedItems.set(id, newsItem);
  }

  const cutoff = now - NEWS_WINDOW_MS;
  for (const [id, item] of processedItems) {
    if (new Date(item.pubDate).getTime() < cutoff) processedItems.delete(id);
  }

  const allIds = new Set(rawItems.map((item) => makeId(item.title, item.pubDate)));
  const results: NewsItem[] = [];
  for (const id of allIds) {
    const item = processedItems.get(id);
    if (item) {
      const ageNow = Math.floor((now - new Date(item.pubDate).getTime()) / 60000);
      results.push({ ...item, minutesAgo: ageNow });
    }
  }

  results.sort((a, b) => {
    const urgencyOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };
    const typeOrder = { MACRO: 0, GEO: 1 };
    if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    if (typeOrder[a.type] !== typeOrder[b.type]) return typeOrder[a.type] - typeOrder[b.type];
    return a.minutesAgo - b.minutesAgo;
  });

  return results;
}

export async function getNewsPage(): Promise<{ lastUpdated: Date; nextUpdate: Date; items: NewsItem[] }> {
  const now = new Date();
  const twoMin = 2 * 60 * 1000;
  if (cache && now.getTime() - cache.lastUpdated.getTime() < twoMin) {
    return { lastUpdated: cache.lastUpdated, nextUpdate: new Date(cache.lastUpdated.getTime() + twoMin), items: cache.items };
  }
  const items = await fetchAllNews();
  cache = { lastUpdated: now, items };
  return { lastUpdated: now, nextUpdate: new Date(now.getTime() + twoMin), items };
}

export async function getAiCommentaryForItem(title: string, summary: string) {
  const marketStatus = isMarketClosed();
  return getAiCommentary(title, summary, marketStatus.closed);
}

setInterval(async () => {
  try {
    const items = await fetchAllNews();
    cache = { lastUpdated: new Date(), items };
    logger.info({ count: items.length }, "News cache refreshed");
  } catch (err) {
    logger.error({ err }, "News cache refresh error");
  }
}, 2 * 60 * 1000);
