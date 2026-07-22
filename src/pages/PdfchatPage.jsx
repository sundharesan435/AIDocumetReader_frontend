import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Download,
  Sparkles,
  Send,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_BASE = "http://localhost:8000";

const SUGGESTED_QUESTIONS = [
  "Give me a short summary of this document.",
  "What are the key points mentioned here?",
  "List any numbers, dates or amounts in this document.",
];

export default function PDFChatPage({ document: docProp, onBack }) {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Embedded mode-la docProp irukkum. Route mode-la location.state
  // or params.documentId use pannurom.
  const documentId = docProp?._id || docProp?.id || params.documentId;
  console.log("documentId", documentId);

  const [doc, setDoc] = useState(docProp || location.state?.document || null);
  console.log("doc", doc);

  const [docLoading, setDocLoading] = useState(!doc);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);

  const scrollRef = useRef(null);
  const token = localStorage.getItem("usertoken");

  useEffect(() => {
    if (docProp) {
      setDoc(docProp);
      setDocLoading(false);
    }
  }, [docProp]);

  useEffect(() => {
    if (doc || !documentId) {
      setDocLoading(false);
      return;
    }
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/pdf/documents`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const found = res.data.documents?.find(
          (d) => d._id === documentId || d.id === documentId,
        );
        setDoc(found || null);
      } catch (err) {
        console.log("document fetch error", err);
      } finally {
        setDocLoading(false);
      }
    })();
  }, [documentId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  // Back button - embedded mode-la onBack prop call pannurom (Dashboard
  // state reset pannum), route mode-la browser history back pogum.
  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  const docName = doc?.originalName || doc?.name || "Document";
  const pageCount = doc?.pageCount || doc?.pages || 1;
  const isReady = (doc?.status || doc?.pdfStatus) === "ready";
  const pdfUrl = doc?.fileName ? `${API_BASE}/uploads/${doc.fileName}` : null;

  const askQuestion = async (question) => {
    if (!question.trim() || sending || !documentId) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setSending(true);

    try {
      const questionres = await axios.post(
        `${API_BASE}/api/chat/${documentId}`,
        { question },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      console.log("questionres", questionres);
      //   return

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: questionres.data.answer },
      ]);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Would not Get the Answer ? Please try again...";
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: msg, isError: true },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-paper-dim">
      <header className="flex items-center justify-between px-5 py-3.5 bg-paper border-b border-ink/8 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={handleBack}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5 hover:text-ink transition-colors shrink-0"
            aria-label="Back"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-base text-ink truncate">
              Chat with PDF
            </h1>
            <p className="text-xs text-slate-text truncate">{docName}</p>
          </div>
        </div>

        {pdfUrl && (
          <a
            href={pdfUrl}
            download={docName}
            className="flex items-center gap-1.5 bg-ink text-paper px-4 py-2 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors shrink-0"
          >
            <Download className="w-4 h-4" />
            Download
          </a>
        )}
      </header>

      <div className="flex-1 flex min-h-0">
        <div className="w-1/2 border-r border-ink/8 flex flex-col min-w-0">
          <div className="flex-1 overflow-auto flex items-center justify-center p-6">
            {pdfUrl ? (
              <iframe
                title="pdf-preview"
                src={pdfUrl}
                className="bg-paper shadow-card rounded-lg"
                style={{ width: `${zoom}%`, height: "100%", border: "none" }}
              />
            ) : (
              <div className="text-center text-sm text-slate-text max-w-xs">
                {docLoading
                  ? "Document load aagudhu..."
                  : "PDF preview innum available illa. Backend-la file serve panra static route venum (/uploads)."}
              </div>
            )}
          </div>

          {pdfUrl && (
            <div className="flex items-center justify-center gap-3 py-2.5 border-t border-ink/8 bg-paper">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-text">
                {page} / {pageCount}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="w-px h-4 bg-ink/10 mx-1" />
              <button
                onClick={() => setZoom((z) => Math.max(50, z - 10))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-text w-9 text-center">
                {zoom}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(200, z + 10))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="w-1/2 flex flex-col min-w-0">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {!isReady && !docLoading && (
              <div className="bg-highlighter/15 border border-highlighter/30 text-ink/80 text-xs rounded-xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                Document innum process aagudhu. Ready aana udane kelvi kekkalam.
              </div>
            )}

            {messages.length === 0 && (
              <div className="bg-paper border border-ink/8 rounded-2xl p-4 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-highlighter-dark" />
                  <span className="text-sm font-medium text-ink">
                    Suggested questions
                  </span>
                </div>
                <div className="space-y-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => askQuestion(q)}
                      disabled={!isReady || sending}
                      className="w-full flex items-center justify-between gap-2 text-left text-sm text-ink/80 bg-paper-dim hover:bg-ink/5 disabled:opacity-40 rounded-xl px-3.5 py-2.5 transition-colors"
                    >
                      {q}
                      <Send className="w-3.5 h-3.5 shrink-0 text-slate-text" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] text-sm px-4 py-2.5 rounded-2xl leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-ink text-paper rounded-br-md"
                    : m.isError
                      ? "bg-red-50 text-red-600 rounded-bl-md"
                      : "bg-paper border border-ink/8 text-ink rounded-bl-md shadow-card"
                }`}
              >
                {/* {m.text} */}
                <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-strong:text-ink">
                  <ReactMarkdown remarkGfm={[remarkGfm]}>
                    {m.text}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {sending && (
              <div className="bg-paper border border-ink/8 text-slate-text text-sm px-4 py-2.5 rounded-2xl rounded-bl-md w-fit flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Answer generate Now...
              </div>
            )}
          </div>

          <div className="p-4 border-t border-ink/8 bg-paper flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askQuestion(input)}
              disabled={!isReady}
              placeholder={
                isReady
                  ? "Hey! Ask me anything about your PDF."
                  : "Document ready aana wait pannunga..."
              }
              className="flex-1 bg-paper-dim rounded-xl px-4 py-3 text-sm text-ink placeholder:text-slate-text/60 outline-none disabled:opacity-50"
            />
            <button
              onClick={() => askQuestion(input)}
              disabled={!isReady || sending}
              className="w-11 h-11 shrink-0 rounded-xl bg-ink text-highlighter flex items-center justify-center hover:bg-ink-light disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   ArrowLeft,
//   Download,
//   Sparkles,
//   Send,
//   ChevronLeft,
//   ChevronRight,
//   ZoomIn,
//   ZoomOut,
//   Loader2,
// } from "lucide-react";

// // ---------------------------------------------------------------
// // PDFChatPage - "Chat with PDF" split view.
// //
// // DUAL MODE component:
// //  1) Route mode  - /chat/:documentId ah direct navigate pannina,
// //     useParams/useLocation vachi documentId/document edukkum.
// //  2) Embedded mode - Dashboard.jsx-kulla <PDFChatPage document={doc}
// //     onBack={...} /> nu pass pannina, adha props-ah use pannum
// //     (same Dashboard page-lேயே switch aagum, route navigate aagathu).
// // ---------------------------------------------------------------

// const API_BASE = "http://localhost:8000";

// const SUGGESTED_QUESTIONS = [
//   "Give me a short summary of this document.",
//   "What are the key points mentioned here?",
//   "List any numbers, dates or amounts in this document.",
// ];

// export default function PDFChatPage({ document: docProp, onBack }) {
//   const params = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Embedded mode-la docProp irukkum. Route mode-la location.state
//   // or params.documentId use pannurom.
//   const documentId = docProp?._id || docProp?.id || params.documentId;

//   const [doc, setDoc] = useState(docProp || location.state?.document || null);
//   const [docLoading, setDocLoading] = useState(!doc);

//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [sending, setSending] = useState(false);
//   const [zoom, setZoom] = useState(100);
//   const [page, setPage] = useState(1);

//   const scrollRef = useRef(null);
//   const token = localStorage.getItem("usertoken");

//   useEffect(() => {
//     if (docProp) {
//       setDoc(docProp);
//       setDocLoading(false);
//     }
//   }, [docProp]);

//   useEffect(() => {
//     if (doc || !documentId) {
//       setDocLoading(false);
//       return;
//     }
//     (async () => {
//       try {
//         const pdflistres = await axios.get(`${API_BASE}/api/pdf/documents`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//        console.log("pdflistres", pdflistres)

//         const found = res.data.documents?.find(
//           (d) => d._id === documentId || d.id === documentId
//         );
//         console.log("found", found)
//        return

//         setDoc(found || null);
//       } catch (err) {
//         console.log("document fetch error", err);
//       } finally {
//         setDocLoading(false);
//       }
//     })();
//   }, [documentId]); // eslint-disable-line react-hooks/exhaustive-deps

//   useEffect(() => {
//     scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
//   }, [messages]);

//   // Back button - embedded mode-la onBack prop call pannurom (Dashboard
//   // state reset pannum), route mode-la browser history back pogum.
//   const handleBack = () => {
//     if (onBack) onBack();
//     else navigate(-1);
//   };

//   const docName = doc?.originalName || doc?.name || "Document";
//   const pageCount = doc?.pageCount || doc?.pages || 1;
//   const isReady = (doc?.status || doc?.pdfStatus) === "ready";
//   const pdfUrl = doc?.fileName ? `${API_BASE}/uploads/${doc.fileName}` : null;

//   const askQuestion = async (question) => {
//     if (!question.trim() || sending || !documentId) return;

//     setMessages((prev) => [...prev, { role: "user", text: question }]);
//     setInput("");
//     setSending(true);

//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/chat/${documentId}`,
//         { question },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Now Would not get Answer, try again .";
//       setMessages((prev) => [...prev, { role: "ai", text: msg, isError: true }]);
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="h-screen w-full flex flex-col bg-paper-dim">
//       <header className="flex items-center justify-between px-5 py-3.5 bg-paper border-b border-ink/8 shrink-0">
//         <div className="flex items-center gap-3 min-w-0">
//           <button
//             onClick={handleBack}
//             className="w-9 h-9 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5 hover:text-ink transition-colors shrink-0"
//             aria-label="Back"
//           >
//             <ArrowLeft className="w-4.5 h-4.5" />
//           </button>
//           <div className="min-w-0">
//             <h1 className="font-display text-base text-ink truncate">Chat with PDF</h1>
//             <p className="text-xs text-slate-text truncate">{docName}</p>
//           </div>
//         </div>

//         {pdfUrl && (
//           <a
//             href={pdfUrl}
//             download={docName}
//             className="flex items-center gap-1.5 bg-ink text-paper px-4 py-2 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors shrink-0"
//           >
//             <Download className="w-4 h-4" />
//             Download
//           </a>
//         )}
//       </header>

//       <div className="flex-1 flex min-h-0">
//         <div className="w-1/2 border-r border-ink/8 flex flex-col min-w-0">
//           <div className="flex-1 overflow-auto flex items-center justify-center p-6">
//             {pdfUrl ? (
//               <iframe
//                 title="pdf-preview"
//                 src={pdfUrl}
//                 className="bg-paper shadow-card rounded-lg"
//                 style={{ width: `${zoom}%`, height: "100%", border: "none" }}
//               />
//             ) : (
//               <div className="text-center text-sm text-slate-text max-w-xs">
//                 {docLoading
//                   ? "Document load aagudhu..."
//                   : "PDF preview innum available illa. Backend-la file serve panra static route venum (/uploads)."}
//               </div>
//             )}
//           </div>

//           {pdfUrl && (
//             <div className="flex items-center justify-center gap-3 py-2.5 border-t border-ink/8 bg-paper">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text">
//                 {page} / {pageCount}
//               </span>
//               <button
//                 onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//               <span className="w-px h-4 bg-ink/10 mx-1" />
//               <button
//                 onClick={() => setZoom((z) => Math.max(50, z - 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomOut className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text w-9 text-center">{zoom}%</span>
//               <button
//                 onClick={() => setZoom((z) => Math.min(200, z + 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomIn className="w-4 h-4" />
//               </button>
//             </div>
//           )}
//         </div>

//         <div className="w-1/2 flex flex-col min-w-0">
//           <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
//             {!isReady && !docLoading && (
//               <div className="bg-highlighter/15 border border-highlighter/30 text-ink/80 text-xs rounded-xl px-4 py-3 flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
//                 Document not  process .Please try again
//               </div>
//             )}

//             {messages.length === 0 && (
//               <div className="bg-paper border border-ink/8 rounded-2xl p-4 shadow-card">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Sparkles className="w-4 h-4 text-highlighter-dark" />
//                   <span className="text-sm font-medium text-ink">Suggested questions</span>
//                 </div>
//                 <div className="space-y-2">
//                   {SUGGESTED_QUESTIONS.map((q) => (
//                     <button
//                       key={q}
//                       onClick={() => askQuestion(q)}
//                       disabled={!isReady || sending}
//                       className="w-full flex items-center justify-between gap-2 text-left text-sm text-ink/80 bg-paper-dim hover:bg-ink/5 disabled:opacity-40 rounded-xl px-3.5 py-2.5 transition-colors"
//                     >
//                       {q}
//                       <Send className="w-3.5 h-3.5 shrink-0 text-slate-text" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {messages.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] text-sm px-4 py-2.5 rounded-2xl leading-relaxed ${
//                   m.role === "user"
//                     ? "ml-auto bg-ink text-paper rounded-br-md"
//                     : m.isError
//                     ? "bg-red-50 text-red-600 rounded-bl-md"
//                     : "bg-paper border border-ink/8 text-ink rounded-bl-md shadow-card"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}

//             {sending && (
//               <div className="bg-paper border border-ink/8 text-slate-text text-sm px-4 py-2.5 rounded-2xl rounded-bl-md w-fit flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                 Answer generate Now...
//               </div>
//             )}
//           </div>

//           <div className="p-4 border-t border-ink/8 bg-paper flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && askQuestion(input)}
//               disabled={!isReady}
//               placeholder={isReady ? "Hey! Ask me anything about your PDF." : "Document ready aana wait pannunga..."}
//               className="flex-1 bg-paper-dim rounded-xl px-4 py-3 text-sm text-ink placeholder:text-slate-text/60 outline-none disabled:opacity-50"
//             />
//             <button
//               onClick={() => askQuestion(input)}
//               disabled={!isReady || sending}
//               className="w-11 h-11 shrink-0 rounded-xl bg-ink text-highlighter flex items-center justify-center hover:bg-ink-light disabled:opacity-40 transition-colors"
//             >
//               <Send className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   ArrowLeft,
//   Download,
//   Sparkles,
//   Send,
//   ChevronLeft,
//   ChevronRight,
//   ZoomIn,
//   ZoomOut,
//   Loader2,
// } from "lucide-react";

// const API_BASE = "http://localhost:8000";

// const SUGGESTED_QUESTIONS = [
//   "Give me a short summary of this document.",
//   "What are the key points mentioned here?",
//   "List any numbers, dates or amounts in this document.",
// ];

// export default function PDFChatPage({ document: docProp, onBack }) {
//   const params = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Embedded mode-la docProp irukkum. Route mode-la location.state
//   // or params.documentId use pannurom.
//   const documentId = docProp?._id || docProp?.id || params.documentId;

//   const [doc, setDoc] = useState(docProp || location.state?.document || null);
//   const [docLoading, setDocLoading] = useState(!doc);

//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [sending, setSending] = useState(false);
//   const [zoom, setZoom] = useState(100);
//   const [page, setPage] = useState(1);

//   const scrollRef = useRef(null);
//   const token = localStorage.getItem("usertoken");

//   useEffect(() => {
//     if (docProp) {
//       setDoc(docProp);
//       setDocLoading(false);
//     }
//   }, [docProp]);

//   useEffect(() => {
//     if (doc || !documentId) {
//       setDocLoading(false);
//       return;
//     }
//     (async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/api/chat`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const found = res.data.documents?.find(
//           (d) => d._id === documentId || d.id === documentId
//         );
//         setDoc(found || null);
//       } catch (err) {
//         console.log("document fetch error", err);
//       } finally {
//         setDocLoading(false);
//       }
//     })();
//   }, [documentId]); // eslint-disable-line react-hooks/exhaustive-deps

//   useEffect(() => {
//     scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
//   }, [messages]);

//   // Back button - embedded mode-la onBack prop call pannurom (Dashboard
//   // state reset pannum), route mode-la browser history back pogum.
//   const handleBack = () => {
//     if (onBack) onBack();
//     else navigate(-1);
//   };

//   const docName = doc?.originalName || doc?.name || "Document";
//   const pageCount = doc?.pageCount || doc?.pages || 1;
//   const isReady = (doc?.status || doc?.pdfStatus) === "ready";
//   const pdfUrl = doc?.fileName ? `${API_BASE}/uploads/${doc.fileName}` : null;

//   const askQuestion = async (question) => {
//     if (!question.trim() || sending || !documentId) return;

//     setMessages((prev) => [...prev, { role: "user", text: question }]);
//     setInput("");
//     setSending(true);

//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/chat/${documentId}`,
//         { question },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Would not get the response, try again pannunga.";
//       setMessages((prev) => [...prev, { role: "ai", text: msg, isError: true }]);
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="h-screen w-full flex flex-col bg-paper-dim">
//       <header className="flex items-center justify-between px-5 py-3.5 bg-paper border-b border-ink/8 shrink-0">
//         <div className="flex items-center gap-3 min-w-0">
//           <button
//             onClick={handleBack}
//             className="w-9 h-9 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5 hover:text-ink transition-colors shrink-0"
//             aria-label="Back"
//           >
//             <ArrowLeft className="w-4.5 h-4.5" />
//           </button>
//           <div className="min-w-0">
//             <h1 className="font-display text-base text-ink truncate">Chat with PDF</h1>
//             <p className="text-xs text-slate-text truncate">{docName}</p>
//           </div>
//         </div>

//         {pdfUrl && (
//           <a
//             href={pdfUrl}
//             download={docName}
//             className="flex items-center gap-1.5 bg-ink text-paper px-4 py-2 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors shrink-0"
//           >
//             <Download className="w-4 h-4" />
//             Download
//           </a>
//         )}
//       </header>

//       <div className="flex-1 flex min-h-0">
//         <div className="w-1/2 border-r border-ink/8 flex flex-col min-w-0">
//           <div className="flex-1 overflow-auto flex items-center justify-center p-6">
//             {pdfUrl ? (
//               <iframe
//                 title="pdf-preview"
//                 src={pdfUrl}
//                 className="bg-paper shadow-card rounded-lg"
//                 style={{ width: `${zoom}%`, height: "100%", border: "none" }}
//               />
//             ) : (
//               <div className="text-center text-sm text-slate-text max-w-xs">
//                 {docLoading
//                   ? "Document load aagudhu..."
//                   : "PDF preview innum available illa. Backend-la file serve panra static route venum (/uploads)."}
//               </div>
//             )}
//           </div>

//           {pdfUrl && (
//             <div className="flex items-center justify-center gap-3 py-2.5 border-t border-ink/8 bg-paper">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text">
//                 {page} / {pageCount}
//               </span>
//               <button
//                 onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//               <span className="w-px h-4 bg-ink/10 mx-1" />
//               <button
//                 onClick={() => setZoom((z) => Math.max(50, z - 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomOut className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text w-9 text-center">{zoom}%</span>
//               <button
//                 onClick={() => setZoom((z) => Math.min(200, z + 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomIn className="w-4 h-4" />
//               </button>
//             </div>
//           )}
//         </div>

//         <div className="w-1/2 flex flex-col min-w-0">
//           <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
//             {!isReady && !docLoading && (
//               <div className="bg-highlighter/15 border border-highlighter/30 text-ink/80 text-xs rounded-xl px-4 py-3 flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
//                 Document innum process aagudhu. Ready aana udane kelvi kekkalam.
//               </div>
//             )}

//             {messages.length === 0 && (
//               <div className="bg-paper border border-ink/8 rounded-2xl p-4 shadow-card">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Sparkles className="w-4 h-4 text-highlighter-dark" />
//                   <span className="text-sm font-medium text-ink">Suggested questions</span>
//                 </div>
//                 <div className="space-y-2">
//                   {SUGGESTED_QUESTIONS.map((q) => (
//                     <button
//                       key={q}
//                       onClick={() => askQuestion(q)}
//                       disabled={!isReady || sending}
//                       className="w-full flex items-center justify-between gap-2 text-left text-sm text-ink/80 bg-paper-dim hover:bg-ink/5 disabled:opacity-40 rounded-xl px-3.5 py-2.5 transition-colors"
//                     >
//                       {q}
//                       <Send className="w-3.5 h-3.5 shrink-0 text-slate-text" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {messages.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] text-sm px-4 py-2.5 rounded-2xl leading-relaxed ${
//                   m.role === "user"
//                     ? "ml-auto bg-ink text-paper rounded-br-md"
//                     : m.isError
//                     ? "bg-red-50 text-red-600 rounded-bl-md"
//                     : "bg-paper border border-ink/8 text-ink rounded-bl-md shadow-card"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}

//             {sending && (
//               <div className="bg-paper border border-ink/8 text-slate-text text-sm px-4 py-2.5 rounded-2xl rounded-bl-md w-fit flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                 Answer generate Now...
//               </div>
//             )}
//           </div>

//           <div className="p-4 border-t border-ink/8 bg-paper flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && askQuestion(input)}
//               disabled={!isReady}
//               placeholder={isReady ? "Hey! Ask me anything about your PDF." : "Document ready aana wait pannunga..."}
//               className="flex-1 bg-paper-dim rounded-xl px-4 py-3 text-sm text-ink placeholder:text-slate-text/60 outline-none disabled:opacity-50"
//             />
//             <button
//               onClick={() => askQuestion(input)}
//               disabled={!isReady || sending}
//               className="w-11 h-11 shrink-0 rounded-xl bg-ink text-highlighter flex items-center justify-center hover:bg-ink-light disabled:opacity-40 transition-colors"
//             >
//               <Send className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   ArrowLeft,
//   Download,
//   Sparkles,
//   Send,
//   ChevronLeft,
//   ChevronRight,
//   ZoomIn,
//   ZoomOut,
//   Loader2,
// } from "lucide-react";

// const API_BASE = "http://localhost:8000";

// const SUGGESTED_QUESTIONS = [
//   "Give me a short summary of this document.",
//   "What are the key points mentioned here?",
//   "List any numbers, dates or amounts in this document.",
// ];

// export default function PDFChatPage() {
//   const { documentId } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Document data navigate() state-la vandhurundha use pannurom,
//   // illana list API-la irundhu find pannurom (page refresh case).
//   const [doc, setDoc] = useState(location.state?.document || null);
//   const [docLoading, setDocLoading] = useState(!location.state?.document);

//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [sending, setSending] = useState(false);
//   const [zoom, setZoom] = useState(100);
//   const [page, setPage] = useState(1);

//   const scrollRef = useRef(null);
//   const token = localStorage.getItem("usertoken");

//   useEffect(() => {
//     if (doc) return;
//     (async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/api/pdf/documents`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const found = res.data.documents?.find(
//           (d) => d._id === documentId || d.id === documentId
//         );
//         setDoc(found || null);
//       } catch (err) {
//         console.log("document fetch error", err);
//       } finally {
//         setDocLoading(false);
//       }
//     })();
//   }, [documentId]); // eslint-disable-line react-hooks/exhaustive-deps

//   useEffect(() => {
//     scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
//   }, [messages]);

//   const docName = doc?.originalName || doc?.name || "Document";
//   const pageCount = doc?.pageCount || doc?.pages || 1;
//   const isReady = (doc?.status || doc?.pdfStatus) === "ready";

//   // filePath backend-la irukku aana adha directly serve panna oru
//   // static route venum. Adhu setup pannirundha inga URL build pannalam:
//   const pdfUrl = doc?.fileName ? `${API_BASE}/uploads/${doc.fileName}` : null;

//   const askQuestion = async (question) => {
//     if (!question.trim() || sending) return;

//     setMessages((prev) => [...prev, { role: "user", text: question }]);
//     setInput("");
//     setSending(true);

//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/chat/${documentId}`,
//         { question },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Answer would not get, try again.";
//       setMessages((prev) => [...prev, { role: "ai", text: msg, isError: true }]);
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="h-screen w-full flex flex-col bg-paper-dim">
//       {/* Top bar */}
//       <header className="flex items-center justify-between px-5 py-3.5 bg-paper border-b border-ink/8 shrink-0">
//         <div className="flex items-center gap-3 min-w-0">
//           <button
//             onClick={() => navigate(-1)}
//             className="w-9 h-9 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5 hover:text-ink transition-colors shrink-0"
//             aria-label="Back"
//           >
//             <ArrowLeft className="w-4.5 h-4.5" />
//           </button>
//           <div className="min-w-0">
//             <h1 className="font-display text-base text-ink truncate">Chat with PDF</h1>
//             <p className="text-xs text-slate-text truncate">{docName}</p>
//           </div>
//         </div>

//         {pdfUrl && (
//           <a
//             href={pdfUrl}
//             download={docName}
//             className="flex items-center gap-1.5 bg-ink text-paper px-4 py-2 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors shrink-0"
//           >
//             <Download className="w-4 h-4" />
//             Download
//           </a>
//         )}
//       </header>

//       {/* Split body */}
//       <div className="flex-1 flex min-h-0">
//         {/* Left - PDF preview */}
//         <div className="w-1/2 border-r border-ink/8 flex flex-col min-w-0">
//           <div className="flex-1 overflow-auto flex items-center justify-center p-6">
//             {pdfUrl ? (
//               <iframe
//                 title="pdf-preview"
//                 src={pdfUrl}
//                 className="bg-paper shadow-card rounded-lg"
//                 style={{ width: `${zoom}%`, height: "100%", border: "none" }}
//               />
//             ) : (
//               <div className="text-center text-sm text-slate-text max-w-xs">
//                 {docLoading
//                   ? "Document load aagudhu..."
//                   : "PDF preview innum available illa. Backend-la file serve panra static route venum (/uploads)."}
//               </div>
//             )}
//           </div>

//           {pdfUrl && (
//             <div className="flex items-center justify-center gap-3 py-2.5 border-t border-ink/8 bg-paper">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text">
//                 {page} / {pageCount}
//               </span>
//               <button
//                 onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//               <span className="w-px h-4 bg-ink/10 mx-1" />
//               <button
//                 onClick={() => setZoom((z) => Math.max(50, z - 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomOut className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-mono text-slate-text w-9 text-center">{zoom}%</span>
//               <button
//                 onClick={() => setZoom((z) => Math.min(200, z + 10))}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/60 hover:bg-ink/5"
//               >
//                 <ZoomIn className="w-4 h-4" />
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Right - Chat panel */}
//         <div className="w-1/2 flex flex-col min-w-0">
//           <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
//             {!isReady && !docLoading && (
//               <div className="bg-highlighter/15 border border-highlighter/30 text-ink/80 text-xs rounded-xl px-4 py-3 flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
//                 Document innum process aagudhu. Ready aana udane kelvi kekkalam.
//               </div>
//             )}

