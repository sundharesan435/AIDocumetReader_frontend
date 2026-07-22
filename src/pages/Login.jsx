import React, { useState } from "react";
import axios from "axios";

function Login() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [formData, setFormData] = useState({
     email: "",
     password: "",
  })
   const handleChange = (e) => {
      const { name, value } = e.target;  
      setFormData({
         ...formData, 
         [name] : value, 
      })     
  } 
  const handleSubmit = async (e) => { 
    e.preventDefault(); 
    try {
      const url = "http://localhost:8000/api/auth/login";
     
      const logindata = await axios.post(url, formData);
      console.log("logindata", logindata); 

    } catch (err) {
      console.log("err", err);
    }
  }; 
 

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4">Register</h2>

        <form onSubmit={handleSubmit}>
       

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
               onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your password"
            />
          </div>

        
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

          <p className="text-center mt-3 mb-0">

            <a href="/register" className="text-decoration-none">
              register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
} 

export default Login;

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
// import { toast, ToastContainer } from "react-toastify";
// import axios from "axios";
// import AuthLayout from "../components/AuthLayout";

// export default function Login() {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       const Loginres = await axios.post(
//         "http://localhost:8000/api/auth/login",
//         form,
//       );
//       console.log("Loginres", Loginres);
//       //  return; 

//         // setTimeout(() => {
//         // navigate("/dashboard");
//         // }, 1000); 
//         const token =  Loginres?.data?.JwtToken; 
//         console.log("token", token) 
        
//       if (Loginres.data.status) {
//         localStorage.setItem("usertoken", Loginres?.data?.JwtToken);
//         toast.success(Loginres.data.message);
//         setTimeout(() => {
//           navigate("/dashboard");
//         }, 1000);
//       } 
      
//       else {
//         toast.error(Loginres.data.message);
//       }
//     } catch (error) {
//       console.log("err", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AuthLayout
//       title="Welcome back"
//       subtitle="Unga documents-um chat history wait pandudhu."
//     >
//       <ToastContainer />
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Email */}

//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">
//             Email
//           </label>

//           <div className="relative">
//             <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />

//             <input
//               type="email"
//               name="email"
//               required
//               value={form.email}
//               onChange={handleChange}
//               placeholder="you@company.com"
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none"
//             />
//           </div>
//         </div>

//         {/* Password */}

//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">
//             Password
//           </label>

//           <div className="relative">
//             <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />

//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               required
//               value={form.password}
//               onChange={handleChange}
//               placeholder="••••••••"
//               className="w-full pl-10 pr-10 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none"
//             />

//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3.5 top-1/2 -translate-y-1/2"
//             >
//               {showPassword ? (
//                 <EyeOff className="w-4 h-4" />
//               ) : (
//                 <Eye className="w-4 h-4" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Forgot Password */}

//         <div className="flex justify-end">
//           <button type="button" className="text-xs text-pine hover:underline">
//             Forgot password?
//           </button>
//         </div>

//         {/* Login Button */}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-ink text-paper py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-ink-light disabled:opacity-60"
//         >
//           {loading ? "Signing In..." : "Sign In"}

//           {!loading && <ArrowRight className="w-4 h-4" />}
//         </button>
//       </form>

//       <p className="text-sm text-slate-text mt-8 text-center">
//         Not Account Yet?{" "}
//         <Link to="/register" className="text-pine font-medium hover:underline">
//           Create one
//         </Link>
//       </p>
//     </AuthLayout>
//   );
// }

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
// import AuthLayout from "../components/AuthLayout.jsx";

// export default function Login() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [form, setForm] = useState({ email: "", password: "" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: backend integrate pannum bodhu real login call inga varum.
//     navigate("/dashboard");
//   };

//   return (
//     <AuthLayout
//       title="Welcome back"
//       subtitle="Unga documents-um chat history-um wait pandudhu."
//     >
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">Email</label>
//           <div className="relative">
//             <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />
//             <input
//               type="email"
//               name="email"
//               required
//               value={form.email}
//               onChange={handleChange}
//               placeholder="you@company.com"
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />
//           </div>
//         </div>

//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">Password</label>
//           <div className="relative">
//             <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               required
//               value={form.password}
//               onChange={handleChange}
//               placeholder="••••••••"
//               className="w-full pl-10 pr-10 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword((s) => !s)}
//               className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-text hover:text-ink"
//             >
//               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//             </button>
//           </div>
//         </div>

//         <div className="flex justify-end">
//           <button type="button" className="text-xs text-pine hover:underline">
//             Forgot password?
//           </button>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-ink text-paper py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-ink-light transition-colors group"
//         >
//           Sign in
//           <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
//         </button>
//       </form>

//       <p className="text-sm text-slate-text mt-8 text-center">
//         Account illaya?{" "}
//         <Link to="/register" className="text-pine font-medium hover:underline">
//           Create one
//         </Link>
//       </p>
//     </AuthLayout>
//   );
// }
