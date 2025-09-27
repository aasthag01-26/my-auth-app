import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API call to send reset link
    alert("Reset link sent to your email!");
    navigate("/auth/login"); // ya phir wahi pe rehne do
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-96 mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

      <form onSubmit={handleForgot} className="space-y-4">
        <input
          type="email"
          placeholder="Enter your registered email"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
        >
          Send Reset Link
        </button>
      </form>

      <div className="mt-4 text-sm text-center">
        <Link to="/auth/login" className="text-blue-500 hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
