import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-extrabold tracking-wide"> React To-Do</h1>
      <ul className="flex gap-6 text-lg font-medium">
        <li className="hover:text-yellow-300 cursor-pointer transition duration-200">Home</li>
        <li className="hover:text-yellow-300 cursor-pointer transition duration-200">Tasks</li>
        <li className="hover:text-yellow-300 cursor-pointer transition duration-200">About</li>
      </ul>
    </nav>
  );
};

export default Navbar;
