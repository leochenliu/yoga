import React, { useEffect, useRef } from "react";
import { Terminal, ShieldCheck, Cpu, Database, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";

export interface MCPLog {
  id: string;
  timestamp: string;
  type: "info" | "resource" | "tool" | "response" | "error";
  message: string;
  payload?: any;
}

interface MCPConsoleProps {
  logs: MCPLog[];
  onClear: () => void;
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

export default function MCPConsole({ logs, onClear, isOpen, setIsOpen }: MCPConsoleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs, isOpen]);

  return (
    <div className="border border-sage-200 rounded-2xl bg-slate-950 text-slate-100 overflow-hidden shadow-xl transition-all duration-300">
      {/* Header */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-5 py-3.5 bg-slate-900 border-b border-slate-800 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Terminal className="w-5 h-5 text-emerald-400" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
          </div>
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-400">MCP ACTIVE SERVER</span>
            <span className="mx-2 text-slate-600">|</span>
            <span className="font-sans text-xs text-slate-400 font-medium">
              Model Context Protocol (瑜伽智能体上下文控制台)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
            PORT: 3000
          </span>
          {isOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronUp className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {/* Expanded Console Logs */}
      {isOpen && (
        <div className="flex flex-col h-72">
          {/* Toolbar */}
          <div className="flex justify-between items-center px-4 py-2 bg-slate-900/50 border-b border-slate-800 text-xs text-slate-400">
            <div className="flex gap-4">
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-blue-400" /> Resources: 8 Active
              </span>
              <span className="flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-purple-400" /> Tools: 2 Active
              </span>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onClear(); }}
              className="px-2.5 py-1 hover:bg-slate-800 hover:text-slate-200 rounded text-[11px] font-medium transition"
            >
              清空控制台
            </button>
          </div>

          {/* Logs Area */}
          <div 
            ref={containerRef}
            className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-3 bg-slate-950 scrollbar-thin"
          >
            {logs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-1 select-none">
                <RefreshCw className="w-5 h-5 animate-spin mb-1 text-slate-600" />
                <p>等待习练动作触发 MCP 通信协议...</p>
                <p className="text-[10px] text-slate-600">（选择辅具进行PK，或点击定制AI建议方案将记录实时日志）</p>
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="border-l-2 pl-3 py-0.5 border-slate-800 hover:bg-slate-900/30 transition-colors">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-slate-500">{log.timestamp}</span>
                    <span className={`px-1.5 py-0.5 rounded uppercase font-semibold text-[9px] ${
                      log.type === "resource" ? "bg-blue-500/10 text-blue-400" :
                      log.type === "tool" ? "bg-purple-500/10 text-purple-400" :
                      log.type === "response" ? "bg-emerald-500/10 text-emerald-400" :
                      log.type === "error" ? "bg-rose-500/10 text-rose-400" :
                      "bg-slate-800 text-slate-300"
                    }`}>
                      {log.type}
                    </span>
                    <span className="text-slate-400 font-semibold">{log.message}</span>
                  </div>
                  {log.payload && (
                    <pre className="mt-1.5 p-2 rounded bg-slate-900/80 border border-slate-800/40 text-slate-300 overflow-x-auto text-[11px] max-w-full">
                      <code>{JSON.stringify(log.payload, null, 2)}</code>
                    </pre>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
