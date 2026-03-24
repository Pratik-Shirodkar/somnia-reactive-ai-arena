# 🤖 Reactive AI Trading Arena — Real-Time Whale Analysis on Somnia

<div align="center">
  <h3>The 3-Agent Trading Committee Powered by Somnia Reactivity</h3>
  <p>Witness real-time on-chain whale detection triggering an adversarial AI debate. No bots, no polling, just pure event-driven intelligence.</p>
  
  <p>
    <img src="https://img.shields.io/badge/Somnia-Reactivity-7c3aed.svg" alt="Somnia Reactivity" />
    <img src="https://img.shields.io/badge/AI-Google%20Gemini-4285f4.svg" alt="Gemini AI" />
    <img src="https://img.shields.io/badge/React-TypeScript-61dafb.svg" alt="React" />
    <img src="https://img.shields.io/badge/Network-Somnia%20Testnet-06b6d4.svg" alt="Testnet" />
  </p>
</div>

---

## 🎯 What is AI Trading Arena?

The AI Trading Arena is a showcase of **Somnia's Native On-chain Reactivity** integrated with **Autonomous AI Agents**. 

### The Flow
1. **Detection**: A `WhaleDetector` contract on Somnia Testnet subscribes to ALL `Transfer` events across the entire network via a wildcard subscription.
2. **Reaction**: When a transfer exceeds a threshold, the detector atomically logs a `WhaleDetected` event to the `ArenaRegistry`.
3. **Orchestration**: A backend listener (powered by `@somnia-chain/reactivity`) picks up the event and triggers a **3-agent debate**:
   - 🐂 **Bullish Brian**: Finds the optimistic angle.
   - 🐻 **Bearish Barry**: Highlights the risks and FUD.
   - 🛡️ **Risk Manager Rita**: Provides a final "BUY/SELL/HOLD" verdict.
4. **Visualization**: The debate streams live to a terminal-style dashboard for all users to witness.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User's Dashboard (React)                  │
│                                                              │
│  • Terminal-style UI with real-time WebSocket updates       │
│  • Watch 3 AI agents debate on-chain moves in real-time     │
│  • Review historical whale alerts and committee consensus   │
└──────────────────────────▲──────────────────────────────────┘
                           │ WebSocket (DEBATE_RESULT)
                           │
┌──────────────────────────┴──────────────────────────────────┐
│                    AI Backend (Node.js)                      │
│                                                              │
│  • Somnia Reactivity SDK listener for WhaleDetected events   │
│  • Adversarial Agent Orchestration (Google Gemini AI)        │
│  • Broadcaster for real-time debate steps                    │
└──────────────────────────▲──────────────────────────────────┘
                           │ Reactivity (Log Watch)
                           │
┌──────────────────────────┴──────────────────────────────────┐
│                 Somnia Testnet (Chain ID 50312)               │
│                                                              │
│  WhaleDetector.sol (SomniaEventHandler)                     │
│    ├── Subscribes to wildcard Transfer(address,address,val)  │
│    └── onEvent() triggers registry.logWhaleAlert()           │
│                                                              │
│  ArenaRegistry.sol                                           │
│    ├── logWhaleAlert()                                       │
│    └── logConsensus()                                        │
└──────────────────────────────────────────────────────────────┘
```

---

## 🎮 How Reactivity Was Used

### 1. On-Chain: Wildcard Network Monitoring
The `WhaleDetector` contract uses Somnia's unique ability to subscribe to events from **any emitter** (`address(0)`). This allows it to monitor the entire network's liquidity flow in a single contract — something impossible on standard EVM chains without complex indexers.

### 2. Native On-Chain "Push" Intelligence
Instead of a backend script polling the RPC every 2 seconds, the `WhaleDetector` acts as an on-chain "push" trigger. It only hits the registry when a true whale event occurs, saving massive amounts of compute and RPC overhead.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Google Gemini API Key
- MetaMask with Somnia Testnet configured

### 1. Project Setup

```bash
# Install root (contracts)
npm install

# Install backend
cd backend && npm install && cd ..

# Install frontend
cd frontend && npm install && cd ..
```

### 2. Configuration

Create `.env` in the `backend` folder:
```bash
GEMINI_API_KEY=your_gemini_key
PRIVATE_KEY=your_deployer_key
```

### 3. Deploy & Start

```bash
# 1. Deploy contracts
npx hardhat run scripts/deploy.ts --network somniaTestnet

# 2. Start AI Backend
cd backend && npm run dev

# 3. Start Dashboard
cd ../frontend && npm run dev
```

---

## 📁 Project Structure

```
ai-arena/
├── contracts/
│   ├── ArenaRegistry.sol        # Shared log for alerts & consensus
│   └── WhaleDetector.sol        # On-chain wildcard event monitor
├── backend/
│   ├── src/
│   │   ├── agents/              # Prompt logic for Brian, Barry, Rita
│   │   ├── services/            # Gemini & Somnia Reactivity SDK
│   │   └── server.ts            # WebSocket broadcaster
├── frontend/
│   ├── src/
│   │   ├── App.tsx              # Terminal UI & WebSocket hook
│   │   └── index.css            # Cyber-trading aesthetic
├── scripts/
│   └── deploy.ts                # Somnia deployment logic
└── README.md
```

---

## 🛠 Tech Stack

| Component | Technology |
|-----------|-----------|
| Blockchain | Somnia Testnet (1M+ TPS, Sub-second finality) |
| AI Model | Google Gemini 1.5 Flash (for speed & reasoning) |
| Reactivity | `@somnia-chain/reactivity` SDK |
| Backend | Node.js + Express + WebSockets |
| Frontend | React + Framer Motion (animations) + Lucide Icons |

---

Built for the **Somnia Reactivity Mini Hackathon** 🏆
