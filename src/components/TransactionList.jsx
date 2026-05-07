import React from "react";
import { FiEdit2, FiInbox, FiTrash2 } from "react-icons/fi";
import { formatCurrency } from "../utils/finance";
import FilterBar from "./FilterBar";

export default function TransactionList({
  transactions,
  filters,
  onFilterChange,
  onEdit,
  onDelete
}) {
  return (
    <section className="panel" id="transactions">
      <div className="section-heading row-heading">
        <div>
          <span>History</span>
          <h2>Transaction records</h2>
        </div>
        <strong>{transactions.length} items</strong>
      </div>

      <FilterBar filters={filters} onChange={onFilterChange} />

      {transactions.length === 0 ? (
        <div className="empty-state">
          <FiInbox />
          <h3>No transactions found</h3>
          <p>Add a transaction or adjust your filters to see records here.</p>
        </div>
      ) : (
        <div className="transaction-table">
          <div className="table-header">
            <span>Date</span>
            <span>Category</span>
            <span>Type</span>
            <span>Amount</span>
            <span>Description</span>
            <span>Actions</span>
          </div>
          {transactions.map((transaction) => (
            <article className="transaction-row" key={transaction.id}>
              <span>{new Date(transaction.date).toLocaleDateString()}</span>
              <span>{transaction.category}</span>
              <span className={`type-pill ${transaction.type.toLowerCase()}`}>
                {transaction.type}
              </span>
              <strong className={transaction.type === "Income" ? "positive" : "negative"}>
                {transaction.type === "Income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </strong>
              <span>{transaction.description}</span>
              <div className="row-actions">
                <button onClick={() => onEdit(transaction)} aria-label="Edit transaction">
                  <FiEdit2 />
                </button>
                <button onClick={() => onDelete(transaction.id)} aria-label="Delete transaction">
                  <FiTrash2 />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
