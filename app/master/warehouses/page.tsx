"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DataTable from "@/components/common/DataTable";
import PeriodFilter from "@/components/common/PeriodFilter";
import AddWarehouseModal from "@/components/modals/AddWarehouseModal";
import { Warehouse } from "@/lib/types";
import axios from "axios";
import { GET_WAREHOUSE_MASTER_PATH } from "@/app/api/apiPath";

const MOCK_WAREHOUSES: Warehouse[] = [
  {
    id: "1",
    name: "Mumbai Central WH",
    totalSize: 50000,
    bookedSize: 35000,
    ratePerSqft: 25,
    owner: "ABC Logistics",
    active: true,
    leaseStart: new Date("2023-01-01"),
    leaseEnd: new Date("2026-01-01"),
    capexDetails: "HVAC System Upgrade",
    capexYear: 2024,
  },
  {
    id: "2",
    name: "Delhi North WH",
    totalSize: 30000,
    bookedSize: 20000,
    ratePerSqft: 20,
    owner: "XYZ Storage",
    active: true,
    leaseStart: new Date("2023-06-15"),
    leaseEnd: new Date("2026-06-15"),
    capexDetails: "Racking System Installation",
    capexYear: 2023,
  },
  {
    id: "3",
    name: "Bangalore Tech Park",
    totalSize: 100000,
    bookedSize: 75000,
    ratePerSqft: 30,
    owner: "TechReal Estate",
    active: false,
    leaseStart: new Date("2022-01-01"),
    leaseEnd: new Date("2025-01-01"),
  },
];

export default function WarehouseMasterPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState("monthly");
  const [metrics, setMetrics] = useState<any[]>([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get(GET_WAREHOUSE_MASTER_PATH);
        console.log("Fetched metrics:", res.data);
        setMetrics(res.data);
      } catch (err) {
        console.error("Error fetching metrics:", err);
      }
    };

    fetchMetrics();
  }, []);

  const handleAddWarehouse = (data: any) => {
    console.log("New warehouse:", data);
    alert("Warehouse added successfully!");
    setIsModalOpen(false);
  };

  const columns = [
    { key: "name" as const, label: "WH Name" },
    {
      key: "totalSize" as const,
      label: "Total Size",
      render: (value: number) => `${value.toLocaleString()} sqft`,
    },
    {
      key: "bookedSize" as const,
      label: "Booked Size",
      render: (value: number) => `${value.toLocaleString()} sqft`,
    },
    {
      key: "ratePerSqft" as const,
      label: "Rate per sqft",
      render: (value: number) => `$${value}`,
    },
    { key: "owner" as const, label: "WH Owner" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-semibold mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-blue-600 mb-2">MASTER</h1>
          <h2 className="text-2xl font-bold text-gray-800">Warehouse Master</h2>
        </div>

        {/* Master Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <Link
            href="/master/customers"
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Customer Master
          </Link>
          <Link
            href="/master/warehouses"
            className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold"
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

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Filter Section */}
          <div className="mb-8 pb-6 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-600 mb-3">
              # WAREHOUSE X CUSTOMER VIEW
            </p>
            {/* <PeriodFilter onFilterChange={setFilter} currentPeriod={filter} /> */}
          </div>

          <div className="mb-6 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">
              Warehouse Records
            </h3>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors"
            >
              + Add Warehouse
            </button>
          </div>

          <DataTable
            data={MOCK_WAREHOUSES}
            columns={columns}
            onRowClick={(warehouse) =>
              console.log("Selected warehouse:", warehouse)
            }
          />
        </div>

        {/* Modal */}
        <AddWarehouseModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddWarehouse}
        />
      </div>
    </div>
  );
}
