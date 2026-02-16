import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
      user = JSON.parse(storedUser);
    }
  } catch (err) {
    console.error("Invalid user in localStorage", err);
    user = null;
  }

  return (
    <div
      className="
        sticky top-0 z-50
        bg-gray-950/80 backdrop-blur-md
        border-b border-blue-500/20
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* ===== SEARCH ===== */}
        <input
          type="text"
          placeholder="Search for people"
          className="
            bg-gray-900 border border-blue-500/20
            text-gray-300 placeholder-gray-500
            px-4 py-2 rounded-lg
            w-80
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition
          "
        />

        {/* ===== RIGHT SECTION ===== */}
        <div className="flex items-center gap-6 relative">

          <span className="text-gray-300 font-medium">
            Welcome,{" "}
            <span className="text-blue-400">
              {user?.name || "Guest"}
            </span>{" "}
            👋
          </span>

          {/* Notification */}
          <span className="text-blue-400 text-xl cursor-pointer hover:text-blue-300 transition">
            🔔
          </span>

          {/* Profile */}
          <div className="relative">
            <div
              onClick={() => setOpen(!open)}
              className="
                w-9 h-9 rounded-full
                bg-blue-500 text-black font-bold
                flex items-center justify-center
                cursor-pointer
                hover:scale-105 transition
              "
            >
              {user?.name?.charAt(0) || "H"}
            </div>

            {open && (
              <div
                className="
                  absolute right-0 mt-3 w-48
                  bg-gray-900 border border-blue-500/20
                  rounded-xl shadow-lg py-2
                "
              >
                <button
                  className="w-full text-left px-4 py-2 text-gray-300 hover:bg-blue-900/40 transition"
                  onClick={() => navigate("/profile")}
                >
                  My Profile
                </button>

                <button
                  className="w-full text-left px-4 py-2 text-gray-300 hover:bg-red-900/40 transition"
                  onClick={() => {
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
