import React, { useState } from "react";
import axios from "axios";

function Register() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [formData, setFormData] = useState({
     name : "", 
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
      const url = "http://localhost:8000/api/auth/register";
      // const params = {
      //   formData.name,
      //  formData.email,
      //   password,
      // };
      const registerdata = await axios.post(url, formData);
      console.log("registerdata", registerdata); 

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
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"  
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>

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
            Register
          </button>

          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <a href="/login" className="text-decoration-none">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
} 

export default Register;

//  origninal code  .....................
// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
// import AuthLayout from "../components/AuthLayout.jsx";
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   // Password show / hide state
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const Registerres = await axios.post(
//         "http://localhost:8000/api/auth/register",
//         form,
//       );

//       console.log("Registerres :", Registerres);
//       // return
//       if (Registerres.data.status) {
//         toast.success(Registerres.data.message);
//         setTimeout(() => {
//            navigate("/login");
//         }, 2000);

//       } else  {
//         toast.error(Registerres.data.message);
//       }
//     } catch (error) {
//       console.log(
//         "Registration Error :",
//         error.response?.data || error.message,
//       );
//     }
//   };

//   return (
//     <AuthLayout
//       title="Create your account"
//       subtitle="your first PDF upload and then,  chat with AI."
//     >
//     <ToastContainer />
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Full Name */}
//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">
//             Full name
//           </label>

//           <div className="relative">
//             <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />

//             <input
//               type="text"
//               name="name"
//               required
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Sundhar Raj"
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />
//           </div>
//         </div>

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
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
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
//               minLength={6}
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Minimum 6 characters"
//               className="w-full pl-10 pr-12 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />

//             {/* Eye Icon */}
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-text hover:text-ink transition"
//             >
//               {showPassword ? (
//                 <EyeOff className="w-5 h-5" />
//               ) : (
//                 <Eye className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="w-full bg-ink text-paper py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-ink-light transition-colors group mt-2"
//         >
//           Create account
//           <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
//         </button>
//       </form>

//       <p className="text-sm text-slate-text mt-8 text-center">
//         Already have an account?{" "}
//         <Link to="/login" className="text-pine font-medium hover:underline">
//           Sign in
//         </Link>
//       </p>
//     </AuthLayout>
//   );
// }

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { User, Mail, Lock, ArrowRight } from "lucide-react";
// import AuthLayout from "../components/AuthLayout.jsx";
// import axios from "axios";

// // NOTE: UI mattum - backend integrate pannala.
// // Real registration API venumna, handleSubmit-la
// // axios.post('/api/auth/register', form) add pannunga.
// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const response = await axios.post("https://localhost:8000/api/auth/register")
//     console.log("response", response)
//     return;

//     navigate("/dashboard");
//   };

//   return (
//     <AuthLayout
//       title="Create your account"
//       subtitle="Unga first PDF-ah upload panni, AI-oda chat pannunga."
//     >
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="text-xs font-medium text-ink/70 mb-1.5 block">Full name</label>
//           <div className="relative">
//             <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" />
//             <input
//               type="text"
//               name="name"
//               required
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Sundhar Raj"
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />
//           </div>
//         </div>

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
//               type="password"
//               name="password"
//               required
//               minLength={6}
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Minimum 6 characters"
//               className="w-full pl-10 pr-4 py-3 rounded-xl bg-paper-dim border border-ink/10 text-ink placeholder:text-slate-text/60 focus:border-pine outline-none transition-colors"
//             />
//           </div>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-ink text-paper py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-ink-light transition-colors group mt-2"
//         >
//           Create account
//           <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
//         </button>
//       </form>

//       <p className="text-sm text-slate-text mt-8 text-center">
//         Already have an account?{" "}
//         <Link to="/login" className="text-pine font-medium hover:underline">
//           Sign in
//         </Link>
//       </p>
//     </AuthLayout>
//   );
// }
