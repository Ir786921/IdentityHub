import image from "../assets/logo.png";
import { useUserStore } from "../Utils/ZustabdStore";
const Header = () => {
  const {
    setIsModelOpen,
    setModalType,
    searchQuery,
    setSearchQuery,
  } = useUserStore();

  const handleAddNew = () => {
    setIsModelOpen(true);
    setModalType("add");
  };

  return (
    <>
    <div className="flex justify-between items-center p-3 bg-gradient-to-r from-sky-800 to-sky-600 text-white shadow-md">
      <div className="flex flex-row-reverse items-center gap-3">
        <h1 className="text-2xl font-bold tracking-wide">IdentityHub</h1>
        <img
          src={image}
          alt="Logo"
          className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
        />
      </div>

<div className="hidden sm:flex sm:flex-row items-center gap-4">       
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
        className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-gray-900 font-bold rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-amber-500/25 active:scale-95"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

        <div className="relative flex items-center space-x-2">
          <svg
            className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          <span>Add User</span>
        </div>

        <div className="absolute inset-0 rounded-2xl opacity-0 group-active:opacity-30 bg-white transition-opacity duration-150"></div>
      </button>
    </div>
    <div className="sm:hidden flex sm:flex-row items-center gap-4 w-full">       
  <input
          type="search"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-6 py-3 rounded-md bg-white text-gray-800 placeholder-gray-500 border border-gray-300 focus:outline-none  shadow-sm"
        />
      </div>
    </>
  );
};

export default Header;
