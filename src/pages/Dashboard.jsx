import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/auth/users");
      console.log("res", res) 

      if (res.data.status) {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.log("fetchUsers error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this user?");
    if (!confirmDelete) return;

    try {
      const res = await axios.delete(`http://localhost:8000/api/auth/users/${id}`);
      if (res.data.status) {
        // delete ஆன பிறகு state-ல இருந்தே அந்த row-ஐ நீக்கிடுவோம், மறுபடி fetch பண்ண தேவையில்ல
        setUsers((prev) => prev.filter((u) => u._id !== id));
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log("delete error:", err);
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`); // உங்க route path-க்கு ஏத்த மாதிரி மாத்திக்குங்க
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No users found</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => handleEdit(user._id)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(user._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// // import ChatWidget from "../components/ChatWidget.jsx";

// import { mockUser } from "../data/mockData.js";
// import { makeApiRequest } from "../config/AxiosService.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const [showUpload, setShowUpload] = useState(false);
//   const [mockDocuments, setMockDocuments] = useState([]);

//   const getDocumentsdata = async () => {
//     try {
//       const params = {
//         url: "api/pdf/get-documents",
//         method: "GET",
//       };

//       const getDocumentRes = await makeApiRequest(params);
//       const docsFromApi = getDocumentRes?.documents || [];

//       const mappedDocs = docsFromApi.map((doc) => ({
//         id: doc._id,
//         name: doc.originalName,
//         fileName: doc.fileName || "untitled.pdf",
//         filePath: doc.filePath,
//         pages: doc.pageCount ?? 0,
//         sizeKB: doc.fileSizeKB ?? 0,
//         status: doc.pdfStatus || "failed",
//         summary: doc.summary || "",
//       }));

//       setMockDocuments(mappedDocs);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     getDocumentsdata();
//   }, []);

//   // ⚠️ IMPORTANT: function-ah reference ah than kudukanum (call pannakoodathu)
//   const handleChatClick = (doc) => {
//     console.log("navigating to chat with doc:", doc);
//     navigate(`/chat/${doc.id}`, { state: { document : doc } });
//   };

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       <div className="flex-1 min-w-0">
//         <Navbar
//           userName={mockUser.name}
//           onUploadClick={() => setShowUpload(true)}
//         />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             <DocumentList
//               documents={mockDocuments}
//               onChatClick={handleChatClick}   
//             />
//           </div>

//           <div className="lg:col-span-1"></div>
//         </main>
//       </div>

//       {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}

//       {/* <ChatWidget /> */}
//     </div>
//   );
// } 

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// import ChatWidget from "../components/ChatWidget.jsx";

// import { mockUser } from "../data/mockData.js";
// import { makeApiRequest } from "../config/AxiosService.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const [showUpload, setShowUpload] = useState(false);
//   const [mockDocuments, setMockDocuments] = useState([]);  
//   console.log("mockDocuments", mockDocuments) 

//   //const [chatId, setChatId] = useState(""); 


//   const getDocumentsdata = async () => {
//     try {
//       const params = {
//         url: "api/pdf/get-documents",
//         method: "GET",
//       };

//       const getDocumentRes = await makeApiRequest(params);

//       const docsFromApi = getDocumentRes?.documents || [];

//       const mappedDocs = docsFromApi.map((doc) => ({
//         id: doc._id,
//         name: doc.originalName,
//         fileName: doc.fileName || "untitled.pdf",
//         filePath: doc.filePath,
//         pages: doc.pageCount ?? 0,
//         sizeKB: doc.fileSizeKB ?? 0,
//         status: doc.pdfStatus || "failed",
//         summary: doc.summary || "",
//       }));
//     //  setChatId(mappedDocs.id)
//       setMockDocuments(mappedDocs);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     getDocumentsdata();
//   }, []);

//   // const handleChatClick = (doc) => { 
//   //   console.log("handle", doc); 

//   //   navigate(`/chat/${doc.id}`);
//   // }; +
//     const handleChatClick = (doc) => { 
//       console.log("handle ", doc); 

//     navigate(`/chat/${doc.id}`, { state: { doc } });
//   };

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       <div className="flex-1 min-w-0">
//         <Navbar
//           userName={mockUser.name}
//           onUploadClick={() => setShowUpload(true)}
//         />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             <DocumentList
//               documents={mockDocuments}
//               onChatClick={handleChatClick}
//             />
//           </div>

//           <div className="lg:col-span-1"></div>
//         </main>
//       </div>

//       {showUpload && (
//         <UploadModal onClose={() => setShowUpload(false)} />
//       )}

//       <ChatWidget />
//     </div>
//   );
// } 

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// import ChatWidget from "../components/ChatWidget.jsx";

// import { mockUser } from "../data/mockData.js";
// import { makeApiRequest } from "../config/AxiosService.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const [showUpload, setShowUpload] = useState(false);
//   const [mockDocuments, setMockDocuments] = useState([]);

//   const getDocumentsdata = async () => {
//     try {
//       const params = {
//         url: "api/pdf/get-documents",
//         method: "GET",
//       };

//       const getDocumentRes = await makeApiRequest(params);

//       const docsFromApi = getDocumentRes?.documents || [];

//       const mappedDocs = docsFromApi.map((doc) => ({
//         id: doc._id,
//         name: doc.originalName,
//         fileName: doc.fileName || "untitled.pdf",
//         filePath: doc.filePath,
//         pages: doc.pageCount ?? 0,
//         sizeKB: doc.fileSizeKB ?? 0,
//         status: doc.pdfStatus || "failed",
//         summary: doc.summary || "",
//       }));

//       setMockDocuments(mappedDocs);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     getDocumentsdata();
//   }, []);

//   // const handleChatClick = (doc) => {
//   //   navigate(`/chat/${doc.id}`);
//   // };

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       <div className="flex-1 min-w-0">
//         <Navbar
//           userName={mockUser.name}
//           onUploadClick={() => setShowUpload(true)}
//         />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             <DocumentList
//               documents={mockDocuments}
//               onChatClick={handleChatClick}
//             />
//           </div>

//           <div className="lg:col-span-1"></div>
//         </main>
//       </div>

//       {showUpload && (
//         <UploadModal onClose={() => setShowUpload(false)} />
//       )}

//       <ChatWidget />
//     </div>
//   );
// } 


// import React, { useEffect, useState } from "react";
// // import Sidebar from "../components/Sidebar.jsx";
// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// // import HistoryPanel from "../components/HistoryPanel.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// import ChatWidget from "../components/ChatWidget.jsx";
// import { mockUser, mockDocuments, mockHistory } from "../data/mockData.js";
// import { makeApiRequest } from "../config/AxiosService.jsx";

// export default function Dashboard() {
//   const [showUpload, setShowUpload] = useState(false); 
//   const [mockDocuments, setMockDocuments] = useState([]); 
//   console.log("mockDocuments", mockDocuments) 

//   const getDocumentsdata = async (req, res) => { 
//     try{
//        let params = {
//            url: "api/pdf/get-documents",  
//            method: "GET"
//        }
//        const getDocumentRes = await makeApiRequest(params); 
//        //console.log("getDocumentRes", getDocumentRes)  
//         const docsFromApi = getDocumentRes?.documents || [];
//        //console.log("docsFromApi", docsFromApi);

//       const mappedDocs = docsFromApi.map((doc) => ({
//         id: doc._id,
//         name: doc.originalName ,
//         fileName: doc.fileName || "untitled.pdf",
//         filePath: doc.filePath, 
//         pages: doc.pageCount ?? 0,
//         sizeKB: doc.fileSizeKB ?? 0,
//         status:  doc.pdfStatus || "failed",
//         summary: doc.summary || "",
        
//       }));  
//      // console.log("mappedDocs", mappedDocs);
//       setMockDocuments(mappedDocs)


//     }catch(err){
//       console.log("err", err) 

//     }
//   } 
//   useEffect(()=>{
//      getDocumentsdata()
//   }, [])

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       {/* <Sidebar /> */}

//       <div className="flex-1 min-w-0">
//         <Navbar userName={mockUser.name} onUploadClick={() => setShowUpload(true)} />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             <DocumentList documents={mockDocuments} onChatClick={() => {}} />
//           </div>
//           <div className="lg:col-span-1">
//             {/* <HistoryPanel history={mockHistory} /> */}
//           </div>
//         </main>
//       </div>

//       {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}

//       {/* Right-corner floating chat widget - click pannina open aagum */}
//       <ChatWidget />
//     </div>
//   );
// }
 

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/Sidebar.jsx";
// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// // import HistoryPanel from "../components/HistoryPanel.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// import { mockUser, mockHistory } from "../data/mockData.js";
// import { makeApiRequest } from "../config/AxiosService.jsx";
// import HistoryPanel from "../components/HistoryPanel.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [showUpload, setShowUpload] = useState(false); 
//     const getdocumentdata = async () => {
//     try {
//       setLoading(true);
//       const params = {
//         url: "api/pdf/get-documents",
//         method: "GET",
//       };
//       const getDocumentRes = await makeApiRequest(params);
//       console.log("getDocumentRes", getDocumentRes);
//       return 
      
//       // Axios response structure: getDocumentRes.data.data => documents array
//       const docsFromApi = getDocumentRes?.documents || [];
//       console.log("docsFromApi", docsFromApi);

//       // Backend fields (fileName, originalName, filePath, etc) ah
//       // DocumentCard expect panra fields ku map pannurom
//       const mappedDocs = docsFromApi.map((doc) => ({
//         id: doc._id,
//         _id: doc._id,
//         name: doc.originalName || doc.fileName || "Untitled.pdf",
//         fileName: doc.fileName,
//         pages: doc.pageCount ?? doc.pages ?? 0,
//         sizeKB: doc.sizeKB ?? doc.fileSize ?? 0,
//         status: doc.status || doc.pdfStatus || "ready",
//         summary: doc.summary || "",
//         filePath: doc.filePath,
//       }));

//       setDocuments(mappedDocs);
//     } catch (err) {
//       console.log("err", err);
//     } finally {
//       setLoading(false);
//     }
//   }; 

//   const [documents, setDocuments] = useState([]);
//   console.log("dasdocuments", documents);

//   const [loading, setLoading] = useState(true);

//   // Document card-la "Chat with this PDF" click pannina
//   // split-screen chat page-ku navigate pannurom
//   const handleChatClick = (doc) => {
//     const id = doc._id || doc.id;
//     navigate(`/chat/${id}`, { state: { document: doc } });
//   };
//   // document get data........


//   // chat history
//   // const chatHistorydata = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const params = {
//   //       url: "api/chat/chat-history",
//   //       method: "GET",
//   //     };
//   //     const chatHistoryRes = await makeApiRequest(params);
//   //     console.log("chatHistoryRes", chatHistoryRes);
//   //   } catch (err) {
//   //     console.log("rer", err);
//   //   }
//   // };

//   useEffect(() => {
//     getdocumentdata();
//   }, []);

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       <Sidebar />

//       <div className="flex-1 min-w-0">
//         <Navbar
//           userName={mockUser.name}
//           onUploadClick={() => setShowUpload(true)}
//         />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             {loading ? (
//               <p className="text-slate-text text-sm">Documents load Now...</p>
//             ) : (
//               <DocumentList
//                 documents={documents}
//                 onChatClick={handleChatClick}
//               />
//             )}
//           </div>
//           <div className="lg:col-span-1">
//             <HistoryPanel history={mockHistory} />
//           </div>
//         </main>
//       </div>

//       {showUpload && (
//         <UploadModal
//           onClose={() => setShowUpload(false)}
//           onUploadSuccess={getdocumentdata}
//         />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/Sidebar.jsx";
// import Navbar from "../components/Navbar.jsx";
// import DocumentList from "../components/DocumentList.jsx";
// import HistoryPanel from "../components/HistoryPanel.jsx";
// import UploadModal from "../components/UploadModal.jsx";
// import ChatWidget from "../components/ChatWidget.jsx";
// import { mockUser, mockDocuments, mockHistory } from "../data/mockData.js";
// //import PDFChatPage from "";
// import { makeApiRequest } from "../config/AxiosService.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [showUpload, setShowUpload] = useState(false);

//   // Document card-la "Chat with this PDF" click pannina - image format
//   // split-screen chat page-ku (image 2 mari) navigate pannurom.
//   // const handleChatClick = (doc) => {
//   //   const id = doc._id || doc.id;
//   //   navigate(`/chat/${id}`, { state: { document: doc } });
//   // };
//   const getdocumentdata = async (req, res) => {
//     try {
//       let params = {
//         url: "api/pdf/get-documents",
//         method: "GET",
//       };
//       const getDocumentRes = await makeApiRequest(params);
//       console.log("getDocumentRes", getDocumentRes);
//     } catch (err) {
//       console.log("err", err);

//     }
//   };

//   useEffect(() => {
//     getdocumentdata();
//   }, []);

//   return (
//     <div className="min-h-screen bg-paper-dim flex">
//       <Sidebar />

//       <div className="flex-1 min-w-0">
//         <Navbar
//           userName={mockUser.name}
//           onUploadClick={() => setShowUpload(true)}
//         />

//         <main className="px-6 sm:px-10 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2">
//             <DocumentList
//               documents={mockDocuments}
//              // onChatClick={handleChatClick}
//             />
//           </div>
//           <div className="lg:col-span-1">
//             <HistoryPanel history={mockHistory} />
//           </div>
//         </main>
//       </div>

//       {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
//       {/* <PDFChatPage /> */}

//       {/* Right-corner floating chat widget - click pannina open aagum */}
//       {/* <ChatWidget /> */}
//     </div>
//   );
// }




// import React from 'react'

// function Dashboard() {
//   return (
//     <div>
//       <h1 style={{ color: "white" }}>dashboard </h1>
//     </div>
//   )
// }

// export default Dashboard
