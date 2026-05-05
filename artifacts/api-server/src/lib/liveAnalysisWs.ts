import { WebSocketServer, WebSocket } from "ws";
import type { IncomingMessage } from "http";
import { openai } from "@workspace/integrations-openai-ai-server";
import { db, analysesTable } from "@workspace/db";
import { logger } from "./logger";
import { BELKHAYATE_SYSTEM_PROMPT, BELKHAYATE_JSON_SCHEMA } from "./belkhayatePrompt";

const LIVE_SYSTEM_PROMPT = `${BELKHAYATE_SYSTEM_PROMPT}

Respond ONLY with this valid JSON (no text before or after):
${BELKHAYATE_JSON_SCHEMA}`;

const LIVE_USER_TEXT = `Apply the Belkhayate 6-step algorithm on this live TradingView chart.
Automatically detect the asset and timeframe visible in the top-left of the chart.
Respond ONLY with the requested JSON, no text before or after.`;

interface SingleFrame {
  type: "single_frame";
  frame: string;
  asset?: string;
  timeframe?: string;
}

function sendJson(ws: WebSocket, payload: unknown) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function toImageUrl(data: string): string {
  return data.startsWith("data:") ? data : `data:image/png;base64,${data}`;
}

export function createLiveAnalysisWss() {
  const wss = new WebSocketServer({ noServer: true });

  wss.on("connection", (ws: WebSocket, _req: IncomingMessage) => {
    logger.info("Live analysis WebSocket client connected");

    sendJson(ws, { type: "connected", message: "Belkhayate SOLO analysis ready" });

    ws.on("message", async (raw) => {
      let msg: SingleFrame;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        sendJson(ws, { type: "error", message: "Invalid JSON message" });
        return;
      }

      if (msg.type !== "single_frame" || !msg.frame) {
        sendJson(ws, { type: "error", message: "Expected { type: 'single_frame', frame: '<base64>' }" });
        return;
      }

      sendJson(ws, { type: "analyzing" });

      try {
        const imageUrl = toImageUrl(msg.frame);

        const userText = msg.asset || msg.timeframe
          ? `Apply the Belkhayate 6-step algorithm.${msg.asset ? ` Asset: ${msg.asset}.` : " Detect the asset."}${msg.timeframe ? ` Timeframe: ${msg.timeframe}.` : " Detect the timeframe."} Respond ONLY with the JSON.`
          : LIVE_USER_TEXT;

        const response = await openai.chat.completions.create({
          model: "gpt-5.2",
          max_completion_tokens: 4096,
          messages: [
            { role: "system", content: LIVE_SYSTEM_PROMPT },
            {
              role: "user",
              content: [
                { type: "image_url", image_url: { url: imageUrl, detail: "high" } },
                { type: "text", text: userText },
              ],
            },
          ],
        });

        const rawContent = response.choices[0]?.message?.content ?? "";
        logger.info({ ts: new Date().toISOString() }, "Live SOLO analysis cycle complete");

        let parsed: Record<string, unknown>;
        try {
          const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
          parsed = JSON.parse(jsonMatch ? jsonMatch[0] : rawContent);
        } catch {
          sendJson(ws, {
            type: "solo_signal",
            payload: { error: "parse_error", raw: rawContent },
            timestamp: Date.now(),
          });
          return;
        }

        const validSignals = ["BUY", "SELL", "WAIT", "NO_SIGNAL"];
        const signal = validSignals.includes(parsed.signal as string) ? (parsed.signal as string) : "NO_SIGNAL";

        try {
          const energy = parsed.energy as Record<string, unknown> | undefined;
          const direction = parsed.direction as Record<string, unknown> | undefined;
          const pivots = parsed.pivots as Record<string, unknown> | undefined;
          const trade = parsed.trade as Record<string, unknown> | null | undefined;

          await db.insert(analysesTable).values({
            signal,
            asset: (msg.asset ?? parsed.asset as string | null) ?? null,
            timeframe: (msg.timeframe ?? parsed.timeframe as string | null) ?? null,
            synthesis: (parsed.synthesis as string) ?? "Live SOLO analysis",
            rawAnalysis: rawContent,
            imageBase64: null,
            energyState: (energy?.state as string) ?? "Absent",
            directionTrend: (direction?.trend as string) ?? "NEUTRAL",
            nearestPivot: (pivots?.nearestPivot as string) ?? "FA",
            entry: (trade?.entry as string | null) ?? null,
            stopLoss: (trade?.stopLoss as string | null) ?? null,
            tp1: (trade?.tp1 as string | null) ?? null,
            tp2: (trade?.tp2 as string | null) ?? null,
            mode: "SOLO",
          });
        } catch (dbErr) {
          logger.warn({ dbErr }, "Failed to persist live SOLO analysis");
        }

        sendJson(ws, {
          type: "solo_signal",
          payload: parsed,
          timestamp: Date.now(),
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        logger.error({ err }, "Live analysis error");
        sendJson(ws, { type: "error", message });
      }
    });

    ws.on("close", () => {
      logger.info("Live analysis WebSocket client disconnected");
    });
  });

  return wss;
}
