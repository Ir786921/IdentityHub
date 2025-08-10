import { useEffect, useState } from "react";
import { useUserStore } from "../Utils/ZustabdStore";

export default function UserModals({ type }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const {
    setIsModelOpen,
    addUser,
    deleteUser,
    currentUserId,
    editUser,
    dataList,
  } = useUserStore();

  useEffect(() => {
    if (type === "edit") {
      let data = dataList.find((user) => user.id === currentUserId);
      setFormData({
        name: data.name,
        email: data.email,
        role: data.role,
        status: data.status,
      });
    }
  }, []);

  return (
    <>
      {/* ADD USER MODAL */}
      {type === "add" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Add New User</h2>
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            />
            <select
              name="role"
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
              <option value="user">User</option>
            </select>
            <select
              name="status"
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModelOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  addUser(formData);
                  setIsModelOpen(false);
                }}
                className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT USER MODAL */}
      {type === "edit" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
              <option value="user">User</option>
            </select>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModelOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  editUser(currentUserId, formData);
                  setIsModelOpen(false);
                }}
                className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE USER MODAL */}
      {type === "delete" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-80 shadow-lg text-center">
            <h2 className="text-lg font-bold mb-4">Delete User?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this user?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setIsModelOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteUser(currentUserId);
                  setIsModelOpen(false);
                }}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
