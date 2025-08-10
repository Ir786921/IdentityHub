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
    <div className=" flex items-center justify-center p-4">
      <button
        disabled={currentPage === 1}
        className="cursor-pointer px-4 py-2 mx-1 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
        onClick={() => handlePrev()}
      >
        Previous
      </button>
      {dataList.map((item, index) => {
        return (
          <>
            <button
              className={`cursor-pointer px-4 py-2 mx-1 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition ${
                item.id === currentPage ? "border-4 border-black" : ""
              }`}
              key={index}
              onClick={() => handlePageChange(item.id)}
            >
              {item?.id}
            </button>
          </>
        );
      })}
      <button
        disabled={currentPage === dataList.length}
        className="cursor-pointer px-4 py-2 mx-1 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
        onClick={() => handleNext()}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
