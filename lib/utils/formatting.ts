// Formatting utilities
export const formatCurrency = (
  value: number,
  currency: string = "USD",
): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(value);
};

export const formatNumber = (value: number, decimals: number = 2): string => {
  return value.toFixed(decimals);
};

export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("en-US");
};

// Status utilities
export const getStatusColor = (
  status: "draft" | "submitted" | "approved" | "active" | "inactive",
): string => {
  const colors: Record<string, string> = {
    draft: "bg-gray-100 text-gray-800",
    submitted: "bg-blue-100 text-blue-800",
    approved: "bg-green-100 text-green-800",
    active: "bg-green-100 text-green-800",
    inactive: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

// Calculation utilities
export const calculateGrossMarginPercentage = (
  revenue: number,
  grossMargin: number,
): number => {
  if (revenue === 0) return 0;
  return parseFloat(((grossMargin / revenue) * 100).toFixed(2));
};

export const calculateUtilization = (
  bookedSize: number,
  totalSize: number,
): number => {
  if (totalSize === 0) return 0;
  return parseFloat(((bookedSize / totalSize) * 100).toFixed(2));
};

// Array utilities
export const groupBy = <T, K extends PropertyKey>(
  array: T[],
  getKey: (item: T) => K,
): Record<K, T[]> => {
  return array.reduce(
    (result, item) => {
      const key = getKey(item);
      if (!result[key]) {
        result[key] = [];
      }
      result[key].push(item);
      return result;
    },
    {} as Record<K, T[]>,
  );
};

export const sumBy = <T>(array: T[], selector: (item: T) => number): number => {
  return array.reduce((sum, item) => sum + selector(item), 0);
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
};
