/**
 * FilterControls Component
 * 
 * A reusable component that handles all filtering controls for the dashboard.
 * Includes year selection, sales threshold input, and chart type switching.
 * Follows atomic design principles with single responsibility for user controls.
 * 
 * @param year - Currently selected year filter
 * @param threshold - Currently set sales threshold
 * @param chart - Currently selected chart type
 * @param years - Available years for filtering
 * @param loading - Whether data is currently loading
 * @param onYearChange - Callback for year filter changes
 * @param onThresholdChange - Callback for threshold changes
 * @param onChartChange - Callback for chart type changes
 * @returns JSX element with all filter controls
 */
import { ChartType } from '../types';

interface FilterControlsProps {
  year: number | "all";
  threshold: number;
  chart: ChartType;
  years: number[];
  loading: boolean;
  onYearChange: (year: number | "all") => void;
  onThresholdChange: (threshold: number) => void;
  onChartChange: (chart: ChartType) => void;
}

export const FilterControls = ({
  year,
  threshold,
  chart,
  years,
  loading,
  onYearChange,
  onThresholdChange,
  onChartChange,
}: FilterControlsProps) => {
  return (
    <section className="flex flex-wrap items-center gap-4">
      {/* Year Filter */}
      <label className="text-sm font-medium">
        Year:
        <select
          className={`ml-2 rounded border px-2 py-1 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          value={year}
          disabled={loading}
          onChange={(e) =>
            onYearChange(e.target.value === "all" ? "all" : Number(e.target.value))
          }
        >
          <option value="all">All</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </label>

      {/* Sales Threshold Filter */}
      <label className="text-sm font-medium">
        Sales threshold:
        <input
          type="number"
          className={`ml-2 w-32 rounded border px-2 py-1 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          value={threshold}
          disabled={loading}
          onChange={(e) => onThresholdChange(Number(e.target.value) || 0)}
          placeholder="e.g. 2000000"
        />
      </label>

      {/* Chart Type Selector */}
      <div className="ml-auto flex items-center gap-2">
        {(["bar", "line", "pie"] as ChartType[]).map((chartType) => (
          <button
            key={chartType}
            onClick={() => onChartChange(chartType)}
            disabled={loading}
            className={`rounded border px-3 py-1 text-sm transition-colors capitalize ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : chart === chartType
                ? "bg-indigo-600 text-white"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            {chartType}
          </button>
        ))}
      </div>
    </section>
  );
};