//             {messages.length === 0 && (
//               <div className="bg-paper border border-ink/8 rounded-2xl p-4 shadow-card">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Sparkles className="w-4 h-4 text-highlighter-dark" />
//                   <span className="text-sm font-medium text-ink">Suggested questions</span>
//                 </div>
//                 <div className="space-y-2">
//                   {SUGGESTED_QUESTIONS.map((q) => (
//                     <button
//                       key={q}
//                       onClick={() => askQuestion(q)}
//                       disabled={!isReady || sending}
//                       className="w-full flex items-center justify-between gap-2 text-left text-sm text-ink/80 bg-paper-dim hover:bg-ink/5 disabled:opacity-40 rounded-xl px-3.5 py-2.5 transition-colors"
//                     >
//                       {q}
//                       <Send className="w-3.5 h-3.5 shrink-0 text-slate-text" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {messages.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] text-sm px-4 py-2.5 rounded-2xl leading-relaxed ${
//                   m.role === "user"
//                     ? "ml-auto bg-ink text-paper rounded-br-md"
//                     : m.isError
//                     ? "bg-red-50 text-red-600 rounded-bl-md"
//                     : "bg-paper border border-ink/8 text-ink rounded-bl-md shadow-card"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}

//             {sending && (
//               <div className="bg-paper border border-ink/8 text-slate-text text-sm px-4 py-2.5 rounded-2xl rounded-bl-md w-fit flex items-center gap-2">
//                 <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                 Answer generate aagudhu...
//               </div>
//             )}
//           </div>

//           <div className="p-4 border-t border-ink/8 bg-paper flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && askQuestion(input)}
//               disabled={!isReady}
//               placeholder={isReady ? "Hey! Ask me anything about your PDF." : "Document ready aana wait pannunga..."}
//               className="flex-1 bg-paper-dim rounded-xl px-4 py-3 text-sm text-ink placeholder:text-slate-text/60 outline-none disabled:opacity-50"
//             />
//             <button
//               onClick={() => askQuestion(input)}
//               disabled={!isReady || sending}
//               className="w-11 h-11 shrink-0 rounded-xl bg-ink text-highlighter flex items-center justify-center hover:bg-ink-light disabled:opacity-40 transition-colors"
//             >
//               <Send className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
