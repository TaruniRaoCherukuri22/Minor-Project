
import React from "react";

export default function ModuleCard({ name, icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer flex flex-col items-center justify-center w-40 h-24 p-4 rounded-xl bg-gray-100 text-blue-600 font-semibold shadow-md transition-all transform hover:shadow-lg hover:-translate-y-1 hover:text-blue-800"
    >
      <i className={`fa-solid ${icon} text-2xl mb-2 text-blue-400 transition-colors`}></i>
      <span className="text-base">{name}</span>
    </div>
  );
}
