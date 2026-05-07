import React from "react";
import { FiArrowDownCircle, FiArrowUpCircle, FiTrendingUp } from "react-icons/fi";
import { formatCurrency } from "../utils/finance";
import { useCountUp } from "../hooks/useCountUp";

function SummaryCard({ title, value, variant, icon }) {
  const animatedValue = useCountUp(value);

  return (
    <article className={`summary-card ${variant}`}>
      <div className="summary-icon">{icon}</div>
      <span>{title}</span>
      <strong>{formatCurrency(animatedValue)}</strong>
    </article>
  );
}

export default function DashboardCards({ totals }) {
  return (
    <section className="summary-grid" id="dashboard">
      <SummaryCard
        title="Total Income"
        value={totals.income}
        variant="income"
        icon={<FiArrowUpCircle />}
      />
      <SummaryCard
        title="Total Expense"
        value={totals.expense}
        variant="expense"
        icon={<FiArrowDownCircle />}
      />
      <SummaryCard
        title="Current Balance"
        value={totals.balance}
        variant="balance"
        icon={<FiTrendingUp />}
      />
    </section>
  );
}
