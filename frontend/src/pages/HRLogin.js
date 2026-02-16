

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HRLogin({ setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Hardcoded HR credentials
  const HR_CREDENTIALS = {
    email: "hr@gmail.com",
    password: "hr123",
    role: "hr",
    name: "HR Admin",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email === HR_CREDENTIALS.email &&
      password === HR_CREDENTIALS.password
    ) {
      localStorage.setItem("user", JSON.stringify(HR_CREDENTIALS));
      setUser(HR_CREDENTIALS);
      navigate("/home");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative bg-black overflow-hidden">
      
      {/* Blue Glow Background */}
      <div className="absolute w-[600px] h-[600px] bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      <form
        onSubmit={handleSubmit}
        className="relative bg-gray-900 p-8 rounded-2xl shadow-2xl w-96 space-y-5 border border-blue-600"
      >
        <h2 className="text-3xl font-bold text-center text-blue-500">
          HR Login
        </h2>

        {error && (
          <p className="text-red-400 text-sm text-center">{error}</p>
        )}

        <div>
          <label className="block mb-2 font-semibold text-gray-300">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            placeholder="Enter the email"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-gray-300">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            placeholder="Enter the password"
            required
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-600/30">
          Login
        </button>
      </form>
    </div>
  );
}