// Customer types
export interface Customer {
  id: string;
  name: string;
  industry: string;
  revenue: number;
  status: "active" | "inactive";
  leaseStart: Date;
}

// Warehouse types
export interface Warehouse {
  id: string;
  name: string;
  totalSize: number;
  bookedSize: number;
  ratePerSqft: number;
  owner: string;
  active: boolean;
  leaseStart: Date;
  leaseEnd: Date;
  capexDetails?: string;
  capexYear?: number;
}

// Service Type
export interface ServiceType {
  id: string;
  name: string;
  description?: string;
}

// Invoice types
export interface InvoiceItem {
  id?: string;
  description: string;
  serviceType: string;
  amount: number;
  quantity: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceId: string;
  invoiceType: "customer" | "vendor";
  customerId: string;
  warehouseId: string;
  month: string;
  items: InvoiceItem[];
  totalValue: number;
  status: "draft" | "submitted" | "approved";
  createdAt: Date;
  updatedAt: Date;
}

// Analytics types
export interface FinancialMetrics {
  revenue: number;
  grossMargin: number;
  gmPercentage: number;
  qoqChange: number;
}

export interface CustomerServiceMetrics extends FinancialMetrics {
  customerId: string;
  customerName: string;
  warehouseCount: number;
  warehouseQoQChange: number;
}

export interface WarehouseCustomerMetrics extends FinancialMetrics {
  warehouseId: string;
  warehouseName: string;
  space: number;
  industry: string;
}

// Filter types
export interface MonthFilter {
  month: string;
  year: number;
}

export interface InvoiceFilter extends MonthFilter {
  invoiceType?: "customer" | "vendor";
  status?: "draft" | "submitted" | "approved";
}
