import { Link, useLocation } from "react-router-dom";
 
export default function Sidebar() {
  const location = useLocation();
  const menuItems = [
    { name: "Journeys", path: "/journeys" },
    { name: "Task Box", path: "/tasks" },
    { name: "Profile", path: "/profile" },
    { name: "Time", path: "/time" },
    { name: "Vibe", path: "/vibe" },
    { name: "Recruitment", path: "/recruitment" },
    { name: "Helpdesk", path: "/helpdesk" },
  ];
 
  return (
    <div className="w-60 bg-white border-r min-h-screen fixed top-0 left-0 pt-24 p-4 space-y-4">
      {menuItems.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className={`block px-4 py-2 rounded hover:bg-gray-200 ${
            location.pathname === item.path ? "bg-gray-200 font-semibold" : ""
          }`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}