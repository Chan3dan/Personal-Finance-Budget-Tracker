import React from "react";
import { FiPieChart } from "react-icons/fi";
import { formatCurrency } from "../utils/finance";

export default function CategoryBreakdown({ data }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <span>Breakdown</span>
        <h2>Spending by category</h2>
      </div>

      {data.length === 0 ? (
        <div className="mini-empty">
          <FiPieChart />
          <p>No expense categories yet.</p>
        </div>
      ) : (
        <div className="breakdown-list">
          {data.map((item) => (
            <div className="breakdown-item" key={item.category}>
              <div>
                <strong>{item.category}</strong>
                <span>{formatCurrency(item.amount)}</span>
              </div>
              <div className="progress-track">
                <span style={{ width: `${item.percentage}%` }} />
              </div>
              <b>{item.percentage}%</b>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
