"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DataTable from "@/components/common/DataTable";
import PeriodFilter from "@/components/common/PeriodFilter";
import AddServiceTypeModal from "@/components/modals/AddServiceTypeModal";
import { ServiceType } from "@/lib/types";
import axios from "axios";
import { GET_SERVICE_TYPE_MASTER_PATH } from "@/app/api/apiPath";

const MOCK_SERVICE_TYPES: ServiceType[] = [
  {
    id: "1",
    name: "3PL Services",
    description:
      "Third-party logistics services including warehousing and distribution",
  },
  {
    id: "2",
    name: "Warehouse Space",
    description: "Leased warehouse space rental",
  },
  {
    id: "3",
    name: "Manpower Provided",
    description: "Labor services for warehouse operations",
  },
  {
    id: "4",
    name: "MHE Rented",
    description: "Material handling equipment rental",
  },
  {
    id: "5",
    name: "Adhoc Manpower",
    description: "On-demand temporary manpower services",
  },
  {
    id: "6",
    name: "Transportation",
    description: "Transportation and logistics services",
  },
  {
    id: "7",
    name: "Telecom I&C",
    description: "Telecommunications infrastructure and connectivity",
  },
];

export default function ServiceTypeMasterPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState("monthly");
  const [metrics, setMetrics] = useState<any[]>([]);


  useEffect(() => {
  const fetchMetrics = async () => {
    try {
      const res = await axios.get(GET_SERVICE_TYPE_MASTER_PATH);
      console.log("Fetched metrics:", res.data);
      setMetrics(res.data);
    } catch (err) {
      console.error("Error fetching metrics:", err);
    }
  };

  fetchMetrics();
}, []);

  const handleAddServiceType = (data: any) => {
    console.log("New service type:", data);
    alert("Service type added successfully!");
    setIsModalOpen(false);
  };

  const columns = [
    { key: "name" as const, label: "Service Type" },
    { key: "description" as const, label: "Description" },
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
          <h2 className="text-2xl font-bold text-gray-800">
            Service Type Master
          </h2>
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
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Warehouse Master
          </Link>
          <Link
            href="/master/service-types"
            className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold"
          >
            Service Type Master
          </Link>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Filter Section */}
          <div className="mb-8 pb-6 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-600 mb-3">
              # SERVICE TYPE VIEW
            </p>
            {/* <PeriodFilter onFilterChange={setFilter} currentPeriod={filter} /> */}
          </div>

          <div className="mb-6 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">
              Service Type Records
            </h3>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors"
            >
              + Add Service Type
            </button>
          </div>

          <DataTable
            data={MOCK_SERVICE_TYPES}
            columns={columns}
            onRowClick={(serviceType) =>
              console.log("Selected service type:", serviceType)
            }
          />
        </div>

        {/* Modal */}
        <AddServiceTypeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddServiceType}
        />
      </div>
    </div>
  );
}
