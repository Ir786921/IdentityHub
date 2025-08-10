import { useUserStore } from "../Utils/ZustabdStore";
const Main = () => {
  const {
    setIsModelOpen,
    setModalType,
    dataList,
    setCurrentUserId,
    userInAPage,
    currentPage,
    searchQuery,
  } = useUserStore();

  const handleDelete = (id) => {
    setIsModelOpen(true);
    setCurrentUserId(id);
    setModalType("delete");
  };

  const handleEdit = (id) => {
    setIsModelOpen(true);
    setCurrentUserId(id);
    setModalType("edit");
  };

  const start = (currentPage - 1) * userInAPage;
  const end = start + userInAPage;

  const filteredData = dataList.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-white/70 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200 h-[80%]">
      <table className="w-full border-collapse p-4">
        <thead>
          <tr className="bg-gradient-to-r from-amber-100 to-amber-200 text-left">
            <th className="p-4 text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-300">
              Name
            </th>
            <th className="p-4 text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-300">
              Email
            </th>
            <th className="p-4 text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-300">
              Role
            </th>
            <th className="p-4 text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-300">
              Status
            </th>
            <th className="p-4 text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-300 text-center">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.slice(start, end).map((item, index) => (
            <tr
              key={item.id}
              className={`transition-colors duration-200 ${
                index % 2 === 0 ? "bg-white" : "bg-amber-50"
              } hover:bg-amber-100`}
            >
              <td className="p-4 text-sm text-gray-800 border-b border-gray-200">
                {item.name}
              </td>
              <td className="p-4 text-sm text-gray-600 border-b border-gray-200">
                {item.email}
              </td>
              <td className="p-4 text-sm font-medium text-gray-700 border-b border-gray-200">
                {item.role}
              </td>
              <td className="p-4 border-b border-gray-200">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </td>
              <td className="p-4 flex items-center justify-center gap-2 border-b border-gray-200">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200 transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-red-600 bg-red-100 rounded-full hover:bg-red-200 transition"
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Main;
