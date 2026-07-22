import React, { useEffect, useState } from "react";
import { Clock, FileText } from "lucide-react";
import { makeApiRequest } from "../config/AxiosService";

export default function ChatHistoryPanel() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const chatHistoryData = async () => {
    try {
      const params = {
        url: "api/chat/chat-history",
        method: "GET",
      };

      const response = await makeApiRequest(params);

      console.log("response", response);

      // API response -> data.history
      setHistory(response.history);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chatHistoryData();
  }, []);

  return (
    <div className="bg-paper border border-ink/10 rounded-2xl p-6 m-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-slate-500" />
        <h2 className="text-xl font-bold text-gray-800">
          Chat History Activity
        </h2>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : history.length === 0 ? (
        <p className="text-center text-gray-500">No Chat History Found</p>
      ) : (
        // 👇 3-column grid layout. Screen size sarinnu (responsive) 
        // konjam column count adjust aagum, so mobile la crash aagathu.
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <div
              key={item._id}
              className="border rounded-xl bg-white shadow-sm p-5 flex flex-col"
            >
              {/* Document Name */}
              <div className="bg-gray-100 border rounded-lg p-3 mb-4 flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600 shrink-0" />

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Document Name</p>
                  <h3 className="text-sm font-bold text-gray-900 truncate">
                    {item.document?.originalName}
                  </h3>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>{new Date(item.createdAt).toLocaleString()}</span>
              </div>

              {/* Question */}
              <div className="mb-4">
                <h4 className="font-bold text-gray-800 text-sm mb-1.5">
                  Question
                </h4>
                <p className="text-gray-700 text-sm line-clamp-2">
                  {item.question}
                </p>
              </div>

              {/* Answer */}
              <div className="mt-auto">
                <h4 className="font-bold text-gray-800 text-sm mb-1.5">
                  Answer
                </h4>
                <p className="text-gray-600 text-sm leading-6 line-clamp-3 break-words">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 

// import React, { useEffect, useState } from "react";
// import { Clock, FileText } from "lucide-react";
// import { makeApiRequest } from "../config/AxiosService";

// export default function ChatHistoryPanel() {
//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const chatHistoryData = async () => {
//     try {
//       const params = {
//         url: "api/chat/chat-history",
//         method: "GET",
//       };

//       const response = await makeApiRequest(params);

//       console.log("response", response);

//       // API response -> data.history
//       setHistory(response.history);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     chatHistoryData();
//   }, []);

//   return (
//     <div className="bg-paper border border-ink/10 rounded-2xl p-6 m-6 shadow-sm">

//       <div className="flex items-center gap-2 mb-6">
//         <Clock className="w-5 h-5 text-slate-500" />
//         <h2 className="text-xl font-bold text-gray-800">
//           Chat History Activity
//         </h2>
//       </div>

//       {loading ? (
//         <p className="text-center text-gray-500">Loading...</p>
//       ) : history.length === 0 ? (
//         <p className="text-center text-gray-500">
//           No Chat History Found
//         </p>
//       ) : (
//         <div className="space-y-6">

//           {history.map((item) => (
//             <div
//               key={item._id}
//               className="border rounded-xl bg-white shadow-sm p-5"
//             >

//               {/* Document Name */}

//               <div className="bg-gray-100 border rounded-lg p-4 mb-4 flex items-center gap-3">

//                 <FileText className="w-7 h-7 text-blue-600" />

//                 <div>
//                   <p className="text-xs text-gray-500">
//                     Document Name
//                   </p>

//                   <h3 className="text-lg font-bold text-gray-900 break-all">
//                     {item.document?.originalName}
//                   </h3>
//                 </div>

//               </div>

//               {/* Date */}

//               <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">

//                 <Clock className="w-4 h-4" />

//                 <span>
//                   {new Date(item.createdAt).toLocaleString()}
//                 </span>

//               </div>

//               {/* Question */}

//               <div className="mb-4">

//                 <h4 className="font-bold text-gray-800 mb-2">
//                   Question
//                 </h4>

//                 <p className="text-gray-700">
//                   {item.question}
//                 </p>

//               </div>

//               {/* Answer */}

//               <div>

//                 <h4 className="font-bold text-gray-800 mb-2">
//                   Answer
//                 </h4>

//                 <p className="text-gray-600 leading-6 line-clamp-3 break-words">
//                   {item.answer}
//                 </p>

//               </div>

//             </div>
//           ))}

//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useEffect } from "react";
// import { Clock, FileText } from "lucide-react";
// import Sidebar from "./Sidebar";
// import { makeApiRequest } from "../config/AxiosService";

// export default function ChatHistoryPanel() {
//  // console.log("history", history)
//   const chatHistoryData = async (req, res) => {
//     try{
//       const params = {
//          url: "api/chat/chat-history",
//          method: "GET"
//       }
//        const chatHistoryRes = await makeApiRequest(params);
//        console.log("chatHistoryRes", chatHistoryRes)

//     }catch(err){
//       console.log("err", err);
//     }
//   }
//   useEffect(()=> {
//      chatHistoryData()
//   }, [])
//   return (
//      <>
//     <div className="bg-paper border border-ink/8 rounded-2xl p-5 m-6">
//             {/* <Sidebar /> */}
//       <div className="flex items-center gap-2 mb-4">
//         <Clock className="w-4 h-4 text-slate-text" />
//         <h3 className="font-display text-lg text-ink">Chat History Activity</h3>
//       </div>

//       <div className="space-y-4">
//         {/* {history.map((item) => (
//           <div
//             key={item.id}
//             className="pb-4 border-b border-ink/6 last:border-0 last:pb-0"
//           >
//             <div className="flex items-center gap-1.5 text-[11px] text-slate-text font-mono mb-1.5">
//               <FileText className="w-3 h-3" />
//               <span className="truncate max-w-[220px]">
//                 {item.documentName}
//               </span>
//               <span className="ml-auto shrink-0">{item.time}</span>
//             </div>
//             <p className="text-sm text-ink font-medium mb-1">{item.question}</p>
//             <p className="text-xs text-slate-text leading-relaxed line-clamp-2">
//               {item.answer}
//             </p>
//           </div>
//         ))} */}
//       </div>
//     </div>
//          </>
//   );
// }
