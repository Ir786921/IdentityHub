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

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return '👑';
      case 'moderator': return '🛡️';
      case 'user': return '👤';
      default: return '👤';
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700 border border-purple-200';
      case 'moderator': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'user': return 'bg-gray-100 text-gray-700 border border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  return (
    <div className="w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 h-[80%] overflow-hidden">
      {/* Desktop View */}
      <div className="hidden lg:block overflow-auto max-h-full">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
              <th className="p-4 xl:p-6 text-left text-xs font-bold tracking-wider text-slate-600 uppercase">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Name</span>
                </div>
              </th>
              <th className="p-4 xl:p-6 text-left text-xs font-bold tracking-wider text-slate-600 uppercase">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                  <span>Email</span>
                </div>
              </th>
              <th className="p-4 xl:p-6 text-left text-xs font-bold tracking-wider text-slate-600 uppercase">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Role</span>
                </div>
              </th>
              <th className="p-4 xl:p-6 text-left text-xs font-bold tracking-wider text-slate-600 uppercase">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Status</span>
                </div>
              </th>
              <th className="p-4 xl:p-6 text-center text-xs font-bold tracking-wider text-slate-600 uppercase">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                  <span>Actions</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredData.slice(start, end).map((item, index) => (
              <tr
                key={item.id}
                className={`transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-lg group ${
                  index % 2 === 0 
                    ? "bg-white" 
                    : "bg-gradient-to-r from-gray-50/50 to-slate-50/50"
                }`}
              >
                <td className="p-4 xl:p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3 xl:space-x-4">
                    <div className="w-10 h-10 xl:w-12 xl:h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-sm xl:text-lg shadow-lg">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-xs xl:text-sm font-semibold text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-500">Team Member</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 xl:p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                    <span className="text-xs xl:text-sm text-gray-600 truncate max-w-[150px] xl:max-w-none">{item.email}</span>
                  </div>
                </td>
                <td className="p-4 xl:p-6 border-b border-gray-100">
                  <div className={`inline-flex items-center space-x-2 px-2 xl:px-3 py-1 xl:py-2 rounded-xl text-xs font-semibold ${getRoleBadgeColor(item.role)}`}>
                    <span>{getRoleIcon(item.role)}</span>
                    <span className="capitalize">{item.role}</span>
                  </div>
                </td>
                <td className="p-4 xl:p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        item.status === "Active" ? "bg-emerald-400 animate-pulse" : "bg-red-400"
                      }`}
                    ></div>
                    <span
                      className={`px-2 xl:px-3 py-1 xl:py-2 rounded-xl text-xs font-semibold border ${
                        item.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </td>
                <td className="p-4 xl:p-6 border-b border-gray-100">
                  <div className="flex items-center justify-center space-x-2 xl:space-x-3">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="group/btn flex items-center space-x-1 xl:space-x-2 px-3 xl:px-4 py-2 text-xs font-medium text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 hover:shadow-md transform hover:scale-105 transition-all duration-200 border border-blue-100 hover:border-blue-200"
                    >
                      <svg className="w-3 h-3 xl:w-4 xl:h-4 group-hover/btn:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span className="hidden xl:inline">Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="group/btn flex items-center space-x-1 xl:space-x-2 px-3 xl:px-4 py-2 text-xs font-medium text-red-600 bg-red-50 rounded-xl hover:bg-red-100 hover:shadow-md transform hover:scale-105 transition-all duration-200 border border-red-100 hover:border-red-200"
                    >
                      <svg className="w-3 h-3 xl:w-4 xl:h-4 group-hover/btn:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span className="hidden xl:inline">Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet View */}
      <div className="lg:hidden overflow-auto max-h-full p-4 space-y-4">
        {filteredData.slice(start, end).map((item, index) => (
          <div
            key={item.id}
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
          >
           
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {item.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-500">Team Member</div>
                </div>
              </div>
              
             
              <div className="flex items-center space-x-2">
                <div
                  className={`w-3 h-3 rounded-full ${
                    item.status === "Active" ? "bg-emerald-400 animate-pulse" : "bg-red-400"
                  }`}
                ></div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>

          
            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                <span className="break-all">{item.email}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-xl text-xs font-semibold ${getRoleBadgeColor(item.role)}`}>
                    <span>{getRoleIcon(item.role)}</span>
                    <span className="capitalize">{item.role}</span>
                  </div>
                </div>
              </div>
            </div>

         
            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
              <button
                onClick={() => handleEdit(item.id)}
                className="group/btn flex items-center space-x-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 hover:shadow-md transform hover:scale-105 transition-all duration-200 border border-blue-100 hover:border-blue-200"
              >
                <svg className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Edit</span>
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="group/btn flex items-center space-x-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-xl hover:bg-red-100 hover:shadow-md transform hover:scale-105 transition-all duration-200 border border-red-100 hover:border-red-200"
              >
                <svg className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredData.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Users Found</h3>
          <p className="text-gray-500 px-4 text-center">Try adjusting your search criteria or add new users.</p>
        </div>
      )}
    </div>
  );
};

export default Main;