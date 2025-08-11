import { useUserStore } from "../Utils/ZustabdStore";

const Pagination = () => {
  const { dataList, userInAPage, currentPage, setCurrentPage } = useUserStore();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleNext = () => {
    if (currentPage < Math.ceil(dataList.length / userInAPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="flex items-center justify-center p-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-3 flex items-center space-x-2">
        {/* Previous Button */}
        <button
          disabled={currentPage === 1}
          className={`group flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 transform ${
            currentPage === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg hover:scale-105 active:scale-95"
          }`}
          onClick={() => handlePrev()}
        >
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              currentPage === 1 ? "" : "group-hover:-translate-x-1"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Previous</span>
        </button>

        {/* Page Number Buttons */}
        {dataList
          .slice(0, Math.ceil(dataList.length / userInAPage))
          .map((item, index) => (
            <button
              className={`relative px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-110 ${
                item.id === currentPage
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg scale-110"
                  : "bg-gray-100 text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white hover:shadow-md"
              }`}
              key={index}
              onClick={() => handlePageChange(item.id)}
            >
              {item.id === currentPage && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl blur opacity-60 animate-pulse"></div>
              )}
              <span className="relative z-10">{item?.id}</span>
            </button>
          ))}

        {/* Next Button */}
        <button
          disabled={currentPage === Math.ceil(dataList.length / userInAPage)}
          className={`group flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 transform ${
            currentPage === Math.ceil(dataList.length / userInAPage)
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg hover:scale-105 active:scale-95"
          }`}
          onClick={() => handleNext()}
        >
          <span>Next</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              currentPage === dataList.length ? "" : "group-hover:translate-x-1"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
