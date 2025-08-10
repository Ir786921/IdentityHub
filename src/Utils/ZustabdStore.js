import { create } from "zustand";
import data from "../Utils/data.util.json";

export const useUserStore = create((set) => ({
  dataList: data,
  isModelOpen: false,
  setDataList: (data) => set({ dataList: data }),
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
    set((state) => ({
      dataList: [...state.dataList, { ...user, id: state.dataList.length + 1 }],
    })),
  deleteUser: (id) =>
    set((state) => ({
      dataList: state.dataList.filter((user) => user.id !== id),
    })),
  editUser: (id, data) =>
    set((state) => ({
      dataList: state.dataList.map((user) =>
        user.id === id ? { ...user, ...data } : user
      ),
    })),
}));
