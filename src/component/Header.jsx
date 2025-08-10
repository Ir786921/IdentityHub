import { useState } from "react";
import image from "../assets/logo.png";
import { useUserStore } from "../Utils/ZustabdStore";
const Header = () => {
  const {
    setIsModelOpen,
    setModalType,
    dataList,
    setDataList,
    searchQuery,
    setSearchQuery,
  } = useUserStore();

  const handleAddNew = () => {
    setIsModelOpen(true);
    setModalType("add");
  };

  return (
    <div className="flex justify-between items-center p-3 bg-gradient-to-r from-sky-800 to-sky-600 text-white shadow-md">
      <div className="flex flex-row-reverse items-center gap-3">
        <h1 className="text-2xl font-bold tracking-wide">IdentityHub</h1>
        <img
          src={image}
          alt="Logo"
          className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
        />
      </div>

      <div className="flex items-center gap-4">
        <input
          type="search"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-96 px-4 py-2 rounded-lg bg-white text-gray-800 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-sm"
        />
      </div>

      <button
        onClick={handleAddNew}
        className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-sky-900 font-semibold rounded-lg shadow-md transition"
      >
        Add
      </button>
    </div>
  );
};

export default Header;
