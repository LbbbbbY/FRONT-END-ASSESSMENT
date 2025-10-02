/**
 * Data Utility Functions
 * 
 * Utility functions for data processing, filtering, and formatting.
 * Follows atomic design principles by separating business logic from UI components.
 */

import { Sales } from '../types';

/**
 * Filters sales data based on year and sales threshold
 * @param data - Array of sales data to filter
 * @param year - Year filter (or "all" for all years)
 * @param threshold - Minimum sales threshold
 * @returns Filtered array of sales data
 */
export const filterSalesData = (
  data: Sales[],
  year: number | "all",
  threshold: number
): Sales[] => {
  // Filter by year first
  const yearFiltered = year === "all" 
    ? data 
    : data.filter((item) => item.year === year);
  
  // Then filter by sales threshold
  return yearFiltered.filter((item) => item.total_sales >= threshold);
};

/**
 * Extracts unique years from sales data and sorts them
 * @param data - Array of sales data
 * @returns Sorted array of unique years
 */
export const extractYears = (data: Sales[]): number[] => {
  return Array.from(new Set(data.map((item) => item.year))).sort();
};

/**
 * Formats currency values for display
 * @param value - Numeric value to format
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Calculates total sales from an array of sales data
 * @param data - Array of sales data
 * @returns Total sales amount
 */
export const calculateTotalSales = (data: Sales[]): number => {
  return data.reduce((total, item) => total + item.total_sales, 0);
};

/**
 * Calculates average sales from an array of sales data
 * @param data - Array of sales data
 * @returns Average sales amount
 */
export const calculateAverageSales = (data: Sales[]): number => {
  if (data.length === 0) return 0;
  return calculateTotalSales(data) / data.length;
};

/**
 * Finds the year with the highest sales
 * @param data - Array of sales data
 * @returns Year with highest sales, or null if no data
 */
export const findBestYear = (data: Sales[]): number | null => {
  if (data.length === 0) return null;
  
  return data.reduce((best, current) => 
    current.total_sales > best.total_sales ? current : best
  ).year;
};
