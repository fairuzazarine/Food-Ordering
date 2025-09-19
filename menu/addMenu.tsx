"use client";

import React, { useState } from "react";

interface AddMenuProps {
  onClose: () => void;
  onAdd: (newMenu: any) => void;
}

const AddMenu = ({ onClose, onAdd }: AddMenuProps) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [photo, setPhoto] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    const form = new FormData();
    form.append("name", formData.name);
    form.append("description", formData.description);
    form.append("price", formData.price);
    if (photo) {
      form.append("photo", photo);
    }

    try {
      const res = await fetch("https://learn.smktelkom-mlg.sch.id/ukl_paket1/api/menu", {
        method: "POST",
        body: form,
      });

      const result = await res.json();
      console.log("Success:", result);
      if (result.status) {
        onAdd(result.data); // data menu baru
        onClose();
      } else {
        alert("Gagal menambahkan menu.");
      }
    } catch (error) {
      console.error("Error submitting menu:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-600"
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold mb-4 text-orange-900">Tambah Menu Baru</h2>

        <div className="space-y-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nama Menu"
            className="w-full border p-2 rounded"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Deskripsi"
            className="w-full border p-2 rounded"
          />
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Harga"
            className="w-full border p-2 rounded"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full"
          />
          {photo && (
            <img
              src={URL.createObjectURL(photo)}
              alt="Preview"
              className="w-24 h-24 object-cover rounded"
            />
          )}
          <button
            onClick={handleSubmit}
            className="bg-orange-700 text-white px-4 py-2 rounded hover:bg-orange-800"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMenu;
