import { WebSocketServer, WebSocket } from "ws";
import type { IncomingMessage } from "http";
import { randomUUID } from "crypto";
import { openai } from "@workspace/integrations-openai-ai-server";
import { db, analysesTable } from "@workspace/db";
import { logger } from "./logger";
import { OCTOGONE_SYSTEM_PROMPT, OCTOGONE_JSON_SCHEMA, buildOctogoneUserText } from "./octogonePrompt";

const OCTOGONE_FULL_SYSTEM = `${OCTOGONE_SYSTEM_PROMPT}

Respond ONLY with this valid JSON (no text before or after):
${OCTOGONE_JSON_SCHEMA}`;

const DEFAULT_MARKETS_A = ["DX", "BTC", "ZN", "6J"];
const DEFAULT_MARKETS_B = ["ES", "CL", "GC", "HG"];
const ALL_MARKETS = ["ZN", "DX", "ES", "BTC", "CL", "GC", "HG", "6J"];

const INVALID_MARKET_STATE = {
  valid: false,
  local_signal: "NO_SIGNAL",
  i1: "NEUTRAL",
  i2: "NULL",
  i3: "NEUTRAL",
  energy: { state: "ABSENT", intensity: "WEAK", divergence: "NONE" },
  direction: { trend: "NEUTRAL", points: "UNDETERMINED", spring_effect: false },
  pivots: { nearest_pivot: "NONE", type: "neutral", price_reaction: "NONE" },
};

function normalizeAbsentMarkets(
  parsed: Record<string, unknown>,
  marketsA: string[],
  marketsB: string[],
): void {
  const presentSet = new Set([...marketsA, ...marketsB]);
  const existing = parsed.markets ?? parsed.marches;
  const markets: Record<string, unknown> =
    existing !== null && typeof existing === "object" && !Array.isArray(existing)
      ? (existing as Record<string, unknown>)
      : {};

  for (const ticker of ALL_MARKETS) {
    if (!presentSet.has(ticker)) {
      markets[ticker] = { ...INVALID_MARKET_STATE };
    } else if (!(ticker in markets)) {
      markets[ticker] = { ...INVALID_MARKET_STATE };
    }
  }

  parsed.markets = markets;
  delete parsed.marches;
}

interface DualFrame {
  type: "dual_frame";
  frame1: string;
  frame2: string;
  marketsA?: string[];
  marketsB?: string[];
}

function sendJson(ws: WebSocket, payload: unknown) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function toImageUrl(data: string): string {
  return data.startsWith("data:") ? data : `data:image/png;base64,${data}`;
}

export function createOctogoneAnalysisWss() {
  const wss = new WebSocketServer({ noServer: true });

  wss.on("connection", (ws: WebSocket, _req: IncomingMessage) => {
    logger.info("Octogone analysis WebSocket client connected");

    sendJson(ws, { type: "connected", message: "Octogone inter-market analysis ready" });

    ws.on("message", async (raw) => {
      let msg: DualFrame;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        sendJson(ws, { type: "error", message: "Invalid JSON message" });
        return;
      }

      if (msg.type !== "dual_frame" || !msg.frame1 || !msg.frame2) {
        sendJson(ws, { type: "error", message: "Expected { type: 'dual_frame', frame1: '<base64>', frame2: '<base64>' }" });
        return;
      }

      const canonicalSet = new Set(ALL_MARKETS);
      const rawMarketsA = Array.isArray(msg.marketsA)
        ? [...new Set(msg.marketsA.filter((m) => canonicalSet.has(m)))]
        : DEFAULT_MARKETS_A;
      const rawMarketsB = Array.isArray(msg.marketsB)
        ? [...new Set(msg.marketsB.filter((m) => canonicalSet.has(m)))]
        : DEFAULT_MARKETS_B;
      const usedInA = new Set(rawMarketsA);
      const marketsA = rawMarketsA;
      const marketsB = rawMarketsB.filter((m) => !usedInA.has(m));

      const sessionId = randomUUID();
      sendJson(ws, { type: "analyzing" });

      try {
        const imageUrl1 = toImageUrl(msg.frame1);
        const imageUrl2 = toImageUrl(msg.frame2);

        const userText = buildOctogoneUserText(marketsA, marketsB);
        const screenALabel = `IMAGE 1 — Screen A (${marketsA.join(", ")}):`;
        const screenBLabel = `IMAGE 2 — Screen B (${marketsB.join(", ")}):`;

        const response = await openai.chat.completions.create({
          model: "gpt-5.2",
          max_completion_tokens: 3000,
          messages: [
            { role: "system", content: OCTOGONE_FULL_SYSTEM },
            {
              role: "user",
              content: [
                { type: "text", text: screenALabel },
                { type: "image_url", image_url: { url: imageUrl1, detail: "high" } },
                { type: "text", text: screenBLabel },
                { type: "image_url", image_url: { url: imageUrl2, detail: "high" } },
                { type: "text", text: userText },
              ],
            },
          ],
        });

        const rawContent = response.choices[0]?.message?.content ?? "";
        logger.info({ ts: new Date().toISOString(), marketsA, marketsB }, "Octogone analysis cycle complete");

        let parsed: Record<string, unknown>;
        try {
          const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
          parsed = JSON.parse(jsonMatch ? jsonMatch[0] : rawContent);
        } catch {
          sendJson(ws, {
            type: "octogone_signal",
            payload: { error: "parse_error", raw: rawContent },
            timestamp: Date.now(),
          });
          return;
        }

        normalizeAbsentMarkets(parsed, marketsA, marketsB);

        const tradeFinal = parsed.trade_final as {
          decision?: string;
          asset?: string;
          logic?: string;
          entry?: string;
          stopLoss?: string;
          tp1?: string;
          tp2?: string;
          confidence?: number;
        } | null;

        const rawDecision = tradeFinal?.decision ?? "NO_TRADE";
        const validSignals = ["BUY", "SELL", "NO_TRADE"];
        const dbSignal = validSignals.includes(rawDecision) ? rawDecision : "NO_TRADE";

        const regime = (parsed.regime_macro as string) ?? "DESYNCHRONIZED_CHAOS";

        await db.insert(analysesTable).values({
          signal: dbSignal,
          asset: tradeFinal?.asset ?? null,
          timeframe: "30",
          synthesis: tradeFinal?.logic ?? `Octogone Analysis (${[...marketsA, ...marketsB].join(", ")})`,
          rawAnalysis: JSON.stringify(parsed),
          imageBase64: null,
          energyState: regime,
          directionTrend: (parsed.head_of_market as string) ?? "NEUTRAL",
          nearestPivot: tradeFinal?.entry ?? "none",
          entry: tradeFinal?.entry ?? null,
          stopLoss: tradeFinal?.stopLoss ?? null,
          tp1: tradeFinal?.tp1 ?? null,
          tp2: tradeFinal?.tp2 ?? null,
          mode: "OCTOGONE",
          sessionId,
        });

        sendJson(ws, {
          type: "octogone_signal",
          payload: parsed,
          timestamp: Date.now(),
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        logger.error({ err }, "Octogone analysis error");
        sendJson(ws, { type: "error", message });
      }
    });

    ws.on("close", () => {
      logger.info("Octogone analysis WebSocket client disconnected");
    });
  });

  logger.info("Octogone analysis WebSocket server created");
  return wss;
}
