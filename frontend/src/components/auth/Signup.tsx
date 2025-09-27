import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API call signup
    navigate("/dashboard");
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-96 mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

      <form onSubmit={handleSignup} className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded-lg" />
        <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
        <input type="password" placeholder="Password" className="w-full px-4 py-2 border rounded-lg" />
        <input type="password" placeholder="Confirm Password" className="w-full px-4 py-2 border rounded-lg" />

        <div className="flex items-center text-sm">
          <input type="checkbox" id="terms" className="mr-2" />
          <label htmlFor="terms">
            I agree to the{" "}
            <Link to="/terms" className="text-blue-500 underline">
              Terms & Conditions
            </Link>
          </label>
        </div>

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
          Sign Up
        </button>
      </form>

      {/* Rest of your code */}
    </div>
  );
}
