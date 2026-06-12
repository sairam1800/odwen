
"use client";

import React, { useState } from "react";
import Link from "next/link";

// --- MOCK DATA ---

const CURRENT_MONTH_INVOICES = {
  customer: [
    { id: "INV-001", name: "Netfra Private Limited", value: 150000, status: "Approved", date: "12-Jun-26" },
    { id: "INV-002", name: "TechCorp India", value: 85000, status: "Pending", date: "14-Jun-26" },
  ],
  vendor: [
    { id: "VEN-001", name: "Logistics Hub 3PL", value: 45000, status: "Paid", date: "05-Jun-26" },
    { id: "VEN-002", name: "FastTrack Transport", value: 22000, status: "Pending", date: "10-Jun-26" },
  ]
};

const CUSTOMER_METRICS = [
  { customerId: "1", name: "Netfra Private Limited", revenue: 150000 },
  { customerId: "2", name: "TechCorp India", revenue: 200000 },
  { customerId: "3", name: "Global Trade Ltd", revenue: 100000 },
];

const WH_X_CUSTOMER = [
  { id: "w1", customerId: "1", whName: "Mumbai Central WH", revenue: 60000 },
  { id: "w2", customerId: "1", whName: "Delhi North WH", revenue: 90000 },
  { id: "w3", customerId: "2", whName: "Bangalore Tech Park", revenue: 150000 },
  { id: "w4", customerId: "2", whName: "Mumbai Central WH", revenue: 50000 },
  { id: "w5", customerId: "3", whName: "Delhi North WH", revenue: 100000 },
];

const MONTHS = [
  { name: "JUNE", year: "2026", isCurrent: true },
  { name: "MAY", year: "2026", isCurrent: false },
  { name: "APRIL", year: "2026", isCurrent: false },
  { name: "MARCH", year: "2026", isCurrent: false },
  { name: "FEBRUARY", year: "2026", isCurrent: false },
];

