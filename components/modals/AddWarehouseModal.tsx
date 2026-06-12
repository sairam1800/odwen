"use client";

import { useState } from "react";

interface AddWarehouseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export default function AddWarehouseModal({
  isOpen,
  onClose,
  onSubmit,
}: AddWarehouseModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    totalSize: "",
    bookedSize: "",
    ratePerSqft: "",
    owner: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.totalSize ||
      !formData.bookedSize ||
      !formData.ratePerSqft ||
      !formData.owner
    ) {
      alert("All fields are required");
      return;
    }
    onSubmit(formData);
    setFormData({
      name: "",
      totalSize: "",
      bookedSize: "",
      ratePerSqft: "",
      owner: "",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full mx-4 p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Add New Warehouse
          </h2>
          <p className="text-xs text-red-600 mt-2 font-semibold">
            * All fields are required
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              WH Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Mumbai Central WH"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Total Size (sqft) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="totalSize"
              value={formData.totalSize}
              onChange={handleChange}
              placeholder="e.g., 50000"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Booked Size (sqft) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="bookedSize"
              value={formData.bookedSize}
              onChange={handleChange}
              placeholder="e.g., 35000"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Rate per sqft <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="ratePerSqft"
              value={formData.ratePerSqft}
              onChange={handleChange}
              placeholder="e.g., 25"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              WH Owner <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="owner"
              value={formData.owner}
              onChange={handleChange}
              placeholder="e.g., ABC Logistics"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 rounded-lg transition-all transform hover:scale-105"
            >
              Add Warehouse
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
