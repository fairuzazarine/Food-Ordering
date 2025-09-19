// app/manager/menu/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import AddMenu from "./addMenu";

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState([
    {
      name: "Brownies",
      description: "Coklat lumer",
      price: 15000,
      photo: "",
    },
  ]);
  const [showModal, setShowModal] = useState(false);

  const handleAddMenu = (newMenu: typeof menuItems[0]) => {
    setMenuItems((prev) => [...prev, newMenu]);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-orange-900">Daftar Menu</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-orange-700 text-white px-4 py-2 rounded"
        >
          + Tambah Menu
        </button>
      </div>

      <table className="table-auto w-full border-collapse border border-black-300">
        <thead>
          <tr className="bg-orange-700 text-white">
            <th className="border border-black-300 px-4 py-2 text-left">Foto</th>
            <th className="border border-black-300 px-4 py-2 text-left">Nama</th>
            <th className="border border-black-300 px-4 py-2 text-left">Deskripsi</th>
            <th className="border border-black-300 px-4 py-2 text-right">Harga</th>
          </tr>
        </thead>
        <tbody>
          {menuItems.map((item, index) => (
            <tr key={index} className="hover:bg-orange-100">
              <td className="border border-black-300 px-4 py-2">
                {item.photo ? (
                  <Image
                    src={item.photo}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="object-cover rounded"
                  />
                ) : (
                  <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center text-xs text-gray-500 rounded">
                    No Image
                  </div>
                )}
              </td>
              <td className="border border-black-300 px-4 py-2">{item.name}</td>
              <td className="border border-black-300 px-4 py-2">{item.description}</td>
              <td className="border border-black-300 px-4 py-2 text-right">
                Rp {item.price.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <AddMenu onClose={() => setShowModal(false)} onAdd={handleAddMenu} />
      )}
    </div>
  );
};

export default MenuPage;
