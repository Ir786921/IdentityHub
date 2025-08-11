import { create } from "zustand";
const data = JSON.parse(localStorage.getItem("users")) || [];

export const useUserStore = create((set) => ({
  dataList: data,
  isModelOpen: false,
  setDataList: (data) => set({ dataList: data },
   
  ),
  userInAPage: 8,
  currentPage: 1,
  setCurrentPage: (page) => set({ currentPage: page }),
  setIsModelOpen: (isOpen) => set({ isModelOpen: isOpen }),
  modalType: "add",
  currentUserId: null,
  setCurrentUserId: (id) => set({ currentUserId: id }),
  setModalType: (type) => set({ modalType: type }),
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
addUser: (user) =>
  set((state) => {
    const updatedList = [
      ...state.dataList,
      { ...user, id: state.dataList.length + 1 }
    ];
    localStorage.setItem("users", JSON.stringify(updatedList));
    return { dataList: updatedList };
  }),
deleteUser: (id) =>
  set((state) => {
    const updatedList = state.dataList.filter((user) => user.id !== id);
    localStorage.setItem("users", JSON.stringify(updatedList));
    return { dataList: updatedList };
  }),
  editUser: (id, data) =>
    set((state) => {
      const updatedList = state.dataList.map((user) =>
        user.id === id ? { ...user, ...data } : user
      )
      localStorage.setItem("users", JSON.stringify(updatedList));
      return { dataList: updatedList };
    }),
}));
