import http from "http";
import app from "./app";
import { logger } from "./lib/logger";
import { createLiveAnalysisWss } from "./lib/liveAnalysisWs";
import { createOctogoneAnalysisWss } from "./lib/octogoneAnalysisWs";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const server = http.createServer(app);

const liveWss = createLiveAnalysisWss();
const octogoneWss = createOctogoneAnalysisWss();

server.on("upgrade", (request, socket, head) => {
  const { pathname } = new URL(request.url ?? "", `http://localhost:${port}`);

  if (pathname === "/api/analysis/live") {
    liveWss.handleUpgrade(request, socket, head, (ws) => {
      liveWss.emit("connection", ws, request);
    });
  } else if (pathname === "/api/analysis/octogone") {
    octogoneWss.handleUpgrade(request, socket, head, (ws) => {
      octogoneWss.emit("connection", ws, request);
    });
  } else {
    socket.destroy();
  }
});

server.listen(port, () => {
  logger.info({ port }, "Server listening");
});
