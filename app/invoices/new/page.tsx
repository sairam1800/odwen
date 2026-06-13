"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { InvoiceItem } from "@/lib/types";
import axios from "axios";
import { GET_INVOICE_PATH } from "@/app/api/apiPath";

export default function NewInvoicePage() {
  const [invoiceId, setInvoiceId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [warehouse, setWarehouse] = useState("");
  const [invoiceType, setInvoiceType] = useState("customer");
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: "", serviceType: "", amount: 0, quantity: 1, total: 0 },
  ]);
  const [totalValue, setTotalValue] = useState(0);

const [metrics, setMetrics] = useState<any[]>([]);



  useEffect(() => {
  const fetchMetrics = async () => {
    try {
      const res = await axios.get(GET_INVOICE_PATH);
      console.log("Fetched metrics:", res.data);
      setMetrics(res.data);
    } catch (err) {
      console.error("Error fetching metrics:", err);
    }
  };

  fetchMetrics();
}, []);

  const handleAddItem = () => {
    setItems([
      ...items,
      { description: "", serviceType: "", amount: 0, quantity: 1, total: 0 },
    ]);
  };

  const handleItemChange = (
    index: number,
    field: keyof InvoiceItem,
    value: any,
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };

    if (field === "amount" || field === "quantity") {
      newItems[index].total =
        (newItems[index].amount || 0) * (newItems[index].quantity || 1);
    }

    setItems(newItems);

    const sum = newItems.reduce((acc, item) => acc + (item.total || 0), 0);
    setTotalValue(sum);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      invoiceId,
      customerName,
      warehouse,
      invoiceType,
      items,
      totalValue,
    });
    alert("Invoice submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium text-sm mb-6 inline-flex items-center gap-2 transition-colors"
          >
            ← Back to Invoices
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
            Create New Invoice
          </h1>
          <p className="text-lg text-gray-600 mt-3">
            Fill in the details below to create and upload a new invoice
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Header Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-8">
              Invoice Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Invoice ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={invoiceId}
                  onChange={(e) => setInvoiceId(e.target.value)}
                  placeholder="e.g., INV-2026-001"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-base placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Invoice Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={invoiceType}
                  onChange={(e) => setInvoiceType(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-base font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                >
                  <option value="customer">Customer Invoice</option>
                  <option value="vendor">Vendor Invoice</option>
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Customer Name <span className="text-red-500">*</span>
                </label>
                <select
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-base font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                >
                  <option value="">Select from Master</option>
                  <option value="Netfra Private Limited">
                    Netfra Private Limited
                  </option>
                  <option value="TechCorp India">TechCorp India</option>
                  <option value="Global Trade Ltd">Global Trade Ltd</option>
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Warehouse <span className="text-red-500">*</span>
                </label>
                <select
                  value={warehouse}
                  onChange={(e) => setWarehouse(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-base font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                >
                  <option value="">Select from Master</option>
                  <option value="WH-001">Mumbai Central WH</option>
                  <option value="WH-002">Delhi North WH</option>
                  <option value="WH-003">Bangalore Tech Park</option>
                </select>
              </div>
            </div>
          </div>

          {/* Items Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Invoice Line Items
              </h2>
              <p className="text-sm text-gray-600">
                Add the services and charges for this invoice
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-50">
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                      Description
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                      Service Type
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">
                      Qty.
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {items.map((item, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-blue-50 transition-colors"
                    >
                      <td className="px-6 py-5">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) =>
                            handleItemChange(idx, "description", e.target.value)
                          }
                          placeholder="Service description"
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                      </td>
                      <td className="px-6 py-5">
                        <select
                          value={item.serviceType}
                          onChange={(e) =>
                            handleItemChange(idx, "serviceType", e.target.value)
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                        >
                          <option value="">Select type</option>
                          <option value="3PL">3PL Services</option>
                          <option value="Warehouse">Warehouse Space</option>
                          <option value="Manpower">Manpower</option>
                          <option value="MHE">MHE Rental</option>
                          <option value="Transport">Transportation</option>
                        </select>
                      </td>
                      <td className="px-6 py-5">
                        <input
                          type="number"
                          step="0.01"
                          value={item.amount}
                          onChange={(e) =>
                            handleItemChange(
                              idx,
                              "amount",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                          placeholder="0.00"
                          className="w-full text-right px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                      </td>
                      <td className="px-6 py-5">
                        <input
                          type="number"
                          step="0.01"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(
                              idx,
                              "quantity",
                              parseFloat(e.target.value) || 1,
                            )
                          }
                          placeholder="1"
                          className="w-full text-center px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-gray-900 text-sm placeholder-gray-500 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="text-sm font-bold text-gray-900">
                          ₹
                          {(item.total || 0).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={handleAddItem}
              className="mt-6 px-6 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 font-semibold rounded-lg transition-colors text-sm"
            >
              + Add Another Row
            </button>
          </div>

          {/* Total Section */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">
                  Invoice Total
                </p>
                <p className="text-4xl font-bold text-gray-900">
                  ₹
                  {totalValue.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600 mb-2">
                  Items: {items.length}
                </p>
                <p className="text-sm font-medium text-gray-700">
                  {items.filter((i) => i.description).length} filled
                </p>
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <label className="block text-sm font-semibold text-gray-900 mb-4">
              Attach Invoice Document
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer">
              <input
                type="file"
                className="hidden"
                id="file-input"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
              />
              <label htmlFor="file-input" className="cursor-pointer block">
                <p className="text-sm font-semibold text-gray-900 mb-1">
                  Choose file or drag and drop
                </p>
                <p className="text-xs text-gray-600">
                  PDF, DOC, XLS, JPG, PNG up to 10MB
                </p>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            CONFIRM & UPLOAD INVOICE
          </button>
        </form>
      </div>
    </div>
  );
}
