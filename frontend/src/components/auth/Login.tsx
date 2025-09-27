import { useNavigate, Link } from "react-router-dom";
import React from "react";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Yaha login API call lagao aur verify karo user
    // agar login success hai to dashboard pe bhejo
    navigate("/dashboard");
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-96 mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

      {/* ✅ yaha handleSubmit connect kar diya */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button
          type="submit"
          className="w-full bg-pink-700 text-white py-2 rounded-lg hover:bg-pink-800"
        >
          Login
        </button>
      </form>

      {/* Forgot password link */}
      <div className="mt-4 text-sm text-center">
        <Link to="/auth/forgot" className="text-blue-500 hover:underline">
          Forgot Password?
        </Link>
      </div>

      {/* Signup link */}
      <div className="mt-2 text-sm text-center">
        Don’t have an account?{" "}
        <Link to="/auth/signup" className="text-blue-500 hover:underline">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;
