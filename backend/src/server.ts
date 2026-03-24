import express from "express";
import { WebSocketServer, WebSocket } from "ws";
import http from "http";
import cors from "cors";
import * as dotenv from "dotenv";
import { startReactivityListener } from "./services/reactivity";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

let clients: WebSocket[] = [];

wss.on("connection", (ws) => {
  console.log("Client connected to AI Arena WebSocket");
  clients.push(ws);
  
  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
    console.log("Client disconnected");
  });
});

function broadcast(data: any) {
  const payload = JSON.stringify(data);
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

// REST endpoints for manual triggers or health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", clients: clients.length });
});

// Start Somnia Reactivity listener
startReactivityListener((event) => {
  // Broadcast to all connected frontend clients
  broadcast(event);
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`AI Arena Backend running on port ${PORT}`);
});
