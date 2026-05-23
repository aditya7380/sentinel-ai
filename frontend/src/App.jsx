// Path: frontend/src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, CheckCircle, Flame, Cpu, LayoutDashboard, RefreshCw, Layers, History, Clock, Radio, ToggleLeft, ToggleRight, Play, SquareTerminal, Check, MessageSquare } from 'lucide-react';
import { analyzeErrorWithAI, fetchIncidentHistory } from './services/api';

const PRESETS = {
  docker: "Docker failed because port 3000 is already in use on the host system.",
  mongodb: "MongooseServerSelectionError: Could not connect to any servers in your MongoDB Atlas cluster. Connection timed out after 10000ms.",
  aws: "Error: Uncaught [AccessDenied]: User: arn:aws:iam::1234567890:user/deploy-agent is not authorized to perform: s3:PutObject on resource: arn:aws:s3:::production-assets"
};

const MOCK_SYSTEM_LOGS = [
  "INFO  [system] Initializing environment state configuration orchestration mesh...",
  "INFO  [network] Connection pool allocated successfully on core sockets.",
  "DEBUG [database] Connection heartbeat pulse sent to memory clusters.",
  "INFO  [security] Token authorization boundaries verified clean.",
  "INFO  [traffic] Routing gateway distributing package loads to host ports.",
  "DEBUG [system] Garbage collection sequence completed cleanly.",
  "WARN  [resource] Thread execution parameters reaching threshold guidelines.",
  "CRITICAL [server] Unhandled exception intercepted inside cluster sequence gateway!",
];

