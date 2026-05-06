import { Router, type IRouter } from "express";
import { desc, eq, gte, sql } from "drizzle-orm";
import { db, analysesTable } from "@workspace/db";
import {
  AnalyzeChartBody,
  GetAnalysisParams,
  DeleteAnalysisParams,
  AnalyzeChartResponse,
  GetAnalysisResponse,
  GetAnalysisStatsResponse,
  ListAnalysisHistoryResponse,
} from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";
import { BELKHAYATE_SYSTEM_PROMPT, BELKHAYATE_JSON_SCHEMA } from "../lib/belkhayatePrompt";

const router: IRouter = Router();

const FULL_SYSTEM_PROMPT = `${BELKHAYATE_SYSTEM_PROMPT}

Respond ONLY with this valid JSON (no text before or after):
${BELKHAYATE_JSON_SCHEMA}`;

router.post("/analysis/analyze", async (req, res): Promise<void> => {
  const parsed = AnalyzeChartBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { imageBase64, asset, timeframe, mode } = parsed.data;

  let imageUrl: string;
  if (imageBase64.startsWith("data:")) {
    imageUrl = imageBase64;
  } else {
    imageUrl = `data:image/png;base64,${imageBase64}`;
  }

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: [
      {
        role: "system",
        content: FULL_SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: { url: imageUrl, detail: "high" },
          },
          {
            type: "text",
            text: `Apply the Belkhayate 6-step algorithm on this TradingView chart.${asset ? ` Asset: ${asset}.` : " Also detect the asset visible on the chart and record it in the 'asset' field."}${timeframe ? ` Timeframe: ${timeframe}.` : " Also detect the timeframe visible on the chart."} Respond ONLY with the requested JSON, no text before or after.`,
          },
        ],
      },
    ],
  });

  const rawContent = response.choices[0]?.message?.content ?? "";

  let parsed2: {
    signal: string;
    asset?: string | null;
    timeframe?: string | null;
    energy: { state: string; intensity: string; divergence: string; detail: string };
    direction: { trend: string; points: string; bands: string; springEffect: string };
    pivots: { currentPrice?: string | null; nearestPivot: string; pivotType: string; nextPivot: string };
    trade?: { entry: string; stopLoss: string; tp1: string; tp2: string } | null;
    missingConditions?: string;
    synthesis: string;
  };

  try {
    const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : rawContent;
    parsed2 = JSON.parse(jsonStr);
  } catch {
    req.log.error({ rawContent }, "Failed to parse AI response as JSON");
    res.status(500).json({ error: "Failed to parse AI analysis response" });
    return;
  }

  const validSignals = ["BUY", "SELL", "WAIT", "NO_SIGNAL"];
  const signal = validSignals.includes(parsed2.signal) ? parsed2.signal : "NO_SIGNAL";

  const resolvedMode = mode ?? "SOLO";

  const [record] = await db.insert(analysesTable).values({
    signal,
    asset: asset ?? parsed2.asset ?? null,
    timeframe: timeframe ?? parsed2.timeframe ?? null,
    synthesis: parsed2.synthesis,
    rawAnalysis: rawContent,
    imageBase64: imageBase64.length < 500000 ? imageBase64 : null,
    energyState: parsed2.energy?.state ?? "Absent",
    directionTrend: parsed2.direction?.trend ?? "NEUTRAL",
    nearestPivot: parsed2.pivots?.nearestPivot ?? "FA",
    entry: parsed2.trade?.entry ?? null,
    stopLoss: parsed2.trade?.stopLoss ?? null,
    tp1: parsed2.trade?.tp1 ?? null,
    tp2: parsed2.trade?.tp2 ?? null,
    mode: resolvedMode,
  }).returning();

  const result = {
    signal,
    asset: record.asset ?? null,
    timeframe: record.timeframe ?? null,
    energy: parsed2.energy,
    direction: parsed2.direction,
    pivots: parsed2.pivots,
    trade: parsed2.trade ?? null,
    missingConditions: parsed2.missingConditions ?? "NONE",
    synthesis: parsed2.synthesis,
    rawAnalysis: rawContent,
    analyzedAt: record.createdAt.toISOString(),
    mode: record.mode ?? resolvedMode,
  };

  res.json(AnalyzeChartResponse.parse(result));
});

