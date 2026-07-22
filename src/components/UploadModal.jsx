import React, { useState, useRef, useEffect } from "react";
import { X, UploadCloud, FileText, Check } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const STAGES = [
  "uploaded",
  "parsing",
  "ocrcheck",
  "chunking",
  "embedding",
  "ready",
  "failed",
];
const READY_INDEX = STAGES.indexOf("ready");
const FAILED_INDEX = STAGES.indexOf("failed");
const ANIMATE_UPTO_INDEX = 4; // "embedding" varaikkum mattum animate pannurom, apparam response-ku wait

export default function UploadModal({ onClose }) {
  const navigate = useNavigate();

  const [fileName, setFileName] = useState(null);
  const [stageIndex, setStageIndex] = useState(0);
  const [documentData, setDocumentData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const inputRef = useRef(null);
  const intervalRef = useRef(null);
  const API_URL = "http://localhost:8000/api/pdf/upload";

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const startFakeAnimation = () => {
    setStageIndex(0);
    let i = 0;
    intervalRef.current = setInterval(() => {
      i += 1;
      if (i >= ANIMATE_UPTO_INDEX) {
        clearInterval(intervalRef.current);
        setStageIndex(ANIMATE_UPTO_INDEX);
        return;
      }
      setStageIndex(i);
    }, 550);
  };

  const handleFile = async (file) => {
    // if (!file) return;

    // if (file.type !== "application/pdf" || "application/jpg") {
    //   alert("Upload PDF only.");
    //   return;
    // }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Upload only PDF, JPG, JPEG, or PNG files.");
      return;
    } 

    setFileName(file.name);
    setFailed(false);
    startFakeAnimation();

    try {
      const formData = new FormData();
      formData.append("pdf", file);
      const token = localStorage.getItem("usertoken");

      const uploadRes = await axios.post(API_URL, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      clearInterval(intervalRef.current);
      console.log(uploadRes.data);

      const doc = uploadRes.data.document;
      setDocumentData(doc);
      setStageIndex(READY_INDEX);
    } catch (error) {
      clearInterval(intervalRef.current);
      console.log(error);
      const msg =
        error.response?.data?.message ||
        "Now Would not Upload ,Please try again.";
      setErrorMsg(msg);
      setFailed(true);
      setStageIndex(FAILED_INDEX);
      toast(msg);
    }
  };

  // "Chat with this PDF" click pannina - split-screen chat page-ku
  // navigate pannurom (image format). documentData-ah navigate state-la
  // anuppurom, PDFChatPage-la extra API call venaam.
  const handleGoToChat = () => {
    onClose();
    if (documentData) {
      const id = documentData._id || documentData.id;
      navigate(`/chat/${id}`, { state: { document: documentData } });
    }
  };

  const isDone = stageIndex === READY_INDEX || stageIndex === FAILED_INDEX;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4">
      <ToastContainer />
      <div className="w-full max-w-lg bg-paper rounded-2xl shadow-card p-6 animate-popIn">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl text-ink">Upload a PDF</h3>
          <button onClick={onClose} className="text-slate-text hover:text-ink">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!fileName ? (
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFile(e.dataTransfer.files[0]);
            }}
            className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/15 rounded-xl py-12 cursor-pointer hover:border-pine transition-colors"
          >
            <UploadCloud className="w-8 h-8 text-slate-text" />
            <p className="text-sm text-ink font-medium">
              Upload your PDF here
            </p>
            <p className="text-xs text-slate-text">or click to browse</p>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </label>
        ) : (
          <div>
            <div className="flex items-center gap-2.5 bg-paper-dim rounded-xl px-4 py-3 mb-5">
              <FileText className="w-4 h-4 text-ink/70 shrink-0" />
              <span className="text-sm text-ink truncate">{fileName}</span>
            </div>

            <div className="space-y-3">
              {STAGES.map((stage, idx) => {
                if (stage === "failed" && !failed) return null;
                if (stage === "ready" && failed) return null;

                const done = idx < stageIndex;
                const active = idx === stageIndex;
                return (
                  <div key={stage} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono transition-colors ${
                        stage === "failed" && active
                          ? "bg-red-500 text-paper"
                          : done
                            ? "bg-pine text-paper"
                            : active
                              ? "bg-highlighter text-ink"
                              : "bg-ink/8 text-slate-text"
                      }`}
                    >
                      {done ? <Check className="w-3 h-3" /> : idx + 1}
                    </div>
                    <span
                      className={`text-sm capitalize ${
                        done || active
                          ? "text-ink font-medium"
                          : "text-slate-text"
                      }`}
                    >
                      {stage}
                    </span>
                    {active && !isDone && (
                      <span className="ml-auto flex gap-1">
                        <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {failed && <p className="text-xs text-red-600 mt-3">{errorMsg}</p>}

            {stageIndex === READY_INDEX && (
              <button
                onClick={handleGoToChat}
                className="w-full mt-6 bg-ink text-paper py-3 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors"
              >
                Chat with this PDF
              </button>
            )}

            {stageIndex === FAILED_INDEX && (
              <button
                onClick={onClose}
                className="w-full mt-6 bg-ink/10 text-ink py-3 rounded-xl text-sm font-medium hover:bg-ink/15 transition-colors"
              >
                Close
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// import React, { useState, useRef, useEffect } from "react";
// import { X, UploadCloud, FileText, Check } from "lucide-react";
// import axios from "axios"
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// // STAGES - backend ippo FULL pipeline complete pannitu ORE ONNU response
// // anuppurathunala, request wait aagum pothu indha stages-ah animate
// // pannurom (visual feedback-ku). Response vandhadhum "Ready" or
// // "failed"-ku nerama jump pannuvom.
// const STAGES = ["uploaded", "parsing", "ocrcheck", "Chunking", "embedding", "ready", "failed"];
// const READY_INDEX = STAGES.indexOf("ready");
// const FAILED_INDEX = STAGES.indexOf("failed");
// const ANIMATE_UPTO_INDEX = 4;

// export default function UploadModal({ onClose }) {
//   const navigate = useNavigate();

//   const [fileName, setFileName] = useState(null);
//   const [stageIndex, setStageIndex] = useState(0);
//   const [documentData, setDocumentData] = useState(null);
//   const [failed, setFailed] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const inputRef = useRef(null);
//   const intervalRef = useRef(null);
//   const API_URL = "http://localhost:8000/api/pdf/upload";

//   useEffect(() => {
//     return () => clearInterval(intervalRef.current);
//   }, []);

//   const startFakeAnimation = () => {
//     setStageIndex(0);
//     let i = 0;
//     intervalRef.current = setInterval(() => {
//       i += 1;
//       if (i >= ANIMATE_UPTO_INDEX) {

//         clearInterval(intervalRef.current);
//         setStageIndex(ANIMATE_UPTO_INDEX);
//         return;
//       }
//       setStageIndex(i);
//     }, 550);
//   };

//   const handleFile = async (file) => {
//     if (!file) return;

//     if (file.type !== "application/pdf") {
//       alert("Upload PDF only.");
//       return;
//     }

//     setFileName(file.name);
//     setFailed(false);
//     startFakeAnimation();

//     try {
//       const formData = new FormData();
//       formData.append("pdf", file);
//       const token = localStorage.getItem("usertoken");

//       const uploadRes = await axios.post(API_URL, formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       clearInterval(intervalRef.current);
//       console.log(uploadRes.data);

//       const doc = uploadRes.data.document;
//       setDocumentData(doc);
//       setStageIndex(READY_INDEX);
//     } catch (error) {
//       clearInterval(intervalRef.current);
//       console.log(error);
//       const msg = error.response?.data?.message || "Upload panna mudiyala.";
//       setErrorMsg(msg);
//       setFailed(true);
//       setStageIndex(FAILED_INDEX);
//       toast(msg);
//     }
//   };

//   // "Chat with this PDF" click pannina - split-screen chat page-ku
//   // navigate pannurom (image format). documentData-ah navigate state-la
//   // anuppurom, PDFChatPage-la extra API call venaam.
//   const handleGoToChat = () => {
//     onClose();
//     if (documentData) {
//       const id = documentData._id || documentData.id;
//       navigate(`/chat/${id}`, { state: { document: documentData } });
//     }
//   };

//   const isDone = stageIndex === READY_INDEX || stageIndex === FAILED_INDEX;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4">
//       <ToastContainer />
//       <div className="w-full max-w-lg bg-paper rounded-2xl shadow-card p-6 animate-popIn">
//         <div className="flex items-center justify-between mb-5">
//           <h3 className="font-display text-xl text-ink">Upload a PDF</h3>
//           <button onClick={onClose} className="text-slate-text hover:text-ink">
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {!fileName ? (
//           <label
//             onDragOver={(e) => e.preventDefault()}
//             onDrop={(e) => {
//               e.preventDefault();
//               handleFile(e.dataTransfer.files[0]);
//             }}
//             className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/15 rounded-xl py-12 cursor-pointer hover:border-pine transition-colors"
//           >
//             <UploadCloud className="w-8 h-8 text-slate-text" />
//             <p className="text-sm text-ink font-medium">Drag & drop your PDF here</p>
//             <p className="text-xs text-slate-text">or click to browse</p>
//             <input
//               ref={inputRef}
//               type="file"
//               accept="application/pdf"
//               className="hidden"
//               onChange={(e) => handleFile(e.target.files[0])}
//             />
//           </label>
//         ) : (
//           <div>
//             <div className="flex items-center gap-2.5 bg-paper-dim rounded-xl px-4 py-3 mb-5">
//               <FileText className="w-4 h-4 text-ink/70 shrink-0" />
//               <span className="text-sm text-ink truncate">{fileName}</span>
//             </div>

//             <div className="space-y-3">
//               {STAGES.map((stage, idx) => {
//                 if (stage === "failed" && !failed) return null;
//                 if (stage === "Ready" && failed) return null;

//                 const done = idx < stageIndex;
//                 const active = idx === stageIndex;
//                 return (
//                   <div key={stage} className="flex items-center gap-3">
//                     <div
//                       className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono transition-colors ${
//                         stage === "failed" && active
//                           ? "bg-red-500 text-paper"
//                           : done
//                           ? "bg-pine text-paper"
//                           : active
//                           ? "bg-highlighter text-ink"
//                           : "bg-ink/8 text-slate-text"
//                       }`}
//                     >
//                       {done ? <Check className="w-3 h-3" /> : idx + 1}
//                     </div>
//                     <span
//                       className={`text-sm ${
//                         done || active ? "text-ink font-medium" : "text-slate-text"
//                       }`}
//                     >
//                       {stage}
//                     </span>
//                     {active && !isDone && (
//                       <span className="ml-auto flex gap-1">
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.3s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.15s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce" />
//                       </span>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {failed && (
//               <p className="text-xs text-red-600 mt-3">{errorMsg}</p>
//             )}

//             {stageIndex === READY_INDEX && (
//               <button
//                 onClick={handleGoToChat}
//                 className="w-full mt-6 bg-ink text-paper py-3 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors"
//               >
//                 Chat with this PDF
//               </button>
//             )}

//             {stageIndex === FAILED_INDEX && (
//               <button
//                 onClick={onClose}
//                 className="w-full mt-6 bg-ink/10 text-ink py-3 rounded-xl text-sm font-medium hover:bg-ink/15 transition-colors"
//               >
//                 Close
//               </button>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useRef } from "react";
// import { X, UploadCloud, FileText, Check } from "lucide-react";
// import axios from "axios"
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// // UI mattum - real upload backend-ku pogala. Pipeline stages-ah
// // visual-a simulate pannurom (unga request padi "explain" panna).
// const STAGES = ["uploaded", "parsing", "ocrcheck", "Chunking", "embedding", "Ready", "failed"];

// export default function UploadModal({ onClose }) {
//   const navigate = useNavigate();

//   const [fileName, setFileName] = useState(null);
//   const [stageIndex, setStageIndex] = useState(0);
//   const [documentData, setDocumentData] = useState(null); // upload success-la vara document object
//   console.log("stageIndex", stageIndex)

//   const [loading, setLoading] = useState(false);

//   const inputRef = useRef(null);
//   const API_URL="http://localhost:8000/api/pdf/upload";

//   const runFakePipeline = (name) => {
//     setFileName(name);
//     setStageIndex(0);
//     let i = 0;
//     const interval = setInterval(() => {
//       i += 1;
//       setStageIndex(i);
//       if (i >= STAGES.length - 1) clearInterval(interval);
//     }, 650);
//   };
//   const handleFile = async(file)=>{
//     if(!file) return;

//     if(file.type!=="application/pdf"){
//       alert("Upload PDF only.");
//       return;
//     }

//     setFileName(file.name);
//     setLoading(true);
//    // setStageIndex(0);

//     try{
//       const formData=new FormData();
//       formData.append("pdf",file);
//        const token=localStorage.getItem("usertoken");
//        const Uploadfileres=await axios.post(API_URL,formData,
//         {
//           headers:{
//             Authorization:`Bearer ${token}`
//           }
//         }
//       );
//       console.log(Uploadfileres.data);

//       if(Uploadfileres.data.document){
//         setDocumentData(Uploadfileres.data.document);

//         if(Uploadfileres?.data.document?.pdfStatus == "parsing"){
//            setStageIndex(1);
//         }
//         else if(Uploadfileres.data.document.pdfStatus == "ocrcheck"){
//             setStageIndex(2);
//         }
//         else if(Uploadfileres.data.document.pdfStatus == "chunking"){
//             setStageIndex(3);
//         }
//        else if(Uploadfileres.data.document.pdfStatus == "embedding"){
//             setStageIndex(4);
//         }

//       }

//     }
//     catch(error){
//        console.log(error);
//        toast(error.response?.data?.message);
//     }
//     finally{
//       setLoading(false);
//     }

// }

//   // "Done" click pannina - image format split-screen chat page-ku
//   // navigate pannurom (reference image 2 mari). documentData-ah
//   // navigate state-la anuppurom, PDFChatPage-la extra API call venaam.
//   const handleGoToChat = () => {
//     onClose();
//     if (documentData) {
//       const id = documentData._id || documentData.id;
//       navigate(`/chat/${id}`, { state: { document: documentData } });
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4">
//     <ToastContainer />
//       <div className="w-full max-w-lg bg-paper rounded-2xl shadow-card p-6 animate-popIn">
//         <div className="flex items-center justify-between mb-5">
//           <h3 className="font-display text-xl text-ink">Upload a PDF</h3>
//           <button onClick={onClose} className="text-slate-text hover:text-ink">
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {!fileName ? (
//           <label
//             onDragOver={(e) => e.preventDefault()}
//             onDrop={(e) => {
//               e.preventDefault();
//               handleFile(e.dataTransfer.files[0]);
//             }}
//             className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/15 rounded-xl py-12 cursor-pointer hover:border-pine transition-colors"
//           >
//             <UploadCloud className="w-8 h-8 text-slate-text" />
//             <p className="text-sm text-ink font-medium">Drag & drop your PDF here</p>
//             <p className="text-xs text-slate-text">or click to browse</p>
//             <input
//               ref={inputRef}
//               type="file"
//               accept="application/pdf"
//               className="hidden"
//               onChange={(e) => handleFile(e.target.files[0])}
//             />
//           </label>
//         ) : (
//           <div>
//             <div className="flex items-center gap-2.5 bg-paper-dim rounded-xl px-4 py-3 mb-5">
//               <FileText className="w-4 h-4 text-ink/70 shrink-0" />
//               <span className="text-sm text-ink truncate">{fileName}</span>
//             </div>

//             <div className="space-y-3">
//               {STAGES.map((stage, idx) => {
//                 const done = idx < stageIndex;
//                 const active = idx === stageIndex;
//                 return (
//                   <div key={stage} className="flex items-center gap-3">
//                     <div
//                       className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono transition-colors ${
//                         done
//                           ? "bg-pine text-paper"
//                           : active
//                           ? "bg-highlighter text-ink"
//                           : "bg-ink/8 text-slate-text"
//                       }`}
//                     >
//                       {done ? <Check className="w-3 h-3" /> : idx + 1}
//                     </div>
//                     <span
//                       className={`text-sm ${
//                         done || active ? "text-ink font-medium" : "text-slate-text"
//                       }`}
//                     >
//                       {stage}
//                     </span>
//                     {active && stage !== "Ready" && (
//                       <span className="ml-auto flex gap-1">
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.3s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.15s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce" />
//                       </span>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {stageIndex >= STAGES.length - 1 && (
//               <button
//                 onClick={handleGoToChat}
//                 className="w-full mt-6 bg-ink text-paper py-3 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors"
//               >
//                 Chat with this PDF
//               </button>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useRef } from "react";
// import { X, UploadCloud, FileText, Check } from "lucide-react";
// import axios from "axios"
// import { toast, ToastContainer } from "react-toastify";
// // UI mattum - real upload backend-ku pogala. Pipeline stages-ah
// // visual-a simulate pannurom (unga request padi "explain" panna).
// const STAGES = ["uploaded", "parsing", "ocrcheck", "Chunking", "embedding", "Ready", "failed"];

// export default function UploadModal({ onClose }) {
//   const [fileName, setFileName] = useState(null);
//   const [stageIndex, setStageIndex] = useState(0);
//   console.log("stageIndex", stageIndex)

//   const [loading, setLoading] = useState(false);

//   const inputRef = useRef(null);
//   const API_URL="http://localhost:8000/api/pdf/upload";

//   const runFakePipeline = (name) => {
//     setFileName(name);
//     setStageIndex(0);
//     let i = 0;
//     const interval = setInterval(() => {
//       i += 1;
//       setStageIndex(i);
//       if (i >= STAGES.length - 1) clearInterval(interval);
//     }, 650);
//   };
//   const handleFile = async(file)=>{
//     if(!file) return;

//     if(file.type!=="application/pdf"){
//       alert("Upload PDF only.");
//       return;
//     }

//     setFileName(file.name);
//     setLoading(true);
//    // setStageIndex(0);

//     try{
//       const formData=new FormData();
//       formData.append("pdf",file);
//        const token=localStorage.getItem("usertoken");
//        const Uploadfileres=await axios.post(API_URL,formData,
//         {
//           headers:{
//             Authorization:`Bearer ${token}`
//           }
//         }
//       );
//       console.log(Uploadfileres.data);

//       if(Uploadfileres.data.document){
//         if(Uploadfileres?.data.document?.pdfStatus == "parsing"){
//            setStageIndex(1);
//         }
//         else if(Uploadfileres.data.document.pdfStatus == "ocrcheck"){
//             setStageIndex(2);
//         }
//         else if(Uploadfileres.data.document.pdfStatus == "chunking"){
//             setStageIndex(3);
//         }
//        else if(Uploadfileres.data.document.pdfStatus == "embedding"){
//             setStageIndex(4);
//         }

//       }

//     }
//     catch(error){
//        console.log(error);
//        toast(error.response?.data?.message);
//     }
//     finally{
//       setLoading(false);
//     }

// }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4">
//     <ToastContainer />
//       <div className="w-full max-w-lg bg-paper rounded-2xl shadow-card p-6 animate-popIn">
//         <div className="flex items-center justify-between mb-5">
//           <h3 className="font-display text-xl text-ink">Upload a PDF</h3>
//           <button onClick={onClose} className="text-slate-text hover:text-ink">
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {!fileName ? (
//           <label
//             onDragOver={(e) => e.preventDefault()}
//             onDrop={(e) => {
//               e.preventDefault();
//               handleFile(e.dataTransfer.files[0]);
//             }}
//             className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/15 rounded-xl py-12 cursor-pointer hover:border-pine transition-colors"
//           >
//             <UploadCloud className="w-8 h-8 text-slate-text" />
//             <p className="text-sm text-ink font-medium">Drag & drop your PDF here</p>
//             <p className="text-xs text-slate-text">or click to browse</p>
//             <input
//               ref={inputRef}
//               type="file"
//               accept="application/pdf"
//               className="hidden"
//               onChange={(e) => handleFile(e.target.files[0])}
//             />
//           </label>
//         ) : (
//           <div>
//             <div className="flex items-center gap-2.5 bg-paper-dim rounded-xl px-4 py-3 mb-5">
//               <FileText className="w-4 h-4 text-ink/70 shrink-0" />
//               <span className="text-sm text-ink truncate">{fileName}</span>
//             </div>

//             <div className="space-y-3">
//               {STAGES.map((stage, idx) => {
//                 const done = idx < stageIndex;
//                 const active = idx === stageIndex;
//                 return (
//                   <div key={stage} className="flex items-center gap-3">
//                     <div
//                       className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono transition-colors ${
//                         done
//                           ? "bg-pine text-paper"
//                           : active
//                           ? "bg-highlighter text-ink"
//                           : "bg-ink/8 text-slate-text"
//                       }`}
//                     >
//                       {done ? <Check className="w-3 h-3" /> : idx + 1}
//                     </div>
//                     <span
//                       className={`text-sm ${
//                         done || active ? "text-ink font-medium" : "text-slate-text"
//                       }`}
//                     >
//                       {stage}
//                     </span>
//                     {active && stage !== "Ready" && (
//                       <span className="ml-auto flex gap-1">
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.3s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce [animation-delay:-0.15s]" />
//                         <span className="w-1 h-1 bg-highlighter-dark rounded-full animate-bounce" />
//                       </span>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {stageIndex >= STAGES.length - 1 && (
//               <button
//                 onClick={onClose}
//                 className="w-full mt-6 bg-ink text-paper py-3 rounded-xl text-sm font-medium hover:bg-ink-light transition-colors"
//               >
//                 Done
//               </button>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
