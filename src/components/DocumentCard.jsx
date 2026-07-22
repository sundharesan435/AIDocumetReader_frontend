import React from "react";
import {
  FileText,
  Loader2,
  CheckCircle2,
  MessageSquareText,
} from "lucide-react";

const statusStyles = {
  ready: { label: "Ready", classes: "bg-pine/10 text-pine" },
  processing: {
    label: "Processing",
    classes: "bg-highlighter/20 text-highlighter-dark",
  },
  failed: { label: "Failed", classes: "bg-red-100 text-red-600" },
};

export default function DocumentCard({ doc, onChatClick }) {
  const status = statusStyles[doc.status] || statusStyles.processing;

  // Safety check: onChatClick illama irundhalum error varathu maadhiri
  const handleClick = () => {
    if (typeof onChatClick === "function") {
      onChatClick(doc);
    } else {
      console.warn("onChatClick prop is missing or not a function", doc);
    }
  };

  return (
    <div className="group relative bg-paper border border-ink/8 rounded-2xl p-5 hover:shadow-card transition-shadow overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute -inset-y-4 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-highlighter/15 to-transparent -skew-x-12 group-hover:animate-sweep" />
      </div>

      <div className="relative flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-ink/5 flex items-center justify-center">
          <FileText className="w-5 h-5 text-ink/70" />
        </div>
        <span
          className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${status.classes}`}
        >
          {doc.status === "processing" && (
            <Loader2 className="w-3 h-3 animate-spin" />
          )}
          {doc.status === "ready" && <CheckCircle2 className="w-3 h-3" />}
          {status.label}
        </span>
      </div>

      <h3 className="relative font-medium text-ink text-sm leading-snug mb-1.5 line-clamp-2">
        {doc.name}
      </h3>
      <p className="relative text-xs text-slate-text font-mono mb-3">
        {doc.pages} pages · {(doc.sizeKB / 1024).toFixed(1)} MB
      </p>

      {doc.summary && (
        <p className="relative text-xs text-ink/60 leading-relaxed mb-4 line-clamp-2">
          {doc.summary}
        </p>
      )}

      <button
        onClick={handleClick}
        disabled={doc.status !== "ready"}
        className="relative w-full flex items-center justify-center gap-1.5 text-xs font-medium py-2.5 rounded-lg bg-ink/5 text-ink hover:bg-ink hover:text-paper disabled:opacity-40 disabled:hover:bg-ink/5 disabled:hover:text-ink transition-colors"
      >
        <MessageSquareText className="w-3.5 h-3.5" />
        Chat with this PDF
      </button>
    </div>
  );
} 

// import React from "react";
// import {
//   FileText,
//   Loader2,
//   CheckCircle2,
//   MessageSquareText,
// } from "lucide-react";

// const statusStyles = {
//   ready: { label: "Ready", classes: "bg-pine/10 text-pine" },
//   processing: {
//     label: "Processing",
//     classes: "bg-highlighter/20 text-highlighter-dark",
//   },
//   failed: { label: "Failed", classes: "bg-red-100 text-red-600" },
// };

// export default function DocumentCard({ doc, onChatClick }) { 
//   console.log("doc card", doc) 

//   const status = statusStyles[doc.status] || statusStyles.processing;

//   return (
//     <div className="group relative bg-paper border border-ink/8 rounded-2xl p-5 hover:shadow-card transition-shadow overflow-hidden">
//       {/* Signature hover sweep - subtle highlighter scan across the card */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
//         <div className="absolute -inset-y-4 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-highlighter/15 to-transparent -skew-x-12 group-hover:animate-sweep" />
//       </div>

//       <div className="relative flex items-start justify-between mb-4">
//         <div className="w-10 h-10 rounded-xl bg-ink/5 flex items-center justify-center">
//           <FileText className="w-5 h-5 text-ink/70" />    
//         </div>
//         <span
//           className={`text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${status.classes}`}
//         >
//           {doc.status === "processing" && (
//             <Loader2 className="w-3 h-3 animate-spin" />
//           )}
//           {doc.status === "ready" && <CheckCircle2 className="w-3 h-3" />}
//           {status.label}
//         </span>
//       </div>

//       <h3 className="relative font-medium text-ink text-sm leading-snug mb-1.5 line-clamp-2">
//         {doc.name}
//       </h3>
//       <p className="relative text-xs text-slate-text font-mono mb-3">
//         {doc.pages} pages · {(doc.sizeKB / 1024).toFixed(1)} MB
//       </p>

//       {doc.summary && (
//         <p className="relative text-xs  text-ink/60 leading-relaxed mb-4 line-clamp-2 text-slate-text font-mono mb-3">
//           {doc.pages ?? 0} pages · {((doc.sizeKB ?? 0) / 1024).toFixed(1)} MB
//           {doc.summary}
//         </p>

      
//       )}

//        <button
//         onClick={() => onChatClick}
//         disabled={doc.status !== "ready"}
//         className="relative w-full flex items-center justify-center gap-1.5 text-xs font-medium py-2.5 rounded-lg bg-ink/5 text-ink hover:bg-ink hover:text-paper disabled:opacity-40 disabled:hover:bg-ink/5 disabled:hover:text-ink transition-colors"
//       >
//         <MessageSquareText className="w-3.5 h-3.5" />
//         Chat with this PDF
//       </button> 
//     </div>
//   );
// }
