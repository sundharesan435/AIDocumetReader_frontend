import React from "react";
import DocumentCard from "./DocumentCard.jsx";
import { FileX2 } from "lucide-react";

export default function DocumentList({ documents, onChatClick }) {
  if (!documents.length) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-ink/15 rounded-2xl">
        <FileX2 className="w-8 h-8 text-slate-text mb-3" />
        <p className="text-ink font-medium mb-1">documents Not found</p>
        <p className="text-slate-text text-sm">Please click the "Upload PDF" button.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {documents.map((doc) => (
        <DocumentCard
          key={doc.id}
          doc={doc}
          onChatClick={onChatClick}   
        />
      ))}
    </div>
  );
} 


// import React from "react";
// import DocumentCard from "./DocumentCard.jsx";
// import { FileX2 } from "lucide-react";

// export default function DocumentList({ documents, onChatClick }) { 
//   console.log("documents", documents)  

  
//   if (!documents.length) {
//     return (
//       <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-ink/15 rounded-2xl">
//         <FileX2 className="w-8 h-8 text-slate-text mb-3" />
//         <p className="text-ink font-medium mb-1">documents Not found</p>
//         <p className="text-slate-text text-sm"> Please click the "Upload PDF" button .</p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//       {documents.map((doc) => (
//         <DocumentCard key={doc.id} doc={doc}  />
//       ))}  
      
//       {/* {documents.map((doc) => (
//   <DocumentCard key={doc._id || doc.id} doc={doc} onChatClick={onChatClick} />
// ))} */}
//     </div>
//   );
// }
