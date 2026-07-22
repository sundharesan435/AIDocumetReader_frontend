// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { MessageSquareText, X, UploadCloud, FileText } from "lucide-react";
// import { mockDocuments } from "../data/mockData.js";

// // Idhu floating quick-launcher mattum. Document select pannina udane
// // full-screen split view (PDFChatPage - image format) open aagum,
// // mini panel-la chat panna maatom (consistent UI-ku).
// export default function ChatWidget() {
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);

//   const readyDocs = mockDocuments.filter((d) => d.status === "ready");

//   const handleSelectDoc = (doc) => {
//     setOpen(false);
//     const id = doc._id || doc.id;
//     navigate(`/chat/${id}`, { state: { document: doc } });
//   };

//   return (
//     <>
//       <button
//         onClick={() => setOpen((o) => !o)}
//         className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-ink text-highlighter shadow-card flex items-center justify-center hover:scale-105 transition-transform"
//         aria-label="Chat with PDF"
//       >
//         {open ? <X className="w-5 h-5" /> : <MessageSquareText className="w-5.5 h-5.5" />}
//       </button>

//       {open && (
//         <div className="fixed bottom-24 right-6 z-40 w-[22rem] sm:w-96 bg-paper rounded-2xl shadow-card flex flex-col overflow-hidden animate-popIn max-h-[26rem]">
//           <div className="bg-ink text-paper px-4 py-3.5">
//             <p className="text-sm font-medium leading-tight">Chat with PDF</p>
//             <p className="text-[11px] text-paper/50">Select a document to start</p>
//           </div>

//           <div className="flex-1 overflow-y-auto p-4 space-y-2">
//             <label className="flex items-center gap-2.5 border-2 border-dashed border-ink/15 rounded-xl px-3.5 py-3 text-xs text-slate-text cursor-pointer hover:border-pine transition-colors mb-2">
//               <UploadCloud className="w-4 h-4 shrink-0" />
//               Upload a new PDF to chat with
//               <input type="file" accept="application/pdf" className="hidden" />
//             </label>

//             <p className="text-[11px] uppercase tracking-wide text-slate-text font-medium px-1 pt-1">
//               Or pick an existing document
//             </p>

//             {readyDocs.map((doc) => (
//               <button
//                 key={doc.id}
//                 onClick={() => handleSelectDoc(doc)}
//                 className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl hover:bg-ink/5 transition-colors text-left"
//               >
//                 <FileText className="w-4 h-4 text-ink/60 shrink-0" />
//                 <span className="text-xs text-ink truncate">{doc.name}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }  


// import React, { useState, useRef, useEffect } from "react";
// import { MessageSquareText, X, UploadCloud, Send, FileText, Bot } from "lucide-react";
// import { mockDocuments } from "../data/mockData.js";


// export default function ChatWidget() {
//   const [open, setOpen] = useState(false);
//   const [selectedDoc, setSelectedDoc] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
//   }, [messages]);

//   const readyDocs = mockDocuments.filter((d) => d.status === "ready");

//   const handleSend = () => {
//     if (!input.trim()) return;
//     const question = input.trim();
//     setMessages((prev) => [...prev, { role: "user", text: question }]);
//     setInput("");

//     // Mock AI response - real integration-la idhu /api/chat/:documentId call aagum
//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "ai",
//           text: `"${selectedDoc.name}" documentoda relevant chunks retrieve panni, indha answer generate pannirukken (demo response).`,
//         },
//       ]);
//     }, 700);
//   };

//   return (
//     <>
//       {/* Floating trigger button */}
//       <button
//         onClick={() => setOpen((o) => !o)}
//         className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-ink text-highlighter shadow-card flex items-center justify-center hover:scale-105 transition-transform"
//         aria-label="Chat with PDF"
//       >
//         {open ? <X className="w-5 h-5" /> : <MessageSquareText className="w-5.5 h-5.5" />}
//       </button>

//       {/* Widget panel */}
//       {open && (
//         <div className="fixed bottom-24 right-6 z-40 w-[22rem] sm:w-96 h-[30rem] bg-paper rounded-2xl shadow-card flex flex-col overflow-hidden animate-popIn">
//           {/* Header */}
//           <div className="bg-ink text-paper px-4 py-3.5 flex items-center gap-2.5">
//             <div className="w-8 h-8 rounded-full bg-highlighter/20 flex items-center justify-center">
//               <Bot className="w-4 h-4 text-highlighter" />
//             </div>
//             <div className="min-w-0">
//               <p className="text-sm font-medium leading-tight">Chat with PDF</p>
//               <p className="text-[11px] text-paper/50 truncate">
//                 {selectedDoc ? selectedDoc.name : "Select a document to start"}
//               </p>
//             </div>
//           </div>

//           {!selectedDoc ? (
//             // Step 1: Document select / upload
//             <div className="flex-1 overflow-y-auto p-4 space-y-2">
//               <label className="flex items-center gap-2.5 border-2 border-dashed border-ink/15 rounded-xl px-3.5 py-3 text-xs text-slate-text cursor-pointer hover:border-pine transition-colors mb-2">
//                 <UploadCloud className="w-4 h-4 shrink-0" />
//                 Upload a new PDF to chat with
//                 <input type="file" accept="application/pdf" className="hidden" />
//               </label>

//               <p className="text-[11px] uppercase tracking-wide text-slate-text font-medium px-1 pt-1">
//                 Or pick an existing document
//               </p>

//               {readyDocs.map((doc) => (
//                 <button
//                   key={doc.id}
//                   onClick={() => setSelectedDoc(doc)}
//                   className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl hover:bg-ink/5 transition-colors text-left"
//                 >
//                   <FileText className="w-4 h-4 text-ink/60 shrink-0" />
//                   <span className="text-xs text-ink truncate">{doc.name}</span>
//                 </button>
//               ))}
//             </div>
//           ) : (
//             // Step 2: Chat thread
//             <>
//               <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
//                 {messages.length === 0 && (
//                   <div className="text-center text-xs text-slate-text mt-8 px-4">
//                     "{selectedDoc.name}"Ask Any Question?".
//                   </div>
//                 )}
//                 {messages.map((m, i) => (
//                   <div
//                     key={i}
//                     className={`max-w-[85%] text-sm px-3.5 py-2.5 rounded-2xl leading-relaxed ${
//                       m.role === "user"
//                         ? "ml-auto bg-ink text-paper rounded-br-md"
//                         : "bg-ink/6 text-ink rounded-bl-md"
//                     }`}
//                   >
//                     {m.text}
//                   </div>
//                 ))}
//               </div>

//               <div className="p-3 border-t border-ink/8 flex items-center gap-2">
//                 <input
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                   placeholder="Kelvi type pannunga..."
//                   className="flex-1 bg-paper-dim rounded-xl px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-text/60 outline-none"
//                 />
//                 <button
//                   onClick={handleSend}
//                   className="w-10 h-10 shrink-0 rounded-xl bg-ink text-highlighter flex items-center justify-center hover:bg-ink-light transition-colors"
//                 >
//                   <Send className="w-4 h-4" />
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </>
//   );
// }
