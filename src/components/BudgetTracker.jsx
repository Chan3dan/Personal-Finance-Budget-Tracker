import React from "react";
import { FiAlertTriangle, FiSave } from "react-icons/fi";
import { formatCurrency } from "../utils/finance";

export default function BudgetTracker({ budget, onBudgetChange, usedAmount }) {
  const remaining = budget - usedAmount;
  const percentage = budget > 0 ? Math.round((usedAmount / budget) * 100) : 0;
  const statusClass = percentage >= 100 ? "danger" : percentage >= 80 ? "warning" : "healthy";

  return (
    <section className="panel budget-panel" id="budget">
      <div className="section-heading">
        <span>Monthly Budget</span>
        <h2>Control this month&apos;s spending</h2>
      </div>

      <label className="budget-input">
        Budget limit
        <div>
          <input
            type="number"
            min="0"
            value={budget}
            onChange={(event) => onBudgetChange(Number(event.target.value))}
          />
          <FiSave />
        </div>
      </label>

      <div className="budget-stats">
        <div>
          <span>Used</span>
          <strong>{formatCurrency(usedAmount)}</strong>
        </div>
        <div>
          <span>Remaining</span>
          <strong>{formatCurrency(remaining)}</strong>
        </div>
        <div>
          <span>Used</span>
          <strong>{percentage}%</strong>
        </div>
      </div>

      <div className={`budget-progress ${statusClass}`}>
        <span style={{ width: `${Math.min(percentage, 100)}%` }} />
      </div>

      {percentage >= 80 && (
        <p className={`budget-alert ${statusClass}`}>
          <FiAlertTriangle />
          {percentage >= 100
            ? "Budget exceeded. Review your expenses carefully."
            : "You have used more than 80% of your budget."}
        </p>
      )}
    </section>
  );
}
