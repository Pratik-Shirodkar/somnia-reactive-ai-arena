import { createPublicClient, http, parseAbiItem, formatEther } from "viem";
import { runDebate } from "./debate";

const SOMNIA_RPC = "https://dream-rpc.somnia.network/";
const REGISTRY_ADDRESS = "0x0000000000000000000000000000000000000000"; // UPDATE AFTER DEPLOY

const publicClient = createPublicClient({
  transport: http(SOMNIA_RPC),
});

export function startReactivityListener(onEvent: (event: any) => void) {
  console.log("Starting Somnia Reactivity listener...");

  // Subscribe to WhaleDetected events from ArenaRegistry
  publicClient.watchContractEvent({
    address: REGISTRY_ADDRESS as `0x${string}`,
    abi: [
      parseAbiItem("event WhaleDetected(uint256 indexed alertId, address indexed whale, uint256 amount, uint256 timestamp)")
    ],
    eventName: "WhaleDetected",
    onLogs: async (logs) => {
      for (const log of logs) {
        const { alertId, whale, amount } = (log as any).args;
        console.log(`🐋 Whale Detected! Alert #${alertId}, Whale: ${whale}, Amount: ${formatEther(amount)} STT`);
        
        // Trigger debate
        onEvent({ type: "WHALE_DETECTED", alertId: alertId.toString(), whale, amount: formatEther(amount) });
        
        const debateResult = await runDebate(formatEther(amount), whale);
        
        onEvent({ 
          type: "DEBATE_RESULT", 
          alertId: alertId.toString(), 
          ...debateResult 
        });
      }
    },
  });
}
