

// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { useState } from "react";

// /* ===== Pages ===== */
// import Home from "./pages/Home";
// import JobList from "./pages/JobList";
// import CreateJob from "./pages/CreateJob";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import HRLogin from "./pages/HRLogin";
// import Recruitment from "./pages/Recruitment";

// /* ===== Components ===== */
// import Dashboard from "./components/Dashboard";
// import Profile from "./components/Profile";
// import HrDashboard from "./components/HrDashboard";

// /* ===== Styles ===== */
// import "./App.css";

// export default function App() {
//   const storedUser = localStorage.getItem("user");

//   const [user, setUser] = useState(
//     storedUser && storedUser !== "undefined" && storedUser !== "null"
//       ? JSON.parse(storedUser)
//       : null
//   );

//   return (
//     <Router>
//       <Routes>

//         {/* ================= PUBLIC ROUTES ================= */}
//         <Route path="/" element={<Home />} />
//         <Route path="/jobs" element={<JobList />} />

//         {/* ================= AUTH ROUTES ================= */}
//         <Route
//           path="/login"
//           element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />}
//         />

//         <Route
//           path="/signup"
//           element={user ? <Navigate to="/dashboard" /> : <Signup setUser={setUser} />}
//         />

//         {/* ================= USER ROUTES ================= */}
//         <Route
//           path="/dashboard"
//           element={user ? <Dashboard /> : <Navigate to="/login" />}
//         />

//         <Route
//           path="/profile"
//           element={user ? <Profile /> : <Navigate to="/login" />}
//         />

//         <Route
//           path="/recruitment"
//           element={user ? <Recruitment /> : <Navigate to="/login" />}
//         />

//         {/* ================= HR ROUTES ================= */}
//         <Route
//           path="/hr-login"
//           element={<HRLogin setUser={setUser} />}
//         />

//         <Route
//           path="/hr-dashboard"
//           element={
//             user?.role === "hr"
//               ? <HrDashboard />
//               : <Navigate to="/hr-login" />
//           }
//         />

//         <Route
//           path="/create-job"
//           element={
//             user?.role === "hr"
//               ? <CreateJob />
//               : <Navigate to="/hr-login" />
//           }
//         />

//         {/* ================= FALLBACK ================= */}
//         <Route path="*" element={<Navigate to="/" />} />

//       </Routes>
//     </Router>
//   );
// }
