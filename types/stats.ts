export type TimeRange = "today" | "7days" | "30days" | "custom";
export type SalesChannel = "all" | "b2c" | "pro" | "export";
export type CustomerType = "all" | "pro" | "vip" | "new";

export interface FilterState {
  timeRange: TimeRange;
  category: string | null;
  salesChannel: SalesChannel;
  warehouse: string | null;
  customerType: CustomerType;
  startDate?: Date;
  endDate?: Date;
}

export interface KpiData {
  title: string;
  value: string | number;
  subtitle: string;
  trend?: number;
  icon?: React.ReactNode;
  iconColor?: string;
  borderColor?: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    name: string;
    data: number[];
    color?: string;
  }[];
}

export interface ProductData {
  id: string;
  name: string;
  quantity: number;
  revenue: number;
  stockStatus: "normal" | "low" | "critical" | "out";
}

export interface PaymentData {
  method: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface StockData {
  warehouse: string;
  quantity: number;
  percentage: number;
  color: string;
}