export default function InvoicesAndReconciliationPage() {
  const [expandedMonths, setExpandedMonths] = useState<Record<string, boolean>>({ "JUNE": true });
  const [selectedCustByMonth, setSelectedCustByMonth] = useState<Record<string, string>>({});
  const [isLocked, setIsLocked] = useState(false);

  const toggleMonth = (month: string) => {
    setExpandedMonths(prev => ({ ...prev, [month]: !prev[month] }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="mb-8 flex justify-between items-end border-b border-gray-200 pb-4">
          <div>
           
            <h1 className="text-4xl font-bold text-blue-600 uppercase">
              Invoices & Reconciliation
            </h1>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors mb-1">
            + NEW INVOICE
          </button>
        </div>

        {/* Months List */}
        <div className="space-y-6">
          {MONTHS.map((monthData) => {
            const isExpanded = expandedMonths[monthData.name];
            const monthKey = monthData.name;
            const selectedCust = selectedCustByMonth[monthKey] || "1"; 
            const filteredWh = WH_X_CUSTOMER.filter(i => i.customerId === selectedCust);

            return (
              <div key={monthKey} className="bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">
                
                {/* Uniform Accordion Header */}
                <div className="flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleMonth(monthKey)}>
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 ${monthData.isCurrent ? 'bg-red-600' : 'bg-blue-600'}`}></div>
                    <h2 className={`text-2xl font-bold uppercase ${monthData.isCurrent ? 'text-red-600' : 'text-blue-600'}`}>
                      {monthData.name} {monthData.year}
                    </h2>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Lock Button for Current Month */}
                    {monthData.isCurrent && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsLocked(!isLocked);
                        }}
                        className={`px-4 py-2 text-sm font-semibold text-white rounded transition-colors ${
                          isLocked ? 'bg-gray-500 hover:bg-gray-600' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                      >
                        {isLocked ? '✓ Locked' : 'Lock In Data'}
                      </button>
                    )}
                    
                    {/* Expand/Collapse Indicator */}
                    <button onClick={() => toggleMonth(monthKey)} className="text-gray-500 font-bold px-2">
                      {isExpanded ? '▲' : '▼'}
                    </button>
                  </div>
                </div>

                {/* Expanded Content Area */}
                {isExpanded && (
                  <div className="p-6 border-t border-gray-200 bg-gray-50">
                    
                    {/* --- LAYOUT 1: CURRENT MONTH (INVOICES) --- */}
                    {monthData.isCurrent ? (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        
                        {/* Customer Invoices */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <div className="bg-white border-b border-gray-200 p-4">
                            <h3 className="text-xl font-bold text-gray-800">Customer Invoices</h3>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left">
                              <thead className="bg-gray-50 border-b-2 border-gray-300 text-xs font-bold text-gray-900 uppercase tracking-wider">
                                <tr>
                                  <th className="px-6 py-4">Invoice ID</th>
                                  <th className="px-6 py-4">Customer Name</th>
                                  <th className="px-6 py-4 text-right">Value</th>
                                  <th className="px-6 py-4">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {CURRENT_MONTH_INVOICES.customer.map(inv => (
                                  <tr key={inv.id} className="hover:bg-blue-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.name}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">${inv.value.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-sm font-medium">
                                      <span className={`px-2 py-1 rounded text-xs font-semibold ${inv.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {inv.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Vendor Invoices */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <div className="bg-white border-b border-gray-200 p-4">
                            <h3 className="text-xl font-bold text-gray-800">Vendor Invoices</h3>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left">
                              <thead className="bg-gray-50 border-b-2 border-gray-300 text-xs font-bold text-gray-900 uppercase tracking-wider">
                                <tr>
                                  <th className="px-6 py-4">Invoice ID</th>
                                  <th className="px-6 py-4">Vendor Name</th>
                                  <th className="px-6 py-4 text-right">Value</th>
                                  <th className="px-6 py-4">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {CURRENT_MONTH_INVOICES.vendor.map(inv => (
                                  <tr key={inv.id} className="hover:bg-blue-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.name}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">${inv.value.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-sm font-medium">
                                      <span className={`px-2 py-1 rounded text-xs font-semibold ${inv.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {inv.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    ) 
                    
                    /* --- LAYOUT 2: PREVIOUS MONTHS (CUSTOMER x WAREHOUSE VIEW) --- */
                    : (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        
                        {/* Left Table: Customers */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <div className="bg-white border-b border-gray-200 p-4">
                            <h3 className="text-xl font-bold text-gray-800">Customer Records</h3>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left">
                              <thead className="bg-gray-50 border-b-2 border-gray-300 text-xs font-bold text-gray-900 uppercase tracking-wider">
                                <tr>
                                  <th className="px-6 py-4">Customer Name</th>
                                  <th className="px-6 py-4 text-right">Revenue</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {CUSTOMER_METRICS.map(row => (
                                  <tr 
                                    key={row.customerId} 
                                    onClick={() => setSelectedCustByMonth(prev => ({ ...prev, [monthKey]: row.customerId }))}
                                    className={`cursor-pointer transition-colors ${
                                      selectedCust === row.customerId 
                                        ? 'bg-blue-50 border-l-4 border-blue-600' 
                                        : 'hover:bg-gray-50 border-l-4 border-transparent'
                                    }`}
                                  >
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.name}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">${row.revenue.toLocaleString()}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Right Table: Warehouse Breakdown */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <div className="bg-white border-b border-gray-200 p-4">
                            <h3 className="text-xl font-bold text-gray-800">Warehouse Allocation</h3>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left">
                              <thead className="bg-gray-50 border-b-2 border-gray-300 text-xs font-bold text-gray-900 uppercase tracking-wider">
                                <tr>
                                  <th className="px-6 py-4">Warehouse Location</th>
                                  <th className="px-6 py-4 text-right">Contribution</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {filteredWh.length > 0 ? (
                                  filteredWh.map(wh => (
                                    <tr key={wh.id} className="hover:bg-blue-50 transition-colors">
                                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{wh.whName}</td>
                                      <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">${wh.revenue.toLocaleString()}</td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan={2} className="px-6 py-8 text-center text-sm font-medium text-gray-500">
                                      No warehouse data found for this customer.
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

