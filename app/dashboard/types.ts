/**
 * Type definitions for the Sales Dashboard application
 * 
 * This file contains all TypeScript type definitions used across the dashboard components.
 * Centralized type definitions ensure consistency and maintainability.
 */

/**
 * Sales data structure representing individual sales records
 */
export type Sales = {
  year: number;
  total_sales: number;
};

/**
 * Available chart types for data visualization
 */
export type ChartType = "bar" | "line" | "pie";

/**
 * Dashboard state management types
 */
export interface DashboardState {
  rows: Sales[];
  year: number | "all";
  threshold: number;
  chart: ChartType;
  loading: boolean;
  error: string | null;
}

/**
 * API response structure for sales data
 */
export interface SalesApiResponse {
  data: Sales[];
  error?: string;
}

/**
 * Chart component props for different chart types
 */
export interface ChartProps {
  data: Sales[];
  colors?: string[];
}

/**
 * Filter controls component props
 */
export interface FilterControlsProps {
  year: number | "all";
  threshold: number;
  chart: ChartType;
  years: number[];
  loading: boolean;
  onYearChange: (year: number | "all") => void;
  onThresholdChange: (threshold: number) => void;
  onChartChange: (chart: ChartType) => void;
}

/**
 * Error message component props
 */
export interface ErrorMessageProps {
  error: string;
  onRetry: () => void;
}
