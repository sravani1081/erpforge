"use client";

import React, { useState } from "react";
import { BookOpen, Search, Code, Check, Copy } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DOC_ARTICLES } from "@/lib/docs/docsData";

export const DocumentationCenter: React.FC = () => {
  const [query, setQuery] = useState("");
  const [selectedDoc, setSelectedDoc] = useState(DOC_ARTICLES[0]);
  const [copied, setCopied] = useState(false);

  const filteredDocs = DOC_ARTICLES.filter(
    (doc) =>
      doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.category.toLowerCase().includes(query.toLowerCase()) ||
      doc.summary.toLowerCase().includes(query.toLowerCase())
  );

  const handleCopy = (code?: string) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">Documentation Center</Badge>
            <span className="text-xs text-slate-400 font-mono">22 Enterprise Modules & Manuals</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-emerald-400" />
            ERPForge Technical Documentation & Guides
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation List */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documentation..."
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5 max-h-[600px] overflow-y-auto">
            {filteredDocs.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
                  selectedDoc.id === doc.id
                    ? "bg-emerald-950/80 border-emerald-500/50 text-slate-100 shadow-md"
                    : "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-slate-200"
                }`}
              >
                <Badge variant="neutral" size="sm" className="mb-1">{doc.category}</Badge>
                <h4 className="font-bold text-slate-100">{doc.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{doc.summary}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Content Viewer */}
        <div className="md:col-span-2">
          <Card className="p-6 space-y-4">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <Badge variant="info" className="mb-2">{selectedDoc.category}</Badge>
                <h2 className="text-xl font-extrabold text-slate-100">{selectedDoc.title}</h2>
              </div>
            </div>

            <div className="text-xs leading-relaxed text-slate-300 space-y-3">
              <p>{selectedDoc.content}</p>
            </div>

            {selectedDoc.codeSnippet && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><Code className="h-3.5 w-3.5 text-emerald-400" /> Technical Implementation Code</span>
                  <button onClick={() => handleCopy(selectedDoc.codeSnippet)} className="hover:text-slate-100 flex items-center gap-1">
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Copied!" : "Copy Code"}</span>
                  </button>
                </div>
                <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {selectedDoc.codeSnippet}
                </pre>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