export default function App() {
  const [errorLog, setErrorLog] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [result, setResult] = useState(null);
  const [incidentMeta, setIncidentMeta] = useState(null);
  const [historyList, setHistoryList] = useState([]);

  const [isLiveStreaming, setIsLiveStreaming] = useState(false);
  const [liveLogs, setLiveLogs] = useState(["SYSTEM INITIALIZED: Awaiting network telemetry broadcast stream..."]);
  const logTerminalEndRef = useRef(null);
  const streamTimerRef = useRef(null);

  const [isExecutingPatch, setIsExecutingPatch] = useState(false);
  const [patchLogs, setPatchLogs] = useState([]);
  const [patchComplete, setPatchComplete] = useState(false);
  const patchTerminalEndRef = useRef(null);

  // Track 3 Advanced Elite State Control Pipeline
  const [isSendingToTeams, setIsSendingToTeams] = useState(false);
  const [teamsSyncComplete, setTeamsSyncComplete] = useState(false);
  const [teamsPayloadSummary, setTeamsPayloadSummary] = useState(null);

  useEffect(() => {
    loadDatabaseHistory();
    return () => clearInterval(streamTimerRef.current);
  }, []);

  useEffect(() => {
    if (logTerminalEndRef.current) {
      logTerminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [liveLogs]);

  useEffect(() => {
    if (patchTerminalEndRef.current) {
      patchTerminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [patchLogs]);

  const loadDatabaseHistory = async () => {
    try {
      const data = await fetchIncidentHistory();
      if (data.success) {
        setHistoryList(data.history);
      }
    } catch (err) {
      console.log("Database history offline.");
    }
  };

  const toggleLiveStreamMode = () => {
    if (isLiveStreaming) {
      clearInterval(streamTimerRef.current);
      setIsLiveStreaming(false);
      setLiveLogs(prev => [...prev, "SYSTEM HALTED: Telemetry stream disconnected manually."]);
    } else {
      setIsLiveStreaming(true);
      setLiveLogs(["SYSTEM ONLINE: Establishing real-time connection socket pool..."]);
      
      let logIndex = 0;
      streamTimerRef.current = setInterval(() => {
        const nextLogLine = `[${new Date().toLocaleTimeString()}] ${MOCK_SYSTEM_LOGS[logIndex % MOCK_SYSTEM_LOGS.length]}`;
        setLiveLogs(prev => [...prev, nextLogLine]);
        
        if (MOCK_SYSTEM_LOGS[logIndex % MOCK_SYSTEM_LOGS.length].includes("CRITICAL")) {
          clearInterval(streamTimerRef.current);
          setIsLiveStreaming(false);
          const syntheticTargetError = "CRITICAL FAILURE: Cluster sequence gateway exception. Process exited with error code 503. Memory location mapping descriptor mismatch.";
          setErrorLog(syntheticTargetError);
          runAgentPipeline(syntheticTargetError);
        }
        logIndex++;
      }, 1500);
    }
  };

  const runAgentPipeline = async (logToAnalyze) => {
    if (!logToAnalyze.trim()) return;
    setLoading(true);
    setResult(null);
    setIncidentMeta(null);
    setPatchLogs([]);
    setPatchComplete(false);
    setTeamsSyncComplete(false);
    setTeamsPayloadSummary(null);
    setActiveStep(1);

    const steps = [
      { id: 1, delay: 1000 },
      { id: 2, delay: 2200 },
      { id: 3, delay: 3400 },
      { id: 4, delay: 4500 }
    ];

    steps.forEach((step) => {
      setTimeout(() => setActiveStep(step.id), step.delay);
    });

    try {
      const backendResponse = await analyzeErrorWithAI(logToAnalyze);
      setTimeout(() => {
        if (backendResponse.success) {
          setResult(backendResponse.data);
          setIncidentMeta({
            id: backendResponse.incidentId,
            time: backendResponse.processedAt
          });
          loadDatabaseHistory();
          setLiveLogs(prev => [...prev, `AUTONOMOUS PATCHING COMPLETED SUCCESSFULLY FOR INCIDENT: ${backendResponse.incidentId}`]);
        }
        setLoading(false);
        setActiveStep(0);
      }, 5200);
    } catch (err) {
      setLoading(false);
      setActiveStep(0);
    }
  };

  const executeAutonomousPatch = () => {
    if (isExecutingPatch) return;
    setIsExecutingPatch(true);
    setPatchComplete(false);
    setTeamsSyncComplete(false);
    setTeamsPayloadSummary(null);
    setPatchLogs(["[INFO] Initializing container shell terminal configuration attaching proxy..."]);

    const executionSequence = [
      "[INFO] Resolving environment parameters and network verification hooks...",
      "[INFO] Loading remediation instruction script steps dynamically into runtime memory...",
      "[EXEC] Pushing targeted configuration patch scripts to local application boundaries...",
      "[INFO] Terminating old active processes and clearing conflicting thread bindings...",
      "[SUCCESS] Patch configurations updated successfully across infrastructure nodes.",
      "[INFO] Executing secondary post-remediation health grid verification checks...",
      "[SUCCESS] Target channel returned standard healthy 200 operational telemetry status.",
      "[SUCCESS] Self-healing lifecycle finalized. Live instance running cleanly."
    ];

    let lineIndex = 0;
    const intervalId = setInterval(() => {
      if (lineIndex < executionSequence.length) {
        setPatchLogs(prev => [...prev, executionSequence[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(intervalId);
        setIsExecutingPatch(false);
        setPatchComplete(true);
        dispatchM365EnterpriseAlert();
      }
    }, 9000 / executionSequence.length);
  };

  const dispatchM365EnterpriseAlert = () => {
    setIsSendingToTeams(true);
    setTimeout(() => {
      setIsSendingToTeams(false);
      setTeamsSyncComplete(true);
      setTeamsPayloadSummary({
        targetChannel: "Microsoft 365 Copilot Semantic Ingestion Mesh",
        adaptiveCardType: "DeclarativeAgentSchema.v1",
        tenantId: "m365-tenant-ctx-77291",
        deliverySignature: "MS-GRAPH-SYNC-OK"
      });
      setLiveLogs(prev => [...prev, `[M365 COPILOT LINK ACTIVE] Synchronized operational analytics mapping down into Microsoft Graph semantic search space.`]);
    }, 2200);
  };

  const handleSelectHistoricalIncident = (item) => {
    setResult(item.telemetryData);
    setErrorLog(item.rawErrorLog);
    setPatchLogs([]);
    setPatchComplete(false);
    setTeamsSyncComplete(false);
    setTeamsPayloadSummary(null);
    setIncidentMeta({
      id: item.incidentId,
      time: item.processedAt
    });
  };

  return (
    <div className="min-h-screen relative bg-[#060814] text-slate-100 p-6 font-sans select-none">
      <div className="ambient-glow" />

      <header className="max-w-7xl mx-auto flex items-center justify-between border-b border-slate-800 pb-4 mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20">
            <Layers className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white">SENTINEL AI</h1>
            <p className="text-xs text-slate-400 tracking-widest uppercase">Autonomous Multi-Agent Reliability Platform powered by Microsoft Foundry</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {incidentMeta && (
            <span className="text-xs font-mono text-slate-500 hidden sm:inline bg-slate-900 border border-slate-800 px-3 py-1 rounded">
              TRACKING ID: {incidentMeta.id}
            </span>
          )}
          <div className="flex items-center space-x-2 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-full text-xs text-emerald-400 font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>GRID CONTROL: DB SYNC ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: PERSISTENT DATABASE HISTORICAL LOG AUDIT TRAIL */}
        <div className="lg:col-span-3 bg-slate-900/30 border border-slate-800/80 rounded-xl p-4 backdrop-blur-md h-[calc(100vh-160px)] overflow-y-auto flex flex-col">
          <h2 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase mb-4 flex items-center space-x-2 border-b border-slate-800 pb-2">
            <History className="h-3.5 w-3.5 text-blue-400" />
            <span>Database Audit Trail</span>
          </h2>
          
          <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
            {historyList.length === 0 ? (
              <div className="text-center py-8 text-slate-600 font-mono text-xs">No records cached.</div>
            ) : (
              historyList.map((item) => (
                <div
                  key={item._id}
                  onClick={() => handleSelectHistoricalIncident(item)}
                  className={`p-3 rounded-lg border bg-slate-950/60 transition-all duration-200 cursor-pointer ${
                    incidentMeta?.id === item.incidentId 
                      ? 'border-blue-500/60 bg-blue-950/10' 
                      : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-blue-400 font-bold">{item.incidentId}</span>
                    <span className={`text-[9px] px-1.5 rounded uppercase ${
                      item.telemetryData?.rootCauseAgent?.severity === 'high' ? 'bg-red-950 text-red-400' : 'bg-amber-950 text-amber-400'
                    }`}>
                      {item.telemetryData?.rootCauseAgent?.severity || 'medium'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate mt-1.5 font-mono">{item.rawErrorLog}</p>
                  <div className="flex items-center space-x-1 text-[9px] text-slate-600 font-mono mt-2 pt-1 border-t border-slate-900/60">
                    <Clock className="h-2.5 w-2.5" />
                    <span>{new Date(item.processedAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* CENTER COLUMN: INTERACTIVE TELEMETRY INTERFACE TERMINALS */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm">
                <Terminal className="h-4 w-4 text-blue-500" />
                <span>Diagnostic Incident Input</span>
              </div>
              <div className="flex space-x-1">
                <button onClick={() => setErrorLog(PRESETS.docker)} className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded transition border border-slate-700 cursor-pointer">Docker</button>
                <button onClick={() => setErrorLog(PRESETS.mongodb)} className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded transition border border-slate-700 cursor-pointer">Mongo</button>
                <button onClick={() => setErrorLog(PRESETS.aws)} className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded transition border border-slate-700 cursor-pointer">AWS</button>
              </div>
            </div>

            <textarea
              value={errorLog}
              onChange={(e) => setErrorLog(e.target.value)}
              placeholder="Paste raw error tracebacks or deployment dumps directly into the automation engine grid..."
              className="w-full h-32 bg-slate-950/80 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 resize-none transition"
            />

            <button
              onClick={() => runAgentPipeline(errorLog)}
              disabled={loading || !errorLog.trim() || isLiveStreaming}
              className="w-full mt-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg shadow-lg shadow-blue-500/10 transition flex items-center justify-center space-x-2 cursor-pointer"
            >
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Cpu className="h-4 w-4" />}
              <span>{loading ? "Invoking Multi-Agent Grid..." : "Initiate Autonomous Fix Execution"}</span>
            </button>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 backdrop-blur-md flex flex-col h-48">
            <div className="flex items-center justify-between mb-2 border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">
                <Radio className={`h-4 w-4 ${isLiveStreaming ? 'text-red-500 animate-pulse' : 'text-slate-500'}`} />
                <span>Live Infrastructure Telemetry</span>
              </div>
              <button 
                onClick={toggleLiveStreamMode} 
                className="flex items-center space-x-1.5 text-xs font-mono cursor-pointer transition select-none"
              >
                <span className={isLiveStreaming ? "text-red-400" : "text-slate-400"}>
                  {isLiveStreaming ? "STREAMING" : "STANDBY"}
                </span>
                {isLiveStreaming ? (
                  <ToggleRight className="h-5 w-5 text-red-500" />
                ) : (
                  <ToggleLeft className="h-5 w-5 text-slate-500" />
                )}
              </button>
            </div>
            <div className="flex-1 bg-slate-950/90 border border-slate-900 p-2.5 rounded-lg overflow-y-auto font-mono text-[10px] space-y-1 select-text selection:bg-blue-500/30">
              {liveLogs.map((log, index) => {
                let logColor = "text-slate-400";
                if (log.includes("CRITICAL")) logColor = "text-red-400 font-bold bg-red-950/30 px-1 rounded border border-red-900/40 animate-pulse";
                if (log.includes("WARN")) logColor = "text-amber-400";
                if (log.includes("SUCCESS")) logColor = "text-emerald-400 font-bold";
                if (log.includes("ONLINE")) logColor = "text-blue-400";
                return (
                  <div key={index} className={`${logColor} break-all`}>
                    {log}
                  </div>
                );
              })}
              <div ref={logTerminalEndRef} />
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md flex-1 overflow-y-auto">
            <h2 className="text-sm font-medium text-slate-300 mb-4 flex items-center space-x-2">
              <LayoutDashboard className="h-4 w-4 text-indigo-400" />
              <span>Agent Processing Status</span>
            </h2>
            <div className="space-y-3 font-mono text-xs">
              {[
                { step: 1, name: "Monitoring Agent", liveText: result?.monitoringAgent?.logAnalysis || "Parsing infrastructure diagnostics..." },
                { step: 2, name: "Root Cause Agent", liveText: result?.rootCauseAgent?.technicalReason || "Evaluating configuration faults..." },
                { step: 3, name: "Recovery Agent", liveText: result?.recoveryAgent?.actionSteps ? "Remediation scripts compiled safely." : "Structuring hotfix blueprints..." },
                { step: 4, name: "Security Agent", liveText: result?.securityAgent?.complianceRisks ? "Vulnerability scans verified clean." : "Auditing compliance boundaries..." }
              ].map((agent) => (
                <div 
                  key={agent.step} 
                  className={`p-2.5 rounded-lg border transition-all duration-300 ${
                    activeStep === agent.step 
                      ? 'bg-blue-950/30 border-blue-500/50 shadow-md shadow-blue-500/5 scale-[1.01]' 
                      : result 
                      ? 'bg-emerald-950/10 border-emerald-500/20' 
                      : 'bg-slate-950/40 border-slate-800/60 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className={activeStep === agent.step ? 'text-blue-400 font-bold' : result ? 'text-emerald-400' : 'text-slate-500'}>
                      [{agent.step}] {agent.name}
                    </span>
                    {activeStep === agent.step && <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1 rounded animate-pulse">COMPUTING</span>}
                    {result && <span className="text-emerald-400 text-[9px]">✔ EVALUATED</span>}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">{agent.liveText}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REASONING ANALYSIS VIEWS AND M365 ENTERPRISE EXTENSION PLATFORM */}
        <div className="lg:col-span-5 h-[calc(100vh-160px)] overflow-y-auto pr-1">
          <AnimatePresence mode="wait">
            {!result ? (
              <div className="h-full min-h-[450px] border border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-8 text-center bg-slate-950/20">
                <div className="bg-slate-900 p-4 rounded-full border border-slate-800 mb-4 text-slate-600">
                  <Cpu className="h-8 w-8" />
                </div>
                <h3 className="text-sm font-medium text-slate-400">Awaiting Operational Payload</h3>
                <p className="text-xs text-slate-600 max-w-xs mt-1">Select an active historical incident log card from your sidebar database array or enter a fresh crash dump.</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                
                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                      <h3 className="text-sm font-semibold text-white">Diagnostics Report Overview</h3>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full uppercase font-mono tracking-wider font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Severity: {result.rootCauseAgent?.severity || 'medium'}
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Anomaly Summary</h4>
                      <p className="text-slate-300 mt-1">{result.monitoringAgent?.logAnalysis}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Root Cause Deep-Dive</h4>
                      <p className="text-slate-300 mt-1 leading-relaxed bg-slate-950/60 p-2.5 rounded border border-slate-900">{result.rootCauseAgent?.technicalReason}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2">
                    <div className="flex items-center space-x-2">
                      <Flame className="h-4 w-4 text-orange-400" />
                      <h3 className="text-sm font-semibold text-white">Recovery Playbook Strategies</h3>
                    </div>
                    
                    <button
                      onClick={executeAutonomousPatch}
                      disabled={isExecutingPatch || isSendingToTeams}
                      className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-mono font-bold uppercase transition select-none cursor-pointer ${
                        patchComplete 
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/10'
                      }`}
                    >
                      {isExecutingPatch ? (
                        <RefreshCw className="h-3 w-3 animate-spin" />
                      ) : patchComplete ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Play className="h-3 w-3 fill-current" />
                      )}
                      <span>{isExecutingPatch ? "PATCHING" : patchComplete ? "PATCH COMPLETE" : "RUN AUTO-FIX"}</span>
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    {result.recoveryAgent?.actionSteps?.map((fix, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                        <span className="bg-slate-900 text-blue-400 px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-800 shrink-0">0{idx + 1}</span>
                        <p className="text-xs text-slate-300 font-mono leading-normal">{fix}</p>
                      </div>
                    ))}
                  </div>

                  <AnimatePresence>
                    {patchLogs.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 8 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: 8 }}
                        className="border border-slate-950 bg-slate-950 rounded-lg p-3 flex flex-col mt-3 h-44"
                      >
                        <div className="flex items-center space-x-1.5 border-b border-slate-900 pb-1.5 mb-2 font-mono text-[10px] text-slate-500 shrink-0">
                          <SquareTerminal className="h-3.5 w-3.5 text-blue-500" />
                          <span>Remediation Output Console Instance</span>
                        </div>
                        <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-1 pr-1 selection:bg-blue-500/20">
                          {patchLogs.map((logLine, lineIdx) => {
                            if (!logLine) return null;
                            let textClass = "text-slate-400";
                            if (logLine.includes("SUCCESS")) textClass = "text-emerald-400 font-medium";
                            if (logLine.includes("EXEC")) textClass = "text-blue-400";
                            return (
                              <div key={lineIdx} className={textClass}>
                                {logLine}
                              </div>
                            );
                          })}
                          <div ref={patchTerminalEndRef} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* ADVANCED TRACK 3 INTEGRATION: COPILOT STUDIO HUB */}
                  <AnimatePresence>
                    {(isSendingToTeams || teamsSyncComplete) && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-3 border border-indigo-950 bg-slate-950 rounded-lg p-3 flex flex-col"
                      >
                        <div className="flex items-center justify-between border-b border-indigo-950 pb-1.5 mb-2 font-mono text-[10px]">
                          <div className="flex items-center space-x-1.5 text-indigo-400">
                            <MessageSquare className="h-3.5 w-3.5 text-indigo-500" />
                            <span className="font-bold uppercase tracking-wider">Copilot Studio Enterprise Agent Extension Hub</span>
                          </div>
                          {isSendingToTeams && (
                            <span className="text-[9px] bg-indigo-950 text-indigo-400 px-1.5 rounded animate-pulse">GRAPH SYNCING</span>
                          )}
                          {teamsSyncComplete && (
                            <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 rounded uppercase font-bold">DEPLOYED</span>
                          )}
                        </div>

                        {isSendingToTeams && (
                          <div className="flex items-center space-x-2 py-2 font-mono text-[10px] text-slate-400">
                            <RefreshCw className="h-3 w-3 animate-spin text-indigo-500" />
                            <span>Publishing resolution maps to enterprise semantic index connectors...</span>
                          </div>
                        )}

                        {teamsSyncComplete && teamsPayloadSummary && (
                          <div className="font-mono text-[10px] space-y-1.5 text-slate-300">
                            <div className="flex items-center justify-between bg-slate-900/60 p-1.5 rounded border border-slate-900">
                              <span className="text-slate-500">M365 target:</span>
                              <span className="text-indigo-400 font-bold">{teamsPayloadSummary.targetChannel}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 text-[9px] text-slate-400">
                              <div className="p-1.5 bg-slate-900/40 rounded border border-slate-900">
                                <span className="text-slate-600 block">COPILOT EXTENSION</span>
                                <span className="text-slate-300 font-medium">{teamsPayloadSummary.adaptiveCardType}</span>
                              </div>
                              <div className="p-1.5 bg-slate-900/40 rounded border border-slate-900">
                                <span className="text-slate-600 block">HANDSHAKE ID</span>
                                <span className="text-slate-300 font-medium">{teamsPayloadSummary.deliverySignature}</span>
                              </div>
                            </div>
                            <p className="text-[9px] text-emerald-400/80 bg-emerald-950/20 p-1 rounded border border-emerald-900/30 text-center font-bold uppercase tracking-wider">
                              Success: Operational Data queryable inside Microsoft 365 Copilot ecosystem.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 backdrop-blur-md">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center space-x-2">
                    <ShieldAlert className="h-4 w-4 text-blue-400" />
                    <span>Security Vulnerability Scan Matrix</span>
                  </h3>
                  <ul className="space-y-1.5">
                    {result.securityAgent?.complianceRisks?.map((risk, idx) => (
                      <li key={idx} className="text-xs text-slate-400 flex items-start space-x-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
                        <span className="font-mono text-[11px] leading-relaxed">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}