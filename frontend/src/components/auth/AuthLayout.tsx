import React from "react";
import { Outlet } from "react-router-dom";
import { FaUsers, FaHandshake, FaRocket, FaStar, FaInfinity } from "react-icons/fa";

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-500">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-5xl flex overflow-hidden">
        
        {/* LEFT SIDE - Branding */}
        <div className="w-1/2 bg-gradient-to-br from-orange-500 to-pink-500 text-white p-10 flex flex-col justify-center">
          <div className="flex items-center mb-6">
            <img src="/logo.png" alt="Logo" className="w-14 h-14 mr-3 rounded-xl shadow-lg"/>
            <h1 className="text-3xl font-bold">Oh Idea!</h1>
          </div>
          <p className="mb-6 text-lg">Where creativity meets innovation</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center"><FaUsers className="mr-2"/> Creative collaboration platform</li>
            <li className="flex items-center"><FaHandshake className="mr-2"/> Connect with like-minded creators</li>
            <li className="flex items-center"><FaRocket className="mr-2"/> Launch your ideas to the world</li>
            <li className="flex items-center"><FaStar className="mr-2"/> Get featured in our gallery</li>
            <li className="flex items-center"><FaInfinity className="mr-2"/> Unlimited project hosting</li>
          </ul>
        </div>

        {/* RIGHT SIDE - Routed Forms */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
