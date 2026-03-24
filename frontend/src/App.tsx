import { useState, useEffect, useCallback } from 'react';
import { formatEther } from 'viem';
import { Terminal, Shield, TrendingUp, TrendingDown, Activity, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

// --- CONFIG ---
const WS_URL = 'ws://localhost:3001';

// --- TYPES ---
interface WhaleAlert {
  alertId: string;
  whale: string;
  amount: string;
  timestamp: number;
}

interface DebateStep {
  agent: string;
  text: string;
  role: 'BULL' | 'BEAR' | 'RISK_MANAGER';
}

interface DebateResult {
  alertId: string;
  steps: DebateStep[];
  verdict: 'BUY' | 'SELL' | 'HOLD';
}

export default function App() {
  const [alerts, setAlerts] = useState<WhaleAlert[]>([]);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [debates, setDebates] = useState<Record<string, DebateResult>>({});
  const [isDebating, setIsDebating] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  // WebSocket Connection
  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log('Connected to AI Arena Backend');
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Received from backend:', data);

      if (data.type === 'WHALE_DETECTED') {
        const newAlert = {
          alertId: data.alertId,
          whale: data.whale,
          amount: data.amount,
          timestamp: Date.now(),
        };
        setAlerts(prev => [newAlert, ...prev]);
        setSelectedAlertId(data.alertId);
        setIsDebating(true);
      }

      if (data.type === 'DEBATE_RESULT') {
        setDebates(prev => ({
          ...prev,
          [data.alertId]: {
            alertId: data.alertId,
            steps: data.steps,
            verdict: data.verdict
          }
        }));
        setIsDebating(false);
      }
    };

    ws.onclose = () => {
      console.log('Disconnected from AI Arena Backend');
      setIsConnected(false);
    };

    return () => ws.close();
  }, []);

  const selectedAlert = alerts.find(a => a.alertId === selectedAlertId);
  const selectedDebate = selectedAlertId ? debates[selectedAlertId] : null;

  return (
    <div className="app-container">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="brand">
          <Terminal size={20} className="mono" />
          <h1>Reactive AI Trading Arena</h1>
          <div className="live-badge">
            <div className="recording-dot" />
            LIVE SOMNIA DATA
          </div>
        </div>
        <div className="status">
          <div className={`mono ${isConnected ? 'text-success' : 'text-danger'}`} style={{ fontSize: '0.8rem' }}>
            {isConnected ? '● BACKEND_CONNECTED' : '○ BACKEND_OFFLINE'}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="dashboard-grid">
        {/* Side Panel: Whale Alerts */}
        <aside className="side-panel">
          <div className="panel-header">
            <span>Whale Activity</span>
            <Activity size={14} />
          </div>
          <div className="whale-feed">
            {alerts.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#444' }}>
                Waiting for whale events...
              </div>
            ) : (
              alerts.map(alert => (
                <div 
                  key={alert.alertId} 
                  className={`whale-alert-item ${selectedAlertId === alert.alertId ? 'active' : ''}`}
                  onClick={() => setSelectedAlertId(alert.alertId)}
                >
                  <div className="whale-header">
                    <span className="whale-id mono">ALERT #{alert.alertId}</span>
                    <span className="whale-time mono">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                  <div className="whale-amount mono">
                    {Number(alert.amount).toLocaleString()} STT
                  </div>
                  <div className="whale-address mono">
                    Whale: {alert.whale.slice(0, 10)}...{alert.whale.slice(-6)}
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Main Arena: AI Debate */}
        <main className="arena-panel">
          <AnimatePresence mode="wait">
            {!selectedAlert ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ textAlign: 'center', marginTop: '100px' }}
              >
                <Zap size={48} color="#333" style={{ marginBottom: '24px' }} />
                <h2 style={{ color: '#333' }}>THE ARENA IS QUIET</h2>
                <p style={{ color: '#333' }}>Broadcast a large transfer on Somnia Testnet to trigger the AI Trading Committee.</p>
              </motion.div>
            ) : (
              <motion.div
                key={selectedAlertId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="debate-header">
                  <h2 className="mono">WHALE_MOVE_DETECTION</h2>
                  <div className="debate-status mono">
                    {isDebating ? 'AI AGENTS ARE DEBATING IN REAL-TIME...' : 'CRYTPO COMMITTEE CONSENSUS ACHIEVED'}
                  </div>
                </div>

                <div className="agent-grid">
                  {/* Bull Agent */}
                  <div className="agent-card bull">
                    <div className="agent-info">
                      <div className="agent-avatar"><TrendingUp color="#00ff88" /></div>
                      <div>
                        <div className="agent-name">Bullish Brian</div>
                        <div className="agent-role">Market Optimist</div>
                      </div>
                    </div>
                    <div className="agent-speech">
                      {isDebating ? <div className="loading-shimmer" style={{ height: '60px', borderRadius: '4px' }} /> : selectedDebate?.steps[0].text}
                    </div>
                  </div>

                  {/* Bear Agent */}
                  <div className="agent-card bear">
                    <div className="agent-info">
                      <div className="agent-avatar"><TrendingDown color="#ff3366" /></div>
                      <div>
                        <div className="agent-name">Bearish Barry</div>
                        <div className="agent-role">Market Skeptic</div>
                      </div>
                    </div>
                    <div className="agent-speech">
                      {isDebating ? <div className="loading-shimmer" style={{ height: '60px', borderRadius: '4px' }} /> : selectedDebate?.steps[1].text}
                    </div>
                  </div>

                  {/* Verdict Agent */}
                  <div className="agent-card verdict">
                    <div className="agent-info">
                      <div className="agent-avatar"><Shield color="#00ccff" /></div>
                      <div>
                        <div className="agent-name">Risk Manager Rita</div>
                        <div className="agent-role">Final Arbitrator</div>
                      </div>
                    </div>
                    <div className="agent-speech">
                      {isDebating ? (
                        <div className="loading-shimmer" style={{ height: '60px', borderRadius: '4px' }} />
                      ) : (
                        <>
                          <div>{selectedDebate?.steps[2].text}</div>
                          <div className={`verdict-tag ${selectedDebate?.verdict.toLowerCase()}`}>
                            {selectedDebate?.verdict}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mono" style={{ fontSize: '0.7rem', textAlign: 'center', opacity: 0.3 }}>
                  DATA_SOURCE: SOMNIA_NATIVE_REACTIVITY_HANDLER // PROMPT_MODEL: GEMINI_1.5_FLASH
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
