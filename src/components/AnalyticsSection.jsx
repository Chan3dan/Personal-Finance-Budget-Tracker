import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { chartColors } from "../utils/constants";

export default function AnalyticsSection({ categoryData, monthlyData, totals }) {
  const incomeVsExpense = [
    { name: "Income", amount: totals.income },
    { name: "Expense", amount: totals.expense }
  ];

  return (
    <section className="analytics-grid" id="analytics">
      <article className="panel chart-panel">
        <div className="section-heading">
          <span>Analytics</span>
          <h2>Expense by category</h2>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={categoryData} dataKey="amount" nameKey="category" outerRadius={90} label>
              {categoryData.map((entry, index) => (
                <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </article>

      <article className="panel chart-panel">
        <div className="section-heading">
          <span>Monthly</span>
          <h2>Income vs expense</h2>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#16a34a" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </article>

      <article className="panel chart-panel">
        <div className="section-heading">
          <span>Overview</span>
          <h2>Income and expense split</h2>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={incomeVsExpense}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
              <Cell fill="#16a34a" />
              <Cell fill="#ef4444" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </article>
    </section>
  );
}
