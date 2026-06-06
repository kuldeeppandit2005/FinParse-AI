import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function AnalyzedTransactionsChart({ details }) {
  if (!details || details.length === 0) return null;

  const chartData = details.map((item) => ({
    category: item.pipeline_output.merchant_category,
    merchant: item.pipeline_output.is_merchant ? 1 : 0,
  }));

  // Group by category
  const aggregated = Object.values(
    chartData.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { category: curr.category, count: 0 };
      }
      acc[curr.category].count += curr.merchant;
      return acc;
    }, {})
  );

  return (
    <div className="w-full bg-white border rounded-xl shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-800 text-center">
        Categorized Transactions
      </h3>

      <div className="w-full h-[350px] flex justify-center">
        <ResponsiveContainer width="80%" height="100%">
          <BarChart data={aggregated} barSize={35}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="category" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="count"
              fill="#4B9EFF"
              name="Merchant Count"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
