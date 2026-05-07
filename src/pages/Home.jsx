import React from "react";
import AnalyticsSection from "../components/AnalyticsSection";
import BudgetTracker from "../components/BudgetTracker";
import CategoryBreakdown from "../components/CategoryBreakdown";
import DashboardCards from "../components/DashboardCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Home({
  totals,
  transactions,
  filters,
  setFilters,
  editingTransaction,
  onSaveTransaction,
  onCancelEdit,
  onEditTransaction,
  onDeleteTransaction,
  budget,
  setBudget,
  categoryData,
  monthlyData,
  showToast
}) {
  return (
    <>
      <section className="hero-section">
        <div>
          <span className="eyebrow">Frontend-only React project</span>
          <h1>Personal Finance & Budget Tracker</h1>
          <p>
            Record income and expenses, understand spending habits, and keep your monthly budget
            under control with a clean localStorage-powered dashboard.
          </p>
        </div>
      </section>

      <DashboardCards totals={totals} />

      <section className="workspace-grid">
        <TransactionForm
          editingTransaction={editingTransaction}
          onSave={onSaveTransaction}
          onCancelEdit={onCancelEdit}
          showToast={showToast}
        />
        <div className="side-stack">
          <BudgetTracker budget={budget} onBudgetChange={setBudget} usedAmount={totals.expense} />
          <CategoryBreakdown data={categoryData} />
        </div>
      </section>

      <TransactionList
        transactions={transactions}
        filters={filters}
        onFilterChange={setFilters}
        onEdit={onEditTransaction}
        onDelete={onDeleteTransaction}
      />

      <AnalyticsSection categoryData={categoryData} monthlyData={monthlyData} totals={totals} />
    </>
  );
}
