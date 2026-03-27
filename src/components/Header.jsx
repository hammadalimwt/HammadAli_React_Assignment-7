import React from "react";
import myImage from "../assets/image.jpg"

const Header = ({ toggleSidebar }) => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-gray-100 focus:outline-none text-2xl leading-none"
          aria-label="Toggle sidebar"
        >
          <span>☰</span>
        </button>
        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-gray-600">Hammad Ali</span>
        <img
          src={myImage}
          alt="Avatar"
          className="w-10 h-10 rounded-full border"
        />
      </div>
    </header>
  );
};

export default Header;
