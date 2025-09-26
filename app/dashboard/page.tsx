"use client";

import { useEffect, useMemo, useState } from "react";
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

type Sales = { year: number; total_sales: number };
type ChartType = "bar" | "line" | "pie";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6"];

export default function DashboardPage() {
  const [rows, setRows] = useState<Sales[]>([]);
  const [year, setYear] = useState<number | "all">("all");
  const [threshold, setThreshold] = useState<number>(0);
  const [chart, setChart] = useState<ChartType>("bar");

  // 通过自建 API 获取数据
  useEffect(() => {
    fetch("/api/sales")
      .then((res) => res.json())
      .then((d: Sales[]) => setRows(d))
      .catch((e) => console.error("Failed to load /api/sales:", e));
  }, []);

  // 年份下拉
  const years = useMemo(
    () => Array.from(new Set(rows.map((r) => r.year))).sort(),
    [rows]
  );

  // 过滤：按年份 + 销售额阈值
  const data = useMemo(() => {
    const base = year === "all" ? rows : rows.filter((r) => r.year === year);
    return base.filter((r) => r.total_sales >= threshold);
  }, [rows, year, threshold]);

  // 货币格式
  const fmtCurrency = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  // 先拼出单个图表元素（确保 ResponsiveContainer 只有这一个子元素）
  const chartElement =
    chart === "bar" ? (
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis tickFormatter={(v) => fmtCurrency(v).replace("$", "$ ")} />
        <Tooltip
          formatter={(value: number) => [fmtCurrency(value), "total_sales"]}
          labelFormatter={(label) => `Year: ${label}`}
        />
        <Legend />
        <Bar dataKey="total_sales" fill="#4f46e5" />
      </BarChart>
    ) : chart === "line" ? (
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis tickFormatter={(v) => fmtCurrency(v).replace("$", "$ ")} />
        <Tooltip
          formatter={(value: number) => [fmtCurrency(value), "total_sales"]}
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
    ) : (
      <PieChart>
        <Tooltip formatter={(v: number) => fmtCurrency(v)} />
        <Legend />
        <Pie
          data={data}
          dataKey="total_sales"
          nameKey="year"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label={(d: any) => `${d.payload.year}: ${fmtCurrency(d.value as number)}`}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold">Sales Dashboard</h1>
          <p className="text-gray-500">Next.js 15 · TypeScript · Tailwind · Recharts</p>
        </header>

        {/* 控件：年份、阈值、图表切换 */}
        <section className="flex flex-wrap items-center gap-4">
          <label className="text-sm font-medium">
            Year:
            <select
              className="ml-2 rounded border px-2 py-1"
              value={year}
              onChange={(e) =>
                setYear(e.target.value === "all" ? "all" : Number(e.target.value))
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

          <label className="text-sm font-medium">
            Sales threshold:
            <input
              type="number"
              className="ml-2 w-32 rounded border px-2 py-1"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value) || 0)}
              placeholder="e.g. 2000000"
            />
          </label>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setChart("bar")}
              className={`rounded border px-3 py-1 text-sm ${
                chart === "bar" ? "bg-indigo-600 text-white" : "bg-white"
              }`}
            >
              Bar
            </button>
            <button
              onClick={() => setChart("line")}
              className={`rounded border px-3 py-1 text-sm ${
                chart === "line" ? "bg-indigo-600 text-white" : "bg-white"
              }`}
            >
              Line
            </button>
            <button
              onClick={() => setChart("pie")}
              className={`rounded border px-3 py-1 text-sm ${
                chart === "pie" ? "bg-indigo-600 text-white" : "bg-white"
              }`}
            >
              Pie
            </button>
          </div>
        </section>

        {/* 图表区域（无数据兜底 + ResponsiveContainer 仅一个子元素） */}
        <section className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-lg font-semibold capitalize">{chart} Chart</h2>

          {data.length === 0 ? (
            <div className="h-96 grid place-items-center text-gray-500">
              No data to display
            </div>
          ) : (
            <div className="h-96 w-full">
              <ResponsiveContainer>
                {chartElement}
              </ResponsiveContainer>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

