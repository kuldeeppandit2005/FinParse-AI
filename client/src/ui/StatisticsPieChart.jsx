import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#FF6384", "#FF9F40", "#4BC0C0", "#36A2EB", "#9966FF"];

// Custom Label Renderer (no overlap, adds ₹ symbol)
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  percent,
  value,
}) => {
  const RADIAN = Math.PI / 180;

  // Pull label OUTSIDE the pie
  const radius = outerRadius + 25;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Hide extremely small values
  if (percent < 0.02) return null;

  return (
    <text
      x={x}
      y={y}
      fill="#333"
      fontSize={12}
      fontWeight={600}
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      ₹{value}
    </text>
  );
};

export default function StatisticsPieChart({ stats }) {
  if (!stats) return null;

  const data = Object.keys(stats).map((cat) => ({
    name: cat,
    value: stats[cat].total_spent,
  }));

  return (
    <div className="w-full bg-white border rounded-xl shadow-sm p-6 min-h-[450px]">
      <h3 className="text-lg font-semibold mb-4">Spending Breakdown</h3>

      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              labelLine
              label={renderCustomizedLabel}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip formatter={(v) => `₹${v}`} />
            <Legend verticalAlign="bottom" height={40} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
