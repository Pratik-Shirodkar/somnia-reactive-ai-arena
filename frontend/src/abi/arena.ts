export const ARENA_ABI = [
  {
    "type": "event",
    "name": "WhaleDetected",
    "inputs": [
      { "name": "alertId", "type": "uint256", "indexed": true },
      { "name": "whale", "type": "address", "indexed": true },
      { "name": "amount", "type": "uint256", "indexed": false },
      { "name": "timestamp", "type": "uint256", "indexed": false }
    ]
  },
  {
    "type": "event",
    "name": "ConsensusReached",
    "inputs": [
      { "name": "alertId", "type": "uint256", "indexed": true },
      { "name": "verdict", "type": "string", "indexed": false },
      { "name": "timestamp", "type": "uint256", "indexed": false }
    ]
  },
  {
    "type": "function",
    "name": "getAlert",
    "inputs": [{ "name": "_alertId", "type": "uint256" }],
    "outputs": [{
      "type": "tuple",
      "components": [
        { "name": "whale", "type": "address" },
        { "name": "amount", "type": "uint256" },
        { "name": "timestamp", "type": "uint256" },
        { "name": "txHash", "type": "string" }
      ]
    }],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "getConsensus",
    "inputs": [{ "name": "_alertId", "type": "uint256" }],
    "outputs": [{
      "type": "tuple",
      "components": [
        { "name": "alertId", "type": "uint256" },
        { "name": "bullArgument", "type": "string" },
        { "name": "bearArgument", "type": "string" },
        { "name": "verdict", "type": "string" },
        { "name": "timestamp", "type": "uint256" }
      ]
    }],
    "stateMutability": "view"
  }
] as const;
