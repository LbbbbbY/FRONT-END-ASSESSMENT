/**
 * SalesChart Component
 * 
 * A reusable chart component that renders different types of sales visualizations.
 * Supports Bar, Line, and Pie charts using Recharts library.
 * Follows atomic design principles with single responsibility for chart rendering.
 * 
 * @param data - Array of sales data to visualize
 * @param chartType - Type of chart to render (bar, line, pie)
 * @returns JSX element with the appropriate chart visualization
 */
import {
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Sales, ChartType } from '../types';

interface SalesChartProps {
  data: Sales[];
  chartType: ChartType;
}

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6"];

/**
 * Formats currency values for display in charts
 * @param value - Numeric value to format
 * @returns Formatted currency string
 */
const formatCurrency = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const SalesChart = ({ data, chartType }: SalesChartProps) => {
  /**
   * Renders Bar Chart with sales data
   */
  const renderBarChart = () => (
    <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="year" />
      <YAxis tickFormatter={(v) => formatCurrency(v).replace("$", "$ ")} />
      <Tooltip
        formatter={(value: number) => [formatCurrency(value), "total_sales"]}
        labelFormatter={(label) => `Year: ${label}`}
      />
      <Legend />
      <Bar dataKey="total_sales" fill="#4f46e5" />
    </BarChart>
  );

  /**
   * Renders Line Chart with sales data
   */
  const renderLineChart = () => (
    <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="year" />
      <YAxis tickFormatter={(v) => formatCurrency(v).replace("$", "$ ")} />
      <Tooltip
        formatter={(value: number) => [formatCurrency(value), "total_sales"]}
        labelFormatter={(label) => `Year: ${label}`}
      />
      <Legend />
      <Line
        type="monotone"
        dataKey="total_sales"
        stroke="#10b981"
        strokeWidth={3}
        dot={{ r: 4 }}
        activeDot={{ r: 6 }}
      />
    </LineChart>
  );

  /**
   * Renders Pie Chart with sales data
   */
  const renderPieChart = () => (
    <PieChart>
      <Tooltip formatter={(v: number) => formatCurrency(v)} />
      <Legend />
      <Pie
        data={data}
        dataKey="total_sales"
        nameKey="year"
        cx="50%"
        cy="50%"
        outerRadius={120}
        label={(d: any) => `${d.payload.year}: ${formatCurrency(d.value as number)}`}
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );

  /**
   * Renders the appropriate chart based on chartType
   */
  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return renderBarChart();
      case "line":
        return renderLineChart();
      case "pie":
        return renderPieChart();
      default:
        return renderBarChart();
    }
  };

  return (
    <div className="h-96 w-full">
      <ResponsiveContainer>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};
