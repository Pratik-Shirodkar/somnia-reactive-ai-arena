import { getAgentResponse } from "./ai";

export interface DebateStep {
  agent: string;
  text: string;
  role: "BULL" | "BEAR" | "RISK_MANAGER";
}

export async function runDebate(whaleAmount: string, whaleAddress: string) {
  const context = `${whaleAmount} tokens by whale ${whaleAddress}`;
  
  console.log(`Starting debate for whale move: ${context}`);
  
  const bullResponse = await getAgentResponse("BULL", context);
  console.log("Bull Agent:", bullResponse);
  
  const bearResponse = await getAgentResponse("BEAR", context);
  console.log("Bear Agent:", bearResponse);
  
  const debateSummary = `Bull said: ${bullResponse}. Bear said: ${bearResponse}.`;
  const verdictResponse = await getAgentResponse("RISK_MANAGER", debateSummary);
  console.log("Risk Manager:", verdictResponse);

  const verdictMatch = verdictResponse.match(/VERDICT: (BUY|SELL|HOLD)/i);
  const verdict = verdictMatch ? verdictMatch[1].toUpperCase() : "HOLD";

  return {
    steps: [
      { agent: "Bullish Brian", text: bullResponse, role: "BULL" },
      { agent: "Bearish Barry", text: bearResponse, role: "BEAR" },
      { agent: "Risk Manager Rita", text: verdictResponse, role: "RISK_MANAGER" }
    ],
    verdict
  };
}
