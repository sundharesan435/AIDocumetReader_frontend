import React from "react";
import { Search, Plus } from "lucide-react";

export default function Navbar({ userName, onUploadClick }) {
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex items-center justify-between gap-4 px-6 sm:px-10 py-6">
      <div>
        <h1 className="font-display text-2xl text-ink">Your documents</h1>
        <p className="text-slate-text text-sm">Upload All Document here</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 bg-paper-dim border border-ink/10 rounded-xl px-3.5 py-2.5 w-64">
          <Search className="w-4 h-4 text-slate-text" />
          <input
            placeholder="Search documents..."
            className="bg-transparent text-sm text-ink placeholder:text-slate-text/60 outline-none w-full"
          />
        </div>

        <button
          onClick={onUploadClick}
          className="flex items-center gap-1.5 bg-ink text-paper px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Upload PDF</span>
        </button>

        <div className="w-10 h-10 rounded-full bg-pine text-paper flex items-center justify-center text-sm font-medium font-mono">
          {initials}
        </div>
      </div>
    </header>
  );
}
