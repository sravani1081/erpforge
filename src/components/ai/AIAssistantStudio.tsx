"use client";

import React, { useState } from "react";
import { Bot, Send, Sparkles, AlertTriangle, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface Message {
  sender: "user" | "ai";
  text: string;
}

export const AIAssistantStudio: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: "ai", text: "Welcome to ERPForge AI Assistant! I analyze general ledgers, forecast multi-warehouse stock reorders, and detect financial anomalies locally." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");

    setTimeout(() => {
      let reply = "I analyzed your ERP query. All ledger entries are 100% balanced, and 3 warehouse SKUs are scheduled for automatic reorder.";
      if (userMsg.toLowerCase().includes("cash") || userMsg.toLowerCase().includes("revenue")) {
        reply = "Cash Reserve Analysis: Operating Bank 1010 holds $1.45M. Projected Q3 net cash flow is +$420,000 based on active invoice settlement schedules.";
      } else if (userMsg.toLowerCase().includes("stock") || userMsg.toLowerCase().includes("inventory")) {
        reply = "Inventory Audit: SKU LiDAR Precision Sensor Array (SKU-LIDAR-SENS-03) at Silicon Valley Depot is at 80 units (below 120 reorder point). Draft PO generated.";
      }
      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Local AI Assistant</Badge>
            <span className="text-xs text-slate-400 font-mono">Zero External API Dependencies</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Bot className="h-6 w-6 text-emerald-400" />
            ERP AI Assistant & Anomaly Intelligence
          </h1>
        </div>
      </div>

      <Card className="p-4 flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto space-y-3 p-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 text-xs ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md p-3 rounded-xl border ${
                  m.sender === "user"
                    ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-100"
                    : "bg-slate-800/90 border-slate-700 text-slate-200"
                }`}
              >
                <div className="font-bold mb-1 flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                  {m.sender === "user" ? "Alex Vance" : "ERPForge Intelligence AI"}
                </div>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask AI about cash flow, stock reorder alerts, or ledger balance..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
          />
          <Button variant="primary" onClick={handleSend}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};
