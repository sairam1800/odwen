
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PeriodFilter from "@/components/common/PeriodFilter";
import { CustomerServiceMetrics } from "@/lib/types";
import axios from "axios";
import { GET_CUSTOMER_SERVICE_PATH}  from "../../api/apiPath";

type ServiceMetric = {
  name: string;
  revenue?: number;
  grossMargin?: number;
  gmPercentage?: number;
};

type MetricWithId = CustomerServiceMetrics & { 
  id: string;
  services: ServiceMetric[];
};

//demo data - to be removed when API is integrated
const MOCK_METRICS: MetricWithId[] = [
  {
    id: "1",
    customerId: "1",
    customerName: "Netfra Private Limited",
    revenue: 150000,
    grossMargin: 45000,
    gmPercentage: 30,
    qoqChange: 25,
    warehouseCount: 3,
    warehouseQoQChange: 10,
    services: [
      { name: "Warehouse [3PL]", revenue: 150000, grossMargin: 45000, gmPercentage: 30 },
      { name: "Warehouse [space-only]" },
      { name: "Transportation", revenue: 0 },
      { name: "Telecom I&C" }
    ]
  },
  {
    id: "2",
    customerId: "2",
    customerName: "TechCorp India",
    revenue: 200000,
    grossMargin: 70000,
    gmPercentage: 35,
    qoqChange: -15,
    warehouseCount: 5,
    warehouseQoQChange: 5,
    services: [
      { name: "Warehouse [3PL]", revenue: 180000, grossMargin: 65000, gmPercentage: 36 },
      { name: "Transportation", revenue: 20000, grossMargin: 5000, gmPercentage: 25 }
    ]
  },
  {
    id: "3",
    customerId: "3",
    customerName: "Global Trade Ltd",
    revenue: 100000,
    grossMargin: 25000,
    gmPercentage: 25,
    qoqChange: 45,
    warehouseCount: 2,
    warehouseQoQChange: -20,
    services: [
      { name: "Warehouse [space-only]", revenue: 100000, grossMargin: 25000, gmPercentage: 25 }
    ]
  },
];

export default function CustomerServiceAnalyticsPage() {
  const [filter, setFilter] = useState("monthly");
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [metrics, setMetrics] = useState<MetricWithId[]>([]);


useEffect(() => {
  const fetchMetrics = async () => {
    try {
      const res = await axios.get(GET_CUSTOMER_SERVICE_PATH);
      console.log("Fetched metrics:", res.data);
      setMetrics(res.data);
    } catch (err) {
      console.error("Error fetching metrics:", err);
    }
  };

  fetchMetrics();
}, []);
  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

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
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold text-blue-600">
              CUSTOMER X SERVICE TYPE VIEW
            </h1>
            <div className="text-right">
               <span className="font-bold text-xl block">$<span className="text-gray-400 mx-1">↔</span>Rs</span>
               <span className="text-xs text-gray-500">I should get option to change exchange rate</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <Link
            href="/analytics/customer-service"
            className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold"
          >
            Customer x Service Type
          </Link>
          <Link
            href="/analytics/warehouse-customer"
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Warehouse x Customer
          </Link>
        </div>

        <div className="mb-8 pb-6 border-b border-gray-200">
          <p className="text-sm font-semibold text-gray-600 mb-3">
            # FILTER BY PERIOD
          </p>
          <PeriodFilter onFilterChange={setFilter} currentPeriod={filter} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300">
              FINANCIALS
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-semibold text-gray-800">$650,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GM</span>
                <span className="font-semibold text-gray-800">
                  $195,000 | 30%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ΔQoQ %</span>
                <span className="font-semibold text-green-600">+18.3%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300">
              WAREHOUSES
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600"># of WHs</span>
                <span className="font-semibold text-gray-800">10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ΔQoQ %</span>
                <span className="font-semibold text-red-600">-1.7%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 bg-white">
                  <th className="p-4"></th>
                  <th colSpan={2} className="p-4 font-bold text-gray-900 border-l border-gray-300 text-center uppercase tracking-wider">
                    Financials
                  </th>
                  <th colSpan={1} className="p-4 font-bold text-gray-900 border-l border-gray-300 text-center uppercase tracking-wider">
                    Warehouses
                  </th>
                </tr>
                <tr className="border-b-2 border-gray-300 bg-gray-50 text-xs uppercase tracking-wider text-gray-700 font-bold">
                  <th className="px-6 py-4"></th>
                  <th className="px-6 py-4 border-l border-gray-300">Revenue</th>
                  <th className="px-6 py-4">GM</th>
                  <th className="px-6 py-4 border-l border-gray-300"># of WHs</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_METRICS.map((metric) => (
                  <React.Fragment key={metric.id}>
                    {/* Main Customer Row */}
                    <tr 
                      className={`border-t border-gray-300 bg-white cursor-pointer hover:bg-gray-50 transition-colors ${expandedRows[metric.id] ? 'bg-blue-50/30' : ''}`}
                      onClick={() => toggleRow(metric.id)}
                    >
                      <td className="px-6 py-4 font-bold text-gray-900 text-base whitespace-nowrap flex items-center">
                        {/* Lighter Arrow */}
                        <span className="text-gray-400 mr-2 w-4 inline-block text-center text-xs">
                          {expandedRows[metric.id] ? '▼' : '▶'}
                        </span>
                        <span className="text-gray-400 mr-3">#{metric.customerId}</span>
                        {metric.customerName}
                      </td>
                      {/* Darker/Brighter Values */}
                      <td className="px-6 py-4 border-l border-gray-300 text-sm font-semibold text-gray-900">
                        ${metric.revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        ${metric.grossMargin.toLocaleString()} | {metric.gmPercentage}%
                      </td>
                      <td className="px-6 py-4 border-l border-gray-300 text-sm font-semibold text-gray-900">
                        {metric.warehouseCount}
                      </td>
                    </tr>
                    
                    {/* Nested Service Rows */}
                    {expandedRows[metric.id] && metric.services.map((service, sIdx) => (
                      <tr key={`${metric.id}-service-${sIdx}`} className="bg-gray-50/50 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-3 pl-16 text-sm font-medium text-gray-700">
                          {service.name}
                        </td>
                        <td className="px-6 py-3 border-l border-gray-300 text-sm font-medium text-gray-700">
                          {service.revenue !== undefined ? `$${service.revenue.toLocaleString()}` : ""}
                        </td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-700">
                          {service.grossMargin !== undefined ? `$${service.grossMargin.toLocaleString()} | ${service.gmPercentage}%` : ""}
                        </td>
                        <td className="px-6 py-3 border-l border-gray-300"></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

