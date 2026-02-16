import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
 
export default function Login({ setUser }) {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
 
 
  const handleLogin = async (e) => {
  e.preventDefault();
 
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
 
  const data = await res.json();
 
  if (res.ok) {
    localStorage.setItem("user", JSON.stringify(data.user)); // save in storage
    setUser(data.user); // update App.js state
    navigate("/dashboard"); // navigate to dashboard
  } else {
    alert(data.message);
  }
};
 
 
//   const handleLogin = async (e) => {
//     e.preventDefault();
 
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });
 
//       const data = await res.json();
 
//       if (res.ok) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//         navigate("/dashboard");
//       } else {
//         alert(data.message);
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     }
//   };
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-lg shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
 
        <input
          type="email"
          placeholder="Email"
          className="w-full border px-4 py-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
 
        <input
          type="password"
          placeholder="Password"
          className="w-full border px-4 py-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
 
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mb-4">
          Login
        </button>
 
        <p className="text-sm text-gray-500 text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
 
 