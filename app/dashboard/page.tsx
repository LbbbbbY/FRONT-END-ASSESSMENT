"use client";

/**
 * DashboardPage Component
 * 
 * Main dashboard component that orchestrates all dashboard functionality.
 * Follows atomic design principles by composing smaller, reusable components.
 * 
 * This component handles:
 * - Data fetching and state management
 * - Filter controls coordination
 * - Chart rendering coordination
 * - Loading and error state management
 */

import { useState, useMemo } from "react";
import { ChartType } from "./types";
import { useSalesData } from "./hooks/useSalesData";
import { filterSalesData, extractYears } from "./utils/dataUtils";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import { EmptyData } from "./components/EmptyData";
import { FilterControls } from "./components/FilterControls";
import { SalesChart } from "./components/SalesChart";

export default function DashboardPage() {
  // State management for UI controls
  const [year, setYear] = useState<number | "all">("all");
  const [threshold, setThreshold] = useState<number>(0);
  const [chart, setChart] = useState<ChartType>("bar");

  // Custom hook for data management
  const { data: salesData, loading, error, retry } = useSalesData();

  // Extract available years from sales data
  const years = useMemo(
    () => extractYears(salesData),
    [salesData]
  );

  // Filter sales data based on current filters
  const filteredData = useMemo(() => {
    return filterSalesData(salesData, year, threshold);
  }, [salesData, year, threshold]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Dashboard Header */}
        <header>
          <h1 className="text-3xl font-bold">Sales Dashboard</h1>
          <p className="text-gray-500">Next.js 15 · TypeScript · Tailwind · Recharts</p>
        </header>

        {/* Filter Controls Component */}
        <FilterControls
          year={year}
          threshold={threshold}
          chart={chart}
          years={years}
          loading={loading}
          onYearChange={setYear}
          onThresholdChange={setThreshold}
          onChartChange={setChart}
        />

        {/* Chart Display Section */}
        <section className="rounded-2xl bg-white p-6 shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold capitalize">{chart} Chart</h2>
            {loading && (
              <div className="flex items-center text-sm text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600 mr-2"></div>
                Loading...
              </div>
            )}
          </div>

          {/* State-based rendering */}
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage error={error} onRetry={retry} />
          ) : filteredData.length === 0 ? (
            <EmptyData />
          ) : (
            <SalesChart data={filteredData} chartType={chart} />
          )}
        </section>
      </div>
    </div>
  );
}