router.get("/analysis/history", async (_req, res): Promise<void> => {
  const records = await db
    .select()
    .from(analysesTable)
    .orderBy(desc(analysesTable.createdAt))
    .limit(100);

  res.json(ListAnalysisHistoryResponse.parse(records));
});

router.get("/analysis/history/:id", async (req, res): Promise<void> => {
  const params = GetAnalysisParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [record] = await db
    .select()
    .from(analysesTable)
    .where(eq(analysesTable.id, params.data.id));

  if (!record) {
    res.status(404).json({ error: "Analysis not found" });
    return;
  }

  res.json(GetAnalysisResponse.parse(record));
});

router.delete("/analysis/history/:id", async (req, res): Promise<void> => {
  const params = DeleteAnalysisParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(analysesTable)
    .where(eq(analysesTable.id, params.data.id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Analysis not found" });
    return;
  }

  res.status(204).send();
});

router.post("/analysis/octogone", async (req, res): Promise<void> => {
  const { frame1, frame2, frame3, frame4, marketsA, marketsB } = req.body as {
    frame1?: string;
    frame2?: string;
    frame3?: string;
    frame4?: string;
    marketsA?: string[];
    marketsB?: string[];
  };

  if (!frame1 || !frame2) {
    res.status(400).json({ error: "frame1 and frame2 are required" });
    return;
  }

  const { OCTOGONE_SYSTEM_PROMPT, OCTOGONE_JSON_SCHEMA, buildOctogoneUserText } = await import("../lib/octogonePrompt");

  const ALL_MARKETS = ["ZN", "DX", "ES", "BTC", "CL", "GC", "HG", "6J"];
  const DEFAULT_MARKETS_A = ["DX", "BTC", "ZN", "6J"];
  const DEFAULT_MARKETS_B = ["ES", "CL", "GC", "HG"];
  const INVALID_MARKET_STATE = {
    valid: false, local_signal: "NO_SIGNAL", i1: "NEUTRAL", i2: "NULL", i3: "NEUTRAL",
    energy: { state: "ABSENT", intensity: "WEAK", divergence: "NONE" },
    direction: { trend: "NEUTRAL", points: "UNDETERMINED", spring_effect: false },
    pivots: { nearest_pivot: "NONE", type: "neutral", price_reaction: "NONE" },
  };

  const canonicalSet = new Set(ALL_MARKETS);
  const rawA = Array.isArray(marketsA)
    ? [...new Set(marketsA.filter((m) => canonicalSet.has(m)))]
    : DEFAULT_MARKETS_A;
  const rawB = Array.isArray(marketsB)
    ? [...new Set(marketsB.filter((m) => canonicalSet.has(m)))]
    : DEFAULT_MARKETS_B;
  const usedInA = new Set(rawA);
  const finalB = rawB.filter((m) => !usedInA.has(m));

  const toUrl = (f: string) => f.startsWith("data:") ? f : `data:image/png;base64,${f}`;
  const imageUrl1 = toUrl(frame1);
  const imageUrl2 = toUrl(frame2);

  const fullSystem = `${OCTOGONE_SYSTEM_PROMPT}\n\nRespond ONLY with this valid JSON (no text before or after):\n${OCTOGONE_JSON_SCHEMA}`;

  function normaliseOctogoneResult(
    parsed: Record<string, unknown>,
    presentSet: Set<string>,
  ): Record<string, unknown> {
    const existing = parsed.markets ?? parsed.marches;
    const markets: Record<string, unknown> =
      existing !== null && typeof existing === "object" && !Array.isArray(existing)
        ? (existing as Record<string, unknown>)
        : {};
    for (const ticker of ALL_MARKETS) {
      if (!presentSet.has(ticker)) markets[ticker] = { ...INVALID_MARKET_STATE };
      else if (!(ticker in markets)) markets[ticker] = { ...INVALID_MARKET_STATE };
    }
    parsed.markets = markets;
    delete parsed.marches;
    return parsed;
  }

  async function runOctogoneCall(
    imgA: string,
    imgB: string,
    mA: string[],
    mB: string[],
    timeframe: string,
  ): Promise<Record<string, unknown>> {
    const userText = buildOctogoneUserText(mA, mB, timeframe);
    const response = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 3000,
      messages: [
        { role: "system", content: fullSystem },
        {
          role: "user",
          content: [
            { type: "text", text: `IMAGE 1 — Screen A (${mA.join(", ")}):` },
            { type: "image_url", image_url: { url: imgA, detail: "high" } },
            { type: "text", text: `IMAGE 2 — Screen B (${mB.join(", ")}):` },
            { type: "image_url", image_url: { url: imgB, detail: "high" } },
            { type: "text", text: userText },
          ],
        },
      ],
    });
    const raw = response.choices[0]?.message?.content ?? "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch ? jsonMatch[0] : raw) as Record<string, unknown>;
  }

  const has1m = !!(frame3 && frame4);
  const imageUrl3 = has1m ? toUrl(frame3!) : null;
  const imageUrl4 = has1m ? toUrl(frame4!) : null;

  let parsed: Record<string, unknown>;
  let parsed1m: Record<string, unknown> | null = null;

  try {
    const calls: [Promise<Record<string, unknown>>, Promise<Record<string, unknown>> | null] = [
      runOctogoneCall(imageUrl1, imageUrl2, rawA, finalB, "15-minute"),
      has1m ? runOctogoneCall(imageUrl3!, imageUrl4!, rawA, finalB, "1-minute") : null,
    ];
    const [result15m, result1m] = await Promise.all(calls);
    parsed = normaliseOctogoneResult(result15m, new Set([...rawA, ...finalB]));
    if (result1m) {
      parsed1m = normaliseOctogoneResult(result1m, new Set([...rawA, ...finalB]));
    }
  } catch {
    res.status(500).json({ error: "Failed to parse AI response" });
    return;
  }

  const { randomUUID } = await import("crypto");
  const sessionId = randomUUID();
  const tradeFinal = parsed.trade_final as Record<string, unknown> | null;
  const rawDecision = (tradeFinal?.decision as string) ?? "NO_TRADE";
  const validSignals = ["BUY", "SELL", "NO_TRADE"];
  const dbSignal = validSignals.includes(rawDecision) ? rawDecision : "NO_TRADE";

  await db.insert(analysesTable).values({
    signal: dbSignal,
    asset: (tradeFinal?.asset as string) ?? null,
    timeframe: has1m ? "15+1" : "15",
    synthesis: (tradeFinal?.logic as string) ?? `Octogone Analysis (${[...rawA, ...finalB].join(", ")})`,
    rawAnalysis: JSON.stringify(parsed),
    imageBase64: null,
    energyState: (parsed.regime_macro as string) ?? "DESYNCHRONIZED_CHAOS",
    directionTrend: (parsed.head_of_market as string) ?? "NEUTRAL",
    nearestPivot: (tradeFinal?.entry as string) ?? "none",
    entry: (tradeFinal?.entry as string) ?? null,
    stopLoss: (tradeFinal?.stopLoss as string) ?? null,
    tp1: (tradeFinal?.tp1 as string) ?? null,
    tp2: (tradeFinal?.tp2 as string) ?? null,
    mode: "OCTOGONE",
    sessionId,
  });

  res.json({ ...parsed, breakdown1m: parsed1m });
});

router.get("/analysis/stats", async (_req, res): Promise<void> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [stats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      buySignals: sql<number>`count(*) filter (where signal = 'BUY')::int`,
      sellSignals: sql<number>`count(*) filter (where signal = 'SELL')::int`,
      waitSignals: sql<number>`count(*) filter (where signal = 'WAIT')::int`,
      noSignals: sql<number>`count(*) filter (where signal = 'NO_SIGNAL')::int`,
      todayCount: sql<number>`count(*) filter (where created_at >= ${today.toISOString()})::int`,
      soloTotal: sql<number>`count(*) filter (where mode = 'SOLO' or mode is null)::int`,
      octogoneTotal: sql<number>`count(*) filter (where mode = 'OCTOGONE')::int`,
    })
    .from(analysesTable);

  res.json(GetAnalysisStatsResponse.parse(stats));
});

export default router;
