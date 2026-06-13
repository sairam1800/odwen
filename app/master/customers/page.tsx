
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DataTable from "@/components/common/DataTable";
import AddCustomerModal from "@/components/modals/AddCustomerModal";
import { Customer } from "@/lib/types";
import axios from "axios";
import { GET_CUSTOMER_MASTER_PATH } from "@/app/api/apiPath";

const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "1",
    name: "Netfra Private Limited",
    industry: "Logistics",
    revenue: 150000,
    status: "active",
    leaseStart: new Date("2023-01-01"),
  },
  {
    id: "2",
    name: "TechCorp India",
    industry: "Technology",
    revenue: 200000,
    status: "active",
    leaseStart: new Date("2023-06-15"),
  },
  {
    id: "3",
    name: "Global Trade Ltd",
    industry: "E-commerce",
    revenue: 100000,
    status: "inactive",
    leaseStart: new Date("2022-01-01"),
  },
];

export default function CustomerMasterPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [metrics, setMetrics] = useState<any[]>([]);


  useEffect(() => {
  const fetchMetrics = async () => {
    try {
      const res = await axios.get( GET_CUSTOMER_MASTER_PATH);
      console.log("Fetched metrics:", res.data);
      setMetrics(res.data);
    } catch (err) {
      console.error("Error fetching metrics:", err);
    }
  };

  fetchMetrics();
}, []);

  const handleAddCustomer = (data: any) => {
    console.log("New customer:", data);
    alert("Customer added successfully!");
    setIsModalOpen(false);
  };

  const columns = [
    { key: "name" as const, label: "Name of Customer" },
    { key: "industry" as const, label: "Industry" },
    {
      key: "revenue" as const,
      label: "Revenue of Customer",
      render: (value: number) => `$${value.toLocaleString()}`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-semibold mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-blue-600 mb-2">MASTER</h1>
          <h2 className="text-2xl font-bold text-gray-800">Customer Master</h2>
        </div>

        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <Link
            href="/master/customers"
            className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold"
          >
            Customer Master
          </Link>
          <Link
            href="/master/warehouses"
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Warehouse Master
          </Link>
          <Link
            href="/master/service-types"
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Service Type Master
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-8 pb-6 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-600 mb-3">
              # CUSTOMER X SERVICE TYPE VIEW
            </p>
          </div>

          <div className="mb-6 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">
              Customer Records
            </h3>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors"
            >
              + Add Customer
            </button>
          </div>

          <DataTable
            data={MOCK_CUSTOMERS}
            columns={columns}
            onRowClick={(customer) =>
              console.log("Selected customer:", customer)
            }
          />
        </div>

        <AddCustomerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddCustomer}
        />
      </div>
    </div>
  );
}