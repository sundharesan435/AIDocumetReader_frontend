import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PDFChatPage from "./pages/PdfchatPage.jsx";
import ChatHistory from "./components/ChatHistoryPanel.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
// import "./index.css"

export default function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
     </Route>

      {/* Sidebar + Navbar venum-nu route-ellam idhoda kulla varum */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat-history" element={<ChatHistory />} />
          <Route path="/chat/:documentId" element={<PDFChatPage />} />
        </Route>
      </Route>
    </Routes>
  );
} 

// import Register from "./pages/Register";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Editpage from "./pages/Editpage";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/register" element={<Register />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/edit/:id" element={<Editpage />} />
//     </Routes>
//   );
// }



// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login.jsx";
// import Register from "./pages/Register.jsx";
// import Dashboard from "./pages/Dashboard.jsx";
// import PDFChatPage from "./pages/PdfchatPage.jsx";
// // import UploadHistory from "./components/HistoryPanel.jsx";
// import ChatHistory from "./components/ChatHistoryPanel.jsx";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/login" replace />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/chat/:documentId" element={<PDFChatPage />} />
//       <Route path="/chat-history" element={<ChatHistory />} />
//     </Routes>
//   );
// }

// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login.jsx";
// import Register from "./pages/Register.jsx";
// import Dashboard from "./pages/Dashboard.jsx";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/login" replace />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//     </Routes>
//   );
// }
