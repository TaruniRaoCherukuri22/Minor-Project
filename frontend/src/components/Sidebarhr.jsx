import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaUsers,
  FaFileAlt,
  FaBriefcase,
  FaBars
} from "react-icons/fa";

export default function Sidebarhr() {
  const [collapsed, setCollapsed] = useState(false);

  const linkBase =
    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all";

  const activeStyle = "bg-blue-600 text-white";
  const inactiveStyle =
    "text-gray-400 hover:bg-blue-900/40 hover:text-white";

  return (
    <div
      className={`
        ${collapsed ? "w-20" : "w-64"}
        bg-gray-950 border-r border-blue-500/20
        min-h-screen pt-6 px-3
        transition-all duration-300
      `}
    >
      {/* Toggle Button */}
      <div className="flex justify-between items-center mb-8 px-2">
        {!collapsed && (
          <h2 className="text-blue-500 text-xl font-bold">
            HR Admin
          </h2>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-blue-400 text-lg hover:text-white transition"
        >
          <FaBars />
        </button>
      </div>

      <nav className="space-y-3">

        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <FaHome />
          {!collapsed && "Home"}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <FaUser />
          {!collapsed && "Profile"}
        </NavLink>

        <NavLink
  to="/employees"
  className={({ isActive }) =>
    `${linkBase} ${isActive ? activeStyle : inactiveStyle} 
     flex items-center gap-3`
  }
>
  <FaUsers className="text-lg" />
  {!collapsed && <span>Employees</span>}
</NavLink>

<NavLink
  to="/applications"
  className={({ isActive }) =>
    `${linkBase} ${isActive ? activeStyle : inactiveStyle} flex items-center gap-3`
  }
>
  <FaFileAlt className="text-lg" />
  {!collapsed && <span>Applications</span>}
</NavLink>


        <NavLink
  to="/vacancies"
  className={({ isActive }) =>
    `${linkBase} ${isActive ? activeStyle : inactiveStyle} flex items-center gap-3`
  }
>
  <FaBriefcase className="text-lg" />
  {!collapsed && <span>Vacancies</span>}
</NavLink>


      </nav>
    </div>
  );
}
