"use client";

import React, { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Plus, Trash2, Pencil } from "lucide-react";

const UserPage = () => {
  const [users, setUsers] = useState([
    {
      id: "BK001",
      name: "Mrs. Chika",
      menu: "brownies",
      date: "2025-01-22",
      status: "Completed",
    },
    {
      id: "BK002",
      name: "Mr. Angga",
      menu: "cookies",
      date: "2025-01-22",
      status: "Completed",
    },
    {
      id: "BK003",
      name: "Mrs. Sheila",
      menu: "Donat",
      date: "2025-01-22",
      status: "Completed",
    },
    {
      id: "BK004",
      name: "Mr. Yunanda",
      menu: "Mochi",
      date: "2025-01-22",
      status: "Completed",
    },
    {
      id: "BK005",
      name: "Mrs. Shafa",
      menu: "Terbul",
      date: "2025-01-22",
      status: "Completed",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [userForm, setUserForm] = useState({
    name: "",
    menu: "",
    date: "",
    status: "Completed",
  });

  const openAddModal = () => {
    setEditMode(false);
    setUserForm({ name: "", menu: "", date: "", status: "Completed" });
    setShowModal(true);
  };

  const openEditModal = (index: number) => {
    setEditMode(true);
    setEditIndex(index);
    const user = users[index];
    setUserForm({
      name: user.name,
      menu: user.menu,
      date: user.date,
      status: user.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editMode && editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = { ...updatedUsers[editIndex], ...userForm };
      setUsers(updatedUsers);
    } else {
      const newId = `BK${(users.length + 1).toString().padStart(3, "0")}`;
      const newUser = { ...userForm, id: newId };
      setUsers([...users, newUser]);
    }

    setShowModal(false);
    setUserForm({ name: "", menu: "", date: "", status: "Completed" });
    setEditIndex(null);
  };

  const handleDelete = (index: number) => {
    if (confirm("Yakin ingin menghapus user ini?")) {
      const updatedUsers = users.filter((_, i) => i !== index);
      setUsers(updatedUsers);
    }
  };

  return (
    <section className="mt-8 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold text-orange-900">Our Highlight</h2>
        <button
          onClick={openAddModal}
          className="bg-orange-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Plus size={18} />
          Add User
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="table-auto w-full bg-white shadow-md rounded-lg">
          <thead className="bg-gray-100 text-blue-400 uppercase text-sm leading-normal">
            <tr>
              <th className="text-orange-900 py-3 px-6 text-left">Pre Order ID</th>
              <th className="text-orange-900 py-3 px-6 text-left">Customer Name</th>
              <th className="text-orange-900 py-3 px-6 text-left">Menu</th>
              <th className="text-orange-900 py-3 px-6 text-center">Date</th>
              <th className="text-orange-900 py-3 px-6 text-center">Status</th>
              <th className="text-orange-900 py-3 px-6 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {users.map((user, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left">{user.id}</td>
                <td className="py-3 px-6 text-left">{user.name}</td>
                <td className="py-3 px-6 text-left">{user.menu}</td>
                <td className="py-3 px-6 text-center">{user.date}</td>
                <td className="py-3 px-6 text-center">
                  <span className="bg-green-200 text-green-600 py-1 px-3 rounded-full text-xs">
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center flex justify-center gap-2">
                  <button
                    onClick={() => openEditModal(index)}
                    className="text-blue-500 hover:text-blue-700"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={showModal} onClose={() => setShowModal(false)} className="fixed z-50 inset-0 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen p-4">
          <Dialog.Panel className="bg-white rounded-lg p-6 shadow-lg w-full max-w-md">
            <Dialog.Title className="text-lg font-bold mb-4 text-orange-800">
              {editMode ? "Edit User" : "Add New User"}
            </Dialog.Title>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Customer Name"
                value={userForm.name}
                onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                className="w-full border border-gray-300 p-2 rounded"
              />
              <input
                type="text"
                placeholder="Menu"
                value={userForm.menu}
                onChange={(e) => setUserForm({ ...userForm, menu: e.target.value })}
                className="w-full border border-gray-300 p-2 rounded"
              />
              <input
                type="date"
                value={userForm.date}
                onChange={(e) => setUserForm({ ...userForm, date: e.target.value })}
                className="w-full border border-gray-300 p-2 rounded"
              />
              <button
                onClick={handleSave}
                className="bg-orange-600 text-white px-4 py-2 rounded w-full"
              >
                {editMode ? "Update" : "Save"}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
};

export default UserPage;
