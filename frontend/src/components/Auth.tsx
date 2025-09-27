// import React, { useState } from "react";
// import { FaGoogle, FaFacebook, FaUsers, FaHandshake, FaRocket, FaStar, FaInfinity } from "react-icons/fa";

// const Auth = () => {
//   const [tab, setTab] = useState<"login" | "signup" | "forgot">("login");

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-500">
//       <div className="bg-white rounded-2xl shadow-lg w-full max-w-5xl flex overflow-hidden">
        
//         {/* LEFT SIDE */}
//         <div className="bg-gradient-to-br from-orange-500 to-pink-600 text-white p-10 flex-1 flex flex-col justify-center">
//           <img src="/logo.png" alt="logo" className="w-20 mb-6" />
//           <h1 className="text-4xl font-bold mb-4">Oh Idea!</h1>
//           <p className="mb-6">Where creativity meets innovation</p>

//           <ul className="space-y-3 text-lg">
//             <li className="flex items-center gap-2"><FaUsers /> Creative collaboration platform</li>
//             <li className="flex items-center gap-2"><FaHandshake /> Connect with like-minded creators</li>
//             <li className="flex items-center gap-2"><FaRocket /> Launch your ideas to the world</li>
//             <li className="flex items-center gap-2"><FaStar /> Get featured in our gallery</li>
//             <li className="flex items-center gap-2"><FaInfinity /> Unlimited project hosting</li>
//           </ul>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="flex-1 p-10">
//           {/* Tabs */}
//           <div className="flex space-x-2 mb-6">
//             <button
//               onClick={() => setTab("login")}
//               className={`px-4 py-2 rounded-md ${
//                 tab === "login" ? "bg-purple-600 text-white" : "bg-gray-200"
//               }`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => setTab("signup")}
//               className={`px-4 py-2 rounded-md ${
//                 tab === "signup" ? "bg-purple-600 text-white" : "bg-gray-200"
//               }`}
//             >
//               Signup
//             </button>
//             <button
//               onClick={() => setTab("forgot")}
//               className={`px-4 py-2 rounded-md ${
//                 tab === "forgot" ? "bg-purple-600 text-white" : "bg-gray-200"
//               }`}
//             >
//               Forgot
//             </button>
//           </div>

//           {/* FORM */}
//           {tab === "login" && (
//             <form className="space-y-4">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full border rounded-md p-3"
//               />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className="w-full border rounded-md p-3"
//               />
//               <a href="#" className="text-sm text-blue-600 hover:underline block text-right">
//                 Forgot Password?
//               </a>
//               <button className="w-full bg-purple-600 text-white py-3 rounded-md">
//                 Login
//               </button>
//               <div className="flex space-x-2 mt-4">
//                 <button className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white py-3 rounded-md">
//                   <FaGoogle /> Google
//                 </button>
//                 <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-md">
//                   <FaFacebook /> Facebook
//                 </button>
//               </div>
//             </form>
//           )}

//           {tab === "signup" && (
//             <form className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full border rounded-md p-3"
//               />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full border rounded-md p-3"
//               />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className="w-full border rounded-md p-3"
//               />
//               <button className="w-full bg-purple-600 text-white py-3 rounded-md">
//                 Signup
//               </button>
//             </form>
//           )}

//           {tab === "forgot" && (
//             <form className="space-y-4">
//               <input
//                 type="email"
//                 placeholder="Enter your Email"
//                 className="w-full border rounded-md p-3"
//               />
//               <button className="w-full bg-purple-600 text-white py-3 rounded-md">
//                 Reset Password
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Auth;

// src/components/Auth.tsx

