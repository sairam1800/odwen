# ODWEN - Invoice & Warehouse Management System

A comprehensive invoice reconciliation and warehouse management system built with Next.js 14, TypeScript, and Tailwind CSS.

## 📁 Project Structure

```
odwen/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with navigation
│   ├── page.tsx                 # Invoices & Reconciliation (Home)
│   ├── globals.css              # Global styles
│   ├── invoices/                # Invoice management routes
│   │   ├── layout.tsx
│   │   └── new/
│   │       └── page.tsx         # New invoice form
│   ├── master/                  # Master data management
│   │   ├── layout.tsx
│   │   ├── customers/
│   │   │   └── page.tsx         # Customer master data
│   │   ├── warehouses/
│   │   │   └── page.tsx         # Warehouse master data
│   │   └── service-types/
│   │       └── page.tsx         # Service type master
│   ├── analytics/               # Analytics and reporting
│   │   ├── layout.tsx
│   │   ├── customer-service/
│   │   │   └── page.tsx         # Customer x Service Type view
│   │   └── warehouse-customer/
│   │       └── page.tsx         # Warehouse x Customer view
│   └── api/                     # API routes
│       ├── invoices/
│       │   └── route.ts         # Invoice CRUD operations
│       └── master/
│           ├── customers/
│           │   └── route.ts     # Customer master API
│           ├── warehouses/
│           │   └── route.ts     # Warehouse master API
│           └── service-types/
│               └── route.ts     # Service types API
├── components/                  # Reusable React components
│   ├── common/                  # Shared components
│   │   ├── Navigation.tsx       # Main navigation bar
│   │   ├── MonthSelector.tsx    # Month/year selector
│   │   ├── DataTable.tsx        # Generic data table component
│   │   └── index.ts             # Export all common components
│   ├── invoices/                # Invoice-specific components
│   ├── master/                  # Master data components
│   └── analytics/               # Analytics components
├── lib/                         # Utilities and helpers
│   ├── types/
│   │   └── index.ts             # TypeScript types definitions
│   └── utils/
│       ├── formatting.ts        # Formatting and calculation utilities
│       └── index.ts             # Export all utilities
└── public/                      # Static assets
```

## 🎨 Features

### 1. **Invoices & Reconciliation** (`/`)

- View customer and vendor invoices side-by-side
- Month/year filtering with "Lock In Data" functionality
- Reconciliation status tracking (Draft, Submitted, Approved)
- Create new invoices with detailed line items

### 2. **Invoice Management** (`/invoices/new`)

- Create new invoices with support for both Customer and Vendor types
- Select customer and warehouse from master data
- Add multiple invoice items with automatic total calculation
- File attachment support
- Real-time validation

### 3. **Master Data Management** (`/master/*`)

**Customer Master** (`/master/customers`)

- View all customers with industry and revenue data
- Track customer status (Active/Inactive)
- View lease start dates

**Warehouse Master** (`/master/warehouses`)

- Manage warehouse inventory with detailed specifications
- Track total and booked space
- Monitor rate per square foot
- View lease and capex information

**Service Type Master** (`/master/service-types`)

- Maintain service type catalog
- Include descriptions for each service

### 4. **Analytics & Reporting** (`/analytics/*`)

**Customer x Service Type View** (`/analytics/customer-service`)

- Financial metrics by customer and service type
- Revenue and gross margin analysis
- Quarter-over-quarter (QoQ) trend tracking
- Warehouse count and utilization

**Warehouse x Customer View** (`/analytics/warehouse-customer`)

- Financial performance by warehouse
- Space utilization metrics
- Industry breakdown
- Currency conversion support ($↔Rs)

## 🛠 Technology Stack

- **Frontend**: Next.js 14, React 19, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **API**: Next.js API Routes
- **Type Safety**: TypeScript

## 📋 Core Components

### DataTable

Generic, reusable table component with sorting and click handling.

```tsx
<DataTable
  data={customers}
  columns={[
    { key: "name", label: "Customer Name" },
    { key: "revenue", label: "Revenue", render: (v) => `$${v}` },
  ]}
  onRowClick={(row) => console.log(row)}
/>
```

### MonthSelector

Interactive month and year selector for filtering data.

```tsx
<MonthSelector
  onMonthChange={(month, year) => handleFilter(month, year)}
  currentMonth="June"
  currentYear={2026}
/>
```

### Navigation

Main navigation with dropdown menus for Master Data and Analytics sections.

## 🎯 Routes Overview

| Route                           | Purpose                             |
| ------------------------------- | ----------------------------------- |
| `/`                             | Invoices & Reconciliation Dashboard |
| `/invoices/new`                 | Create New Invoice                  |
| `/master/customers`             | Customer Master Data                |
| `/master/warehouses`            | Warehouse Master Data               |
| `/master/service-types`         | Service Type Master Data            |
| `/analytics/customer-service`   | Customer x Service Type Analytics   |
| `/analytics/warehouse-customer` | Warehouse x Customer Analytics      |
| `/api/invoices`                 | Invoices API                        |
| `/api/master/customers`         | Customer Master API                 |
| `/api/master/warehouses`        | Warehouse Master API                |
| `/api/master/service-types`     | Service Types API                   |

## 📝 TypeScript Types

All types are defined in `lib/types/index.ts`:

- `Invoice` - Invoice data structure
- `InvoiceItem` - Individual invoice line item
- `Customer` - Customer master record
- `Warehouse` - Warehouse master record
- `ServiceType` - Service type definition
- `CustomerServiceMetrics` - Analytics metrics
- `WarehouseCustomerMetrics` - Warehouse analytics

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔄 API Usage

### Get All Invoices

```bash
GET /api/invoices
```

### Create Invoice

```bash
POST /api/invoices
Content-Type: application/json

{
  "invoiceId": "INV-001",
  "invoiceType": "customer",
  "customerId": "CUST-001",
  "warehouseId": "WH-001",
  "items": [...],
  "totalValue": 5000
}
```

### Get Master Data

```bash
GET /api/master/customers
GET /api/master/warehouses
GET /api/master/service-types
```

## 🎨 Design Highlights

- **Clean, Professional UI** - Modern design with consistent color scheme
- **Responsive Layout** - Mobile-friendly design with Tailwind CSS
- **Data Visualization** - Clear status indicators and financial metrics
- **Intuitive Navigation** - Dropdown menus for quick access to features
- **Accessible Tables** - Hover effects and interactive row selection

## 🔧 Configuration

### TypeScript

- Target: ES2020
- Module: ESNext
- Strict mode enabled

### Tailwind CSS

- Customized color scheme (Blue #0066CC, Yellow accents)
- Responsive breakpoints
- Custom spacing and shadows

## 📚 Utility Functions

Located in `lib/utils/formatting.ts`:

- `formatCurrency()` - Format numbers as currency
- `formatDate()` - Format dates
- `calculateGrossMarginPercentage()` - Calculate margins
- `calculateUtilization()` - Calculate space utilization
- `groupBy()` - Group array items
- `validateEmail()` - Email validation
- `validatePhoneNumber()` - Phone validation

## 🔐 Best Practices

1. **Type Safety** - Always use TypeScript interfaces
2. **Component Reusability** - Use shared components from `components/common`
3. **API Layer** - Use Next.js API routes for backend operations
4. **Client Components** - Use `'use client'` directive for interactive components
5. **Navigation** - Use `Link` from Next.js for client-side navigation

## 📞 Support

For issues or questions, please refer to the documentation or create an issue in the repository.

## 📄 License

This project is part of the ODWEN system.
