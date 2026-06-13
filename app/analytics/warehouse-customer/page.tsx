"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PeriodFilter from "@/components/common/PeriodFilter";
import { WarehouseCustomerMetrics } from "@/lib/types";
import axios from "axios";
import { GET_WAREHOUSE_CUSTOMER_PATH } from "@/app/api/apiPath";

type CustomerMetric = {
  name: string;
  revenue?: number;
  grossMargin?: number;
  gmPercentage?: number;
};

type MetricWithId = WarehouseCustomerMetrics & {
  id: string;
  customers: CustomerMetric[];
};

const MOCK_METRICS: MetricWithId[] = [
  {
    id: "1",
    warehouseId: "1",
    warehouseName: "Mumbai Central WH",
    revenue: 100000,
    grossMargin: 30000,
    gmPercentage: 30,
    qoqChange: 20,
    space: 35000,
    industry: "Logistics",
    customers: [
      { name: "Netfra", revenue: 60000, grossMargin: 18000, gmPercentage: 30 },
      {
        name: "Customer 2",
        revenue: 40000,
        grossMargin: 12000,
        gmPercentage: 30,
      },
    ],
  },
  {
    id: "2",
    warehouseId: "2",
    warehouseName: "Delhi North WH",
    revenue: 75000,
    grossMargin: 18750,
    gmPercentage: 25,
    qoqChange: -10,
    space: 20000,
    industry: "Technology",
    customers: [
      {
        name: "TechCorp India",
        revenue: 75000,
        grossMargin: 18750,
        gmPercentage: 25,
      },
    ],
  },
  {
    id: "3",
    warehouseId: "3",
    warehouseName: "Bangalore Tech Park",
    revenue: 125000,
    grossMargin: 43750,
    gmPercentage: 35,
    qoqChange: 35,
    space: 75000,
    industry: "E-commerce",
    customers: [
      {
        name: "Global Trade Ltd",
        revenue: 125000,
        grossMargin: 43750,
        gmPercentage: 35,
      },
    ],
  },
];

export default function WarehouseCustomerAnalyticsPage() {
  const [filter, setFilter] = useState("monthly");
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [metrics, setMetrics] = useState<MetricWithId[]>([]);

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get(GET_WAREHOUSE_CUSTOMER_PATH);
        console.log("Fetched metrics:", res.data);
        setMetrics(res.data);
      } catch (err) {
        console.error("Error fetching metrics:", err);
      }
    };
  
    fetchMetrics();
  }, []);
  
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
              WAREHOUSE X CUSTOMER VIEW
            </h1>
            <div className="text-right">
              <span className="font-bold text-xl block">
                $<span className="text-gray-400 mx-1">↔</span>Rs
              </span>
              <span className="text-xs text-gray-500">
                I should get option to change exchange rate
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <Link
            href="/analytics/customer-service"
            className="px-4 py-2 border-b-2 border-transparent text-gray-600 hover:text-gray-800 font-semibold"
          >
            Customer x Service Type
          </Link>
          <Link
            href="/analytics/warehouse-customer"
            className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold"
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
                <span className="font-semibold text-gray-800">$300,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GM</span>
                <span className="font-semibold text-gray-800">
                  $92,500 | 30.8%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ΔQoQ %</span>
                <span className="font-semibold text-green-600">+15%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300">
              SUMMARY
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Space Booked</span>
                <span className="font-semibold text-gray-800">
                  130,000 sqft
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg. Utilization</span>
                <span className="font-semibold text-gray-800">86.7%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Bespoke Table specifically for Warehouse x Customer View */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300 bg-gray-50 text-xs uppercase tracking-wider text-gray-700 font-bold">
                  <th className="px-6 py-4"></th>
                  <th className="px-6 py-4 border-l border-gray-300">
                    Revenue
                  </th>
                  <th className="px-6 py-4">GM</th>
                  <th className="px-6 py-4 text-red-600">ΔQoQ %</th>
                  <th className="px-6 py-4 border-l border-gray-300">Space</th>
                  <th className="px-6 py-4">Industry</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_METRICS.map((metric, index) => (
                  <React.Fragment key={metric.id}>
                    {/* Main Warehouse Row - Clickable */}
                    <tr
                      className={`border-t border-gray-300 bg-white cursor-pointer hover:bg-gray-50 transition-colors ${expandedRows[metric.id] ? "bg-blue-50/30" : ""}`}
                      onClick={() => toggleRow(metric.id)}
                    >
                      <td className="px-6 py-4 font-bold text-gray-900 text-base whitespace-nowrap flex items-center">
                        <span className="text-gray-400 mr-2 w-4 inline-block text-center text-xs">
                          {expandedRows[metric.id] ? "▼" : "▶"}
                        </span>
                        <span className="text-gray-400 mr-3">#{index + 1}</span>
                        {metric.warehouseName}
                      </td>
                      <td className="px-6 py-4 border-l border-gray-300 text-sm font-semibold text-gray-900">
                        ${metric.revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        ${metric.grossMargin.toLocaleString()} |{" "}
                        {metric.gmPercentage}%
                      </td>
                      <td
                        className={`px-6 py-4 text-sm font-bold ${metric.qoqChange >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {metric.qoqChange >= 0 ? "+" : ""}
                        {metric.qoqChange}%
                      </td>
                      <td className="px-6 py-4 border-l border-gray-300 text-sm font-semibold text-gray-900">
                        {metric.space.toLocaleString()} sqft
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {metric.industry}
                      </td>
                    </tr>

                    {/* Nested Customer Rows - Only show if expanded */}
                    {expandedRows[metric.id] &&
                      metric.customers.map((customer, cIdx) => (
                        <tr
                          key={`${metric.id}-customer-${cIdx}`}
                          className="bg-gray-50/50 hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-3 pl-16 text-sm font-medium text-gray-700">
                            {customer.name}
                          </td>
                          <td className="px-6 py-3 border-l border-gray-300 text-sm font-medium text-gray-700">
                            {customer.revenue !== undefined
                              ? `$${customer.revenue.toLocaleString()}`
                              : ""}
                          </td>
                          <td className="px-6 py-3 text-sm font-medium text-gray-700">
                            {customer.grossMargin !== undefined
                              ? `$${customer.grossMargin.toLocaleString()} | ${customer.gmPercentage}%`
                              : ""}
                          </td>
                          <td className="px-6 py-3"></td>
                          <td className="px-6 py-3 border-l border-gray-300"></td>
                          <td className="px-6 py-3"></td>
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
