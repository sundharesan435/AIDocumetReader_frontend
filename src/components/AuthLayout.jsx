import React from "react";
import { FileText, Sparkles } from "lucide-react";

// AuthLayout - Login & Register rendum indha same shell-ah use pandum.
// Left side: brand + signature illustration (dark ink theme)
// Right side: form card (paper theme) - {children} la form vandhu varum
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen w-full bg-ink flex">
      {/* Left - Brand / Signature panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink-light to-pine/40" />

        <div className="relative z-10 flex items-center gap-2 text-paper">
          <FileText className="w-6 h-6 text-highlighter" strokeWidth={2.2} />
          <span className="font-display text-xl tracking-tight">AskMyPDF AI</span>
        </div>

        {/* Signature element: a "document scan" card with highlighter sweep */}
        <div className="relative z-10 flex-1 flex items-center justify-center">
          <div className="relative w-72 h-96 bg-paper rounded-2xl shadow-card p-6 rotate-[-4deg]">
            <div className="space-y-2.5">
              <div className="h-3 w-3/4 bg-ink/10 rounded-full" />
              <div className="h-3 w-full bg-ink/10 rounded-full" />
              <div className="h-3 w-5/6 bg-ink/10 rounded-full" />
              <div className="h-3 w-2/3 bg-ink/10 rounded-full" />
              <div className="h-3 w-full bg-ink/10 rounded-full" />
              <div className="h-3 w-4/5 bg-ink/10 rounded-full" />
              <div className="h-3 w-3/5 bg-ink/10 rounded-full" />
            </div>
            {/* Highlighter sweep - signature motion, evokes OCR scanning through the page */}
            <div className="absolute inset-x-6 top-24 h-4 overflow-hidden rounded-full">
              <div className="h-full w-1/3 bg-highlighter/70 blur-[2px] animate-sweep rounded-full" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-pine text-paper text-xs font-mono px-3 py-1.5 rounded-full shadow-card flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-highlighter" />
              AI reading your PDF
            </div>
          </div>
        </div>

        <p className="relative z-10 text-paper/60 font-body text-sm max-w-sm">
          Upload panra ovvoru PDF-um, kelvi ketta udana answer kudukura oru
          intelligent document ah maarum.
        </p>
      </div>

      {/* Right - Form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-paper p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 text-ink">
            <FileText className="w-6 h-6 text-pine" strokeWidth={2.2} />
            <span className="font-display text-xl">DocSense</span>
          </div>

          <h1 className="font-display text-3xl text-ink mb-1.5">{title}</h1>
          <p className="text-slate-text text-sm mb-8">{subtitle}</p>

          {children}
        </div>
      </div>
    </div>
  );
}
