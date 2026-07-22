import React from "react";
import { FileText, LayoutGrid, History, Settings, LogOut } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { toast, ToastContainer} from "react-toastify"; 

const navItems = [
  { label: "Documents", icon: LayoutGrid, path: "/dashboard" },
  { label: "Chat History", icon: History, path: "/chat-history" },
  // { label: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation(); 
  

  function handleLogout() {
    try {
      localStorage.removeItem("usertoken");
      toast.success("Logout successfully"); 
      setTimeout(() => {
        navigate("/login");
      }, 2000)
      
    } catch (err) { 
      console.log("err", err);
    }
  }

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col bg-ink text-paper h-screen sticky top-0 p-6">
      <div className="flex items-center gap-2 mb-10"> 
        <ToastContainer />
        <FileText className="w-6 h-6 text-highlighter" strokeWidth={2.2} />
        <span className="font-display text-lg">AI pdf-Reader</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map(({ label, icon: Icon, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-paper/10 text-paper"
                  : "text-paper/50 hover:text-paper hover:bg-paper/5"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-paper/50 hover:text-paper hover:bg-paper/5 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Log out
      </button>
    </aside>
  );
}

// import React from "react";
// import { FileText, LayoutGrid, History, Settings, LogOut } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const navItems = [
//   { label: "Documents", icon: LayoutGrid, active: true },
//   { label: "chat History", icon: History, active: false },
//   { label: "Settings", icon: Settings, active: false },
// ];

// export default function Sidebar() {
//   const navigate = useNavigate();

//   return (
//     <aside className="hidden md:flex w-60 shrink-0 flex-col bg-ink text-paper h-screen sticky top-0 p-6">
//       <div className="flex items-center gap-2 mb-10">
//         <FileText className="w-6 h-6 text-highlighter" strokeWidth={2.2} />
//         <span className="font-display text-lg">AIpdf-Reader</span>
//       </div>

//       <nav className="flex-1 space-y-1">
//         {navItems.map(({ label, icon: Icon, active }) => (
//           <button
//             key={label}
//             className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
//               active
//                 ? "bg-paper/10 text-paper"
//                 : "text-paper/50 hover:text-paper hover:bg-paper/5"
//             }`}
//           >
//             <Icon className="w-4 h-4" />
//             {label}
//           </button>
//         ))}
//       </nav>

//       <button
//         onClick={() => navigate("/login")}
//         className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-paper/50 hover:text-paper hover:bg-paper/5 transition-colors"
//       >
//         <LogOut className="w-4 h-4" />
//         Log out
//       </button>
//     </aside>
//   );
// }
