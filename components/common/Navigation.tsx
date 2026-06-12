"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            ODWEN
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className={`font-semibold transition-colors ${
                isActive("/")
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Invoices
            </Link>

            <div className="relative group">
              <button
                className={`font-semibold transition-colors flex items-center gap-1 ${
                  pathname.startsWith("/master")
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Master Data
                <span className="text-sm">▼</span>
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link
                  href="/master/customers"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 first:rounded-t-lg"
                >
                  Customer Master
                </Link>
                <Link
                  href="/master/warehouses"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50"
                >
                  Warehouse Master
                </Link>
                <Link
                  href="/master/service-types"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 last:rounded-b-lg"
                >
                  Service Types
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button
                className={`font-semibold transition-colors flex items-center gap-1 ${
                  pathname.startsWith("/analytics")
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Analytics
                <span className="text-sm">▼</span>
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link
                  href="/analytics/customer-service"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 first:rounded-t-lg"
                >
                  Customer x Service
                </Link>
                <Link
                  href="/analytics/warehouse-customer"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 last:rounded-b-lg"
                >
                  Warehouse x Customer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
