/**
 * useSalesData Custom Hook
 * 
 * A custom React hook that manages sales data fetching, loading states, and error handling.
 * Follows atomic design principles by separating data logic from UI components.
 * 
 * @returns Object containing sales data, loading state, error state, and retry function
 */
import { useState, useEffect, useCallback } from 'react';
import { Sales } from '../types';

interface UseSalesDataReturn {
  data: Sales[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export const useSalesData = (): UseSalesDataReturn => {
  const [data, setData] = useState<Sales[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches sales data from the API
   * Handles loading states, error states, and data validation
   */
  const fetchSalesData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch("/api/sales");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiData = await response.json();
      
      // Validate data format
      if (!Array.isArray(apiData)) {
        throw new Error("Invalid data format received from API");
      }
      
      // Validate each sales record has required fields
      const isValidData = apiData.every(
        (item: any) => 
          typeof item === 'object' && 
          typeof item.year === 'number' && 
          typeof item.total_sales === 'number'
      );
      
      if (!isValidData) {
        throw new Error("Invalid sales data structure received from API");
      }
      
      setData(apiData);
    } catch (err) {
      console.error("Failed to load sales data:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Retry function to refetch data
   */
  const retry = useCallback(() => {
    fetchSalesData();
  }, [fetchSalesData]);

  // Fetch data on component mount
  useEffect(() => {
    fetchSalesData();
  }, [fetchSalesData]);

  return {
    data,
    loading,
    error,
    retry,
  };
};